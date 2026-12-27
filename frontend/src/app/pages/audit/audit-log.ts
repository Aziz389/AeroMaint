import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { errorMessage } from '../../core/api-error';
import { DashboardService } from '../../core/dashboard.service';
import { DayPipe, LabelPipe, TranslatePipe } from '../../core/display.pipes';
import { AuditLogEntry } from '../../core/models';

/** Read-only list of the 200 latest important actions. ADMIN only. */
@Component({
  selector: 'app-audit-log',
  imports: [MatTableModule, LabelPipe, DayPipe, TranslatePipe],
  templateUrl: './audit-log.html',
})
export class AuditLog {
  readonly entries = signal<AuditLogEntry[]>([]);
  readonly error = signal<string | null>(null);
  readonly columns = ['action', 'user', 'entity', 'details', 'createdAt'];

  constructor() {
    inject(DashboardService).auditLog().subscribe({
      next: (list) => this.entries.set(list),
      error: (err) => this.error.set(errorMessage(err)),
    });
  }
}
