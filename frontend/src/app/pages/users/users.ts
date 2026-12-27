import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { errorMessage } from '../../core/api-error';
import { LabelPipe, TranslatePipe } from '../../core/display.pipes';
import { translate } from '../../core/i18n';
import { Role, ROLES, User } from '../../core/models';
import { UserService } from '../../core/user.service';

/**
 * User accounts: add, edit, deactivate. ADMIN only (roleGuard).
 * There is no delete: a user's tickets and audit entries must keep their author.
 */
@Component({
  selector: 'app-users',
  imports: [
    ReactiveFormsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatCheckboxModule,
    MatButtonModule, MatIconModule, LabelPipe, TranslatePipe,
  ],
  templateUrl: './users.html',
})
export class Users {
  private readonly userService = inject(UserService);
  private readonly snackBar = inject(MatSnackBar);

  readonly roles = ROLES;
  readonly columns = ['name', 'email', 'role', 'access', 'actions'];
  readonly users = signal<User[]>([]);
  readonly error = signal<string | null>(null);
  /** null = form hidden, 0 = adding a user, otherwise the id of the user being edited. */
  readonly editingId = signal<number | null>(null);

  // Same rules as the backend (CreateUserRequest / UpdateUserRequest).
  readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(50)]],
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    role: ['TECHNICIAN' as Role, Validators.required],
    password: [''],
    active: [true],
  });

  constructor() {
    this.load();
  }

  load(): void {
    this.userService.list().subscribe({
      next: (list) => this.users.set(list),
      error: (err) => this.error.set(errorMessage(err)),
    });
  }

  startAdd(): void {
    this.form.reset();
    this.form.controls.username.enable();
    this.setPasswordRequired(true);
    this.editingId.set(0);
  }

  startEdit(user: User): void {
    this.form.reset({ ...user, password: '' });
    this.form.controls.username.disable(); // the username never changes: it identifies the account
    this.setPasswordRequired(false);
    this.editingId.set(user.id);
    scrollTo({ top: 0 });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, fullName, email, role, password, active } = this.form.getRawValue();
    const id = this.editingId();
    const call = id
      ? this.userService.update(id, { fullName, email, role, active, password: password || null })
      : this.userService.create({ username: username.trim(), fullName, email, role, password });
    call.subscribe({
      next: () => {
        this.notify(translate(id ? 'users.updated' : 'users.added'));
        this.editingId.set(null);
        this.load();
      },
      error: (err) => this.notify(errorMessage(err)),
    });
  }

  /** A new user needs a password; when editing, an empty field keeps the current one. */
  private setPasswordRequired(required: boolean): void {
    const length = [Validators.minLength(8), Validators.maxLength(72)];
    this.form.controls.password.setValidators(required ? [Validators.required, ...length] : length);
    this.form.controls.password.updateValueAndValidity();
  }

  private notify(message: string): void {
    this.snackBar.open(message, 'OK', { duration: 5000 });
  }
}
