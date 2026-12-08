import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Incident, IncidentService } from '../incident.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h1>Incident Dashboard</h1>
      <a class="btn btn-danger" routerLink="/incidents/new">+ Report New Incident</a>
    </div>

    @if (error()) {
      <div class="alert alert-danger">{{ error() }}</div>
    }

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Title</th><th>Severity</th><th>Status</th><th>Reported</th>
          <!-- Actions column only appears when logged in -->
          @if (auth.isLoggedIn()) { <th>Actions</th> }
        </tr>
      </thead>
      <tbody>
        @for (i of incidents(); track i._id) {
          <tr>
            <td>{{ i.title }}</td>
            <td>{{ i.severity }}</td>
            <td>{{ i.status }}</td>
            <td>{{ i.date }}</td>
            @if (auth.isLoggedIn()) {
              <td>
                <a class="btn btn-sm btn-outline-primary me-2" [routerLink]="['/incidents', i._id, 'edit']">Edit</a>
                <button class="btn btn-sm btn-outline-danger" (click)="remove(i._id!)">Delete</button>
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
  `
})
export class HomePage implements OnInit {
  private service = inject(IncidentService);
  auth = inject(AuthService);

  incidents = signal<Incident[]>([]);
  error = signal('');

  ngOnInit() {
    this.load();
  }

  // Fetches the incident list from the API
  load() {
    this.service.getAll().subscribe({
      next: (data) => this.incidents.set(data),
      error: () => this.error.set('Could not load incidents.')
    });
  }

  // Asks for confirmation, deletes the incident, then refreshes the list
  remove(id: string) {
    if (!confirm('Delete this incident?')) return;
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not delete. Are you logged in?')
    });
  }
}