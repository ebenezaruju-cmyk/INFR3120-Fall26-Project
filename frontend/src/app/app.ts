// Root component: the shell around every page (nav bar + the page that is currently showing).
import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; // RouterOutlet is where pages appear; RouterLink makes the Login link work
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // The nav bar reads auth.isLoggedIn() to decide whether to show Login or Logout
  auth = inject(AuthService);
}