import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Zone, ZoneRequest } from './models';

/** Calls /api/zones. Everyone can read zones; ADMIN manages them. */
@Injectable({ providedIn: 'root' })
export class ZoneService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/zones';

  list(): Observable<Zone[]> {
    return this.http.get<Zone[]>(this.url);
  }

  create(request: ZoneRequest): Observable<Zone> {
    return this.http.post<Zone>(this.url, request);
  }

  update(id: number, request: ZoneRequest): Observable<Zone> {
    return this.http.put<Zone>(`${this.url}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
