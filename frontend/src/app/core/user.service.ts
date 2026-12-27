import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateUserRequest, UpdateUserRequest, User } from './models';

/** Calls /api/users. ADMIN manages users; SUPERVISOR may only list them. */
@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/users';

  list(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  /** Technicians, to assign a ticket or filter the ticket list by assignee. */
  technicians(): Observable<User[]> {
    return this.http.get<User[]>(this.url, { params: { role: 'TECHNICIAN' } });
  }

  create(request: CreateUserRequest): Observable<User> {
    return this.http.post<User>(this.url, request);
  }

  update(id: number, request: UpdateUserRequest): Observable<User> {
    return this.http.put<User>(`${this.url}/${id}`, request);
  }
}
