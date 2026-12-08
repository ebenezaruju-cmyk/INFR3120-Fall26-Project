import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';

// Shape of an incident as returned by the API
export interface Incident {
  _id?: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private http = inject(HttpClient);
  private url = `${API_URL}/api/incidents`;

  getAll() { return this.http.get<Incident[]>(this.url); }
  getOne(id: string) { return this.http.get<Incident>(`${this.url}/${id}`); }
  create(incident: Incident) { return this.http.post<Incident>(this.url, incident); }
  update(id: string, incident: Incident) { return this.http.put<Incident>(`${this.url}/${id}`, incident); }
  delete(id: string) { return this.http.delete(`${this.url}/${id}`); }
}