import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-overview.component.html',
  styleUrls: ['./admin-overview.component.css']
})
export class AdminOverviewComponent implements OnInit {
  dashboard: any;
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.http.get<any>('http://localhost:8080/api/admin/dashboard')
      .subscribe({
        next: (data) => {
          this.dashboard = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading dashboard:', err);
          this.loading = false;
        }
      });
  }

  getCpuClass(cpu: number): string {
    if (cpu > 80) return 'usage-high';
    if (cpu > 50) return 'usage-medium';
    return 'usage-low';
  }

  getMemoryClass(memory: number): string {
    if (memory > 80) return 'usage-high';
    if (memory > 50) return 'usage-medium';
    return 'usage-low';
  }
}