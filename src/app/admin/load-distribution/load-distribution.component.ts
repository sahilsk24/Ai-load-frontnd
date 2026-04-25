import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-load-distribution',
  imports: [CommonModule],
  templateUrl: './load-distribution.component.html',
  styleUrl: './load-distribution.component.css'
})
export class LoadDistributionComponent {
   loadData$: any[] = [];
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.http.get<any[]>('http://localhost:8080/api/admin/servers/load-distribution')
      .subscribe({
        next: (data) => {
          this.loadData$ = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading load distribution:', err);
          this.loading = false;
        }
      });
  }

}
