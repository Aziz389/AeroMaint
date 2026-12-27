import { Component, computed, effect, ElementRef, inject, OnDestroy, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { forkJoin } from 'rxjs';
import { errorMessage } from '../../core/api-error';
import { DashboardService } from '../../core/dashboard.service';
import { todayIso } from '../../core/dates';
import { AgePipe, DayPipe, LabelPipe, TranslatePipe } from '../../core/display.pipes';
import { language, translate } from '../../core/i18n';
import { MaintenancePlanService } from '../../core/maintenance-plan.service';
import {
  Dashboard as DashboardData,
  MaintenancePlan,
  Ticket,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
} from '../../core/models';
import { TicketService } from '../../core/ticket.service';

Chart.register(...registerables);

/**
 * Supervisor / admin dashboard, ordered by urgency:
 * 1. headline numbers, 2. where every ticket is in the workflow,
 * 3. what needs action now + upcoming maintenance, 4. longer-term statistics (charts).
 */
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, LabelPipe, AgePipe, DayPipe, TranslatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnDestroy {
  readonly data = signal<DashboardData | null>(null);
  readonly tickets = signal<Ticket[]>([]);
  readonly plans = signal<MaintenancePlan[]>([]);
  readonly error = signal<string | null>(null);
  readonly today = todayIso();
  readonly now = new Date();
  protected readonly language = language; // decimals: 9,9 in French, 9.9 in English

  /** Tickets still being worked on (same definition as the backend's "open tickets"). */
  private readonly activeTickets = computed(() =>
    this.tickets().filter((t) => t.status !== 'RESOLVED' && t.status !== 'CLOSED'),
  );
  readonly criticalCount = computed(() => this.activeTickets().filter((t) => t.priority === 'CRITICAL').length);
  readonly unassignedCount = computed(() => this.activeTickets().filter((t) => t.status === 'OPEN').length);

  /** The 6 most urgent active tickets: highest priority first, then the oldest. */
  readonly urgentTickets = computed(() =>
    [...this.activeTickets()]
      .sort(
        (a, b) =>
          TICKET_PRIORITIES.indexOf(b.priority) - TICKET_PRIORITIES.indexOf(a.priority) ||
          a.createdAt.localeCompare(b.createdAt),
      )
      .slice(0, 6),
  );

  /** Every status in workflow order with its count, including those with 0 tickets. */
  readonly flow = computed(() => {
    const counts = new Map(this.data()?.ticketsByStatus.map((s) => [s.status, s.count]));
    return TICKET_STATUSES.map((status) => ({ status, count: counts.get(status) ?? 0 }));
  });

  // The <canvas> elements only exist once data has arrived (they are inside @if), so these are signals.
  private readonly equipmentCanvas = viewChild<ElementRef<HTMLCanvasElement>>('equipmentChart');
  private readonly workloadCanvas = viewChild<ElementRef<HTMLCanvasElement>>('workloadChart');
  private charts: Chart[] = [];

  constructor() {
    // forkJoin sends the three requests in parallel and continues when all have answered.
    forkJoin({
      data: inject(DashboardService).summary(),
      tickets: inject(TicketService).list({}),
      plans: inject(MaintenancePlanService).list(),
    }).subscribe({
      next: ({ data, tickets, plans }) => {
        this.data.set(data);
        this.tickets.set(tickets);
        this.plans.set(plans.slice(0, 6)); // the API returns the soonest plans first
      },
      error: (err) => this.error.set(errorMessage(err)),
    });

    // Runs again when data, the canvases or the language change: draws the charts once everything is on the page.
    effect(() => {
      const d = this.data();
      const equipment = this.equipmentCanvas();
      const workload = this.workloadCanvas();
      if (!d || !equipment || !workload) return;

      this.destroyCharts();
      this.charts.push(
        this.barChart(
          equipment.nativeElement,
          d.mostFailingEquipment.map((e) => e.equipmentName),
          d.mostFailingEquipment.map((e) => e.faultCount),
          translate('dash.faultsUnit'),
        ),
        this.barChart(
          workload.nativeElement,
          d.technicianWorkload.map((t) => t.fullName),
          d.technicianWorkload.map((t) => t.activeTickets),
          translate('dash.workloadUnit'),
        ),
      );
    });
  }

  ngOnDestroy(): void {
    this.destroyCharts();
  }

  /** One horizontal bar chart in the ink colour, with a whole-number axis and hover tooltips. */
  private barChart(canvas: HTMLCanvasElement, labels: string[], values: number[], label: string): Chart {
    const css = getComputedStyle(document.body);
    const ink = css.getPropertyValue('--ink-soft').trim();
    const muted = css.getPropertyValue('--muted').trim();
    const line = css.getPropertyValue('--line').trim();
    const font = { family: 'Overpass, sans-serif', size: 13 };

    return new Chart(canvas, {
      type: 'bar',
      data: {
        labels: labels.map((text) => this.wrap(text)),
        datasets: [{ label, data: values, backgroundColor: ink, borderRadius: 3, maxBarThickness: 16 }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, ticks: { precision: 0, color: muted, font }, grid: { color: line }, border: { display: false } },
          y: { ticks: { color: ink, font }, grid: { display: false }, border: { display: false } },
        },
      },
    });
  }

  /** Splits a long axis label into two lines (Chart.js draws an array of strings as multiple lines). */
  private wrap(text: string, maxLength = 20): string | string[] {
    if (text.length <= maxLength) return text;
    const cut = text.lastIndexOf(' ', maxLength);
    return cut > 0 ? [text.slice(0, cut), text.slice(cut + 1)] : text;
  }

  private destroyCharts(): void {
    this.charts.forEach((chart) => chart.destroy());
    this.charts = [];
  }
}
