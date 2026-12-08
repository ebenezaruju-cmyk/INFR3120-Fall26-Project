import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IncidentService } from '../incident.service';

@Component({
  selector: 'app-incident-form',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">
        <!-- The heading and button change depending on whether we are creating or editing -->
        <h1 class="mb-4">{{ id ? 'Edit Incident' : 'Report New Incident' }}</h1>

        @if (error()) {
          <div class="alert alert-danger">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="title" class="form-label">Incident Title</label>
            <input id="title" name="title" class="form-control" [(ngModel)]="title" required>
          </div>

          <div class="mb-3">
            <label for="severity" class="form-label">Severity</label>
            <select id="severity" name="severity" class="form-select" [(ngModel)]="severity" required>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <!-- Status can only be changed when editing; new incidents start as Open -->
          @if (id) {
            <div class="mb-3">
              <label for="status" class="form-label">Status</label>
              <select id="status" name="status" class="form-select" [(ngModel)]="status">
                <option value="Open">Open</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          }

          <button type="submit" class="btn btn-danger">{{ id ? 'Save Changes' : 'Submit Incident' }}</button>
          <a routerLink="/" class="btn btn-secondary ms-2">Cancel</a>
        </form>
      </div>
    </div>
  `
})
export class IncidentFormPage implements OnInit {
  private service = inject(IncidentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // The incident id from the address (only present on the edit page)
  id: string | null = this.route.snapshot.paramMap.get('id');

  title = signal('');
  severity = signal('Low');
  status = signal('Open');
  error = signal('');

  // When editing, load the saved incident and fill in the form
  ngOnInit() {
    if (this.id) {
      this.service.getOne(this.id).subscribe({
        next: (incident) => {
          this.title.set(incident.title);
          this.severity.set(incident.severity);
          this.status.set(incident.status);
        },
        error: () => this.error.set('Could not load this incident.')
      });
    }
  }

  // Creates a new incident, or updates the existing one, then goes back to the dashboard
  onSubmit() {
    this.error.set('');
    const incident = {
      title: this.title(),
      severity: this.severity(),
      status: this.status()
    };
    const request = this.id
      ? this.service.update(this.id, incident)
      : this.service.create(incident);

    request.subscribe({
      next: () => this.router.navigate(['/']),
      error: () => this.error.set('Something went wrong. Please try again.')
    });
  }
}