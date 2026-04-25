import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api/test';

  constructor(private http: HttpClient) {}

  getPublicContent(): Observable<string> {
    return this.http.get(this.baseUrl + '/public', {
      responseType: 'text'
    });
  }
}
