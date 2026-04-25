import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminService {

  private API = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  // Admin dashboard (includes server health + system overview)
  getDashboard() {
    return this.http.get<any>(`${this.API}/dashboard`);
  }
}
