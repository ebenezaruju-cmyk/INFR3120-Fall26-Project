import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-5">
        <h1 class="mb-4">Register</h1>

        @if (error()) {
          <div class="alert alert-danger">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input id="username" name="username" class="form-control" [(ngModel)]="username" required>
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input id="email" name="email" type="email" class="form-control" [(ngModel)]="email" required>
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password (6+ characters)</label>
            <input id="password" name="password" type="password" class="form-control" [(ngModel)]="password" required>
          </div>
          <div class="mb-3">
            <label for="confirm" class="form-label">Confirm Password</label>
            <input id="confirm" name="confirm" type="password" class="form-control" [(ngModel)]="confirm" required>
          </div>
          <button type="submit" class="btn btn-danger">Register</button>
        </form>

        <p class="mt-3">Already have an account? <a routerLink="/login">Login here</a></p>
      </div>
    </div>
  `
})
export class RegisterPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  email = '';
  password = '';
  confirm = '';
  error = signal('');

  // Checks the passwords match, registers, then goes to the login page
  onSubmit() {
    this.error.set('');
    if (this.password !== this.confirm) {
      this.error.set('Passwords do not match.');
      return;
    }
    this.auth.register({ username: this.username, email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => this.error.set(err.error?.message || 'Registration failed.')
    });
  }
}