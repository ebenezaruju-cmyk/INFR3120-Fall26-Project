import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';

// What one incident looks like (the same fields as his Part 1 app)
export interface Incident {
  _id?: string;
  title: string;
  severity: string;
  status: string;
  date?: string;
}

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private http = inject(HttpClient);
  private url = `${API_URL}/api/incidents`;

  // Get all incidents
  getAll() {
    return this.http.get<Incident[]>(this.url);
  }

  // Get one incident (used by the edit page)
  getOne(id: string) {
    return this.http.get<Incident>(`${this.url}/${id}`);
  }

  // Create a new incident
  create(incident: Incident) {
    return this.http.post<Incident>(this.url, incident);
  }

  // Update an existing incident
  update(id: string, incident: Incident) {
    return this.http.put<Incident>(`${this.url}/${id}`, incident);
  }

  // Delete an incident
  delete(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }
}