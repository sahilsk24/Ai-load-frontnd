import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {

  private API = 'http://localhost:8080/api/user';

  constructor(private http: HttpClient) {}

  getDashboard() {
    return this.http.get<any>(`${this.API}/dashboard`);
  }
}
