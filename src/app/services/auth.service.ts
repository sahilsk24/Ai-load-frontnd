import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  userLogin(data: any) {
  return this.http.post<{ token: string; role: string }>(
    `${this.API}/auth/login`,
    data
  );
}


  userSignup(data: any) {
    return this.http.post(`${this.API}/auth/signup`, data);
  }

  adminLogin(data: any) {
    return this.http.post(`${this.API}/auth/admin/login`, data);
  }

  saveAuthData(token: string, role: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
  }

  logout() {
    localStorage.clear();
  }
  logoutRequest() {
  return this.http.post(`${this.API}/auth/logout`, {});
}
}
