import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  ContactRequest,
  ContactResponse,
  PortfolioData,
  ProjectItem
} from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/portfolio';

  getPortfolio(): Observable<PortfolioData> {
    return this.http.get<PortfolioData>(this.baseUrl);
  }

  getProjects(category?: string): Observable<ProjectItem[]> {
    const query = category && category !== 'All'
      ? `?category=${encodeURIComponent(category)}`
      : '';
    return this.http.get<ProjectItem[]>(`${this.baseUrl}/projects${query}`);
  }

  submitContact(payload: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(`${this.baseUrl}/contact`, payload);
  }
}
