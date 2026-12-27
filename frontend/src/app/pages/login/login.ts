import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { errorMessage } from '../../core/api-error';
import { AuthService } from '../../core/auth.service';
import { TranslatePipe } from '../../core/display.pipes';
import { LanguageSwitch } from '../../layout/language-switch';

/** Positions of the "broken" lights on the right edge of the runway drawing. */
const LIGHTS_OUT = [6, 7, 9];

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, TranslatePipe, LanguageSwitch],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  // Coordinates used by the runway drawing in login.html
  readonly thresholdBars = [236, 250, 264, 278, 314, 328, 342, 356];
  readonly centreLine = [212, 272, 332, 392, 452, 512, 566];
  readonly edgeLights = Array.from({ length: 16 }, (_, i) => i).flatMap((i) => [
    { x: 213, y: -80 + i * 64, out: false },
    { x: 387, y: -80 + i * 64, out: LIGHTS_OUT.includes(i) },
  ]);

  constructor() {
    // Already logged in (e.g. page refresh): go straight to the app.
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, password } = this.form.getRawValue();
    this.loading.set(true);
    this.error.set(null);

    this.auth.login(username, password).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error.set(errorMessage(err));
        this.loading.set(false);
      },
    });
  }
}
