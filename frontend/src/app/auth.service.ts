import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { API_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  // true when a login token is saved in the browser. The nav bar and route guard read this.
  isLoggedIn = signal<boolean>(!!localStorage.getItem('token'));

  // Sends the new account details to the API
  register(data: { username: string; password: string }) {
    return this.http.post(`${API_URL}/api/auth/register`, data);
  }

  // Sends the login details. If it works, the API returns a token, which we save.
  login(data: { username: string; password: string }) {
    return this.http.post<{ token: string }>(`${API_URL}/api/auth/login`, data).pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        this.isLoggedIn.set(true);
      })
    );
  }

  // Removes the token and sends the user back to the login page
  logout() {
    localStorage.removeItem('token');
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }

  // Used later to attach the token to requests that need a login
  getToken() {
    return localStorage.getItem('token');
  }
}