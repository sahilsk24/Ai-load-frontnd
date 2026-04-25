import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RequestService {

  private API = 'http://localhost:8080/api/request';

  constructor(private http: HttpClient) {}

  // sendRequest() {
  //   return this.http.post<any>(`${this.API}/send`, {
  //     type: 'POST',
  //     endpoint: '/api/data'
  //   });
  // }
  sendRequest() {
  return this.http.post<any>(`${this.API}/send`, {});
}
  checkMLStatus() {
    return this.http.get<any>(`${this.API}/ml-status`);
  }
}
