// On success the API returns a token, which AuthService saves in the browser.
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-5">
        <h1 class="mb-4">Login</h1>

        <!-- Shows a message if the login failed -->
        @if (error()) {
          <div class="alert alert-danger">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input id="username" name="username" class="form-control" [(ngModel)]="username" required>
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input id="password" name="password" type="password" class="form-control" [(ngModel)]="password" required>
          </div>
          <button type="submit" class="btn btn-dark">Login</button>
        </form>

        <p class="mt-3">No account? <a routerLink="/register">Register here</a></p>
      </div>
    </div>
  `
})
export class LoginPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  // These are filled in by the form fields (two-way binding with ngModel)
  username = '';
  password = '';
  error = signal('');

  // Runs when the form is submitted: asks the API to log in, then goes to the home page
  onSubmit() {
    this.error.set('');
    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => this.error.set('Login failed. Check your username and password.')
    });
  }
}