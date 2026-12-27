import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { errorMessage } from '../../core/api-error';
import { TranslatePipe } from '../../core/display.pipes';
import { translate } from '../../core/i18n';
import { Zone, ZoneRequest } from '../../core/models';
import { ZoneService } from '../../core/zone.service';

/** Airport zones: add, edit, delete. ADMIN only (roleGuard). The backend refuses to delete a zone with equipment. */
@Component({
  selector: 'app-zones',
  imports: [ReactiveFormsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, TranslatePipe],
  templateUrl: './zones.html',
})
export class Zones {
  private readonly zoneService = inject(ZoneService);
  private readonly snackBar = inject(MatSnackBar);

  readonly zones = signal<Zone[]>([]);
  readonly error = signal<string | null>(null);
  readonly columns = ['name', 'actions'];
  /** null = form hidden, 0 = adding a zone, otherwise the id of the zone being edited. */
  readonly editingId = signal<number | null>(null);

  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(255)],
  });

  constructor() {
    this.load();
  }

  load(): void {
    this.zoneService.list().subscribe({
      next: (list) => this.zones.set(list),
      error: (err) => this.error.set(errorMessage(err)),
    });
  }

  startAdd(): void {
    this.form.reset();
    this.editingId.set(0);
  }

  startEdit(zone: Zone): void {
    this.form.reset({ name: zone.name, description: zone.description ?? '' });
    this.editingId.set(zone.id);
    scrollTo({ top: 0 });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, description } = this.form.getRawValue();
    const request: ZoneRequest = { name: name.trim(), description: description.trim() || null };
    const id = this.editingId();
    const call = id ? this.zoneService.update(id, request) : this.zoneService.create(request);
    call.subscribe({
      next: () => {
        this.notify(translate(id ? 'zones.updated' : 'zones.added'));
        this.editingId.set(null);
        this.load();
      },
      error: (err) => this.notify(errorMessage(err)),
    });
  }

  delete(zone: Zone): void {
    if (!confirm(translate('zones.confirmDelete', { name: zone.name }))) return;
    this.zoneService.delete(zone.id).subscribe({
      next: () => {
        this.notify(translate('zones.deleted'));
        this.load();
      },
      error: (err) => this.notify(errorMessage(err)),
    });
  }

  private notify(message: string): void {
    this.snackBar.open(message, 'OK', { duration: 5000 });
  }
}
