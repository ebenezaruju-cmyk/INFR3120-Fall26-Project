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
            <label for="description" class="form-label">Description</label>
            <textarea id="description" name="description" rows="3" class="form-control" [(ngModel)]="description" required></textarea>
          </div>

          <div class="mb-3">
            <label for="category" class="form-label">Category</label>
            <select id="category" name="category" class="form-select" [(ngModel)]="category">
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
              <option value="Network">Network</option>
              <option value="Security">Security</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div class="mb-3">
            <label for="priority" class="form-label">Priority</label>
            <select id="priority" name="priority" class="form-select" [(ngModel)]="priority">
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
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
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
  description = signal('');
  category = signal('Other');
  priority = signal('Medium');
  status = signal('Open');
  error = signal('');

  // When editing, load the saved incident and fill in the form
  ngOnInit() {
    if (this.id) {
      this.service.getOne(this.id).subscribe({
        next: (incident) => {
          this.title.set(incident.title);
          this.description.set(incident.description);
          this.category.set(incident.category);
          this.priority.set(incident.priority);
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
      description: this.description(),
      category: this.category(),
      priority: this.priority(),
      status: this.status()
    };
    const request = this.id
      ? this.service.update(this.id, incident)
      : this.service.create(incident);

    request.subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => this.error.set(err.error?.message || 'Something went wrong. Please try again.')
    });
  }
}