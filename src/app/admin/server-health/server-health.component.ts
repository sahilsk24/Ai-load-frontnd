import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-server-health',
  imports: [CommonModule],
  templateUrl: './server-health.component.html',
  styleUrl: './server-health.component.css'
})
export class ServerHealthComponent {
    servers: any[] = [];
    mlDecision: any = null;
    currentDecision: any[] = [];
previousDecisions: any[] = [];

  loading = false;


  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

 loadData() {

  this.loading = true;

  // Server health
  this.http.get<any[]>('http://localhost:8080/api/admin/servers/health')
    .subscribe({
      next: (data) => {
        this.servers = data;
      },
      error: (err) => {
        console.error(err);
      }
    });

  // ML decision
  this.http.get<any>('http://localhost:8080/api/admin/servers/ai-decision')
    .subscribe({
      next: (res) => {

        this.mlDecision = res;
        this.currentDecision = res.current_decision || [];
        this.previousDecisions = res.previous_decisions || [];

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
}

  getCpuClass(cpuUsage: number): string {
    if (cpuUsage > 80) return 'usage-high';
    if (cpuUsage > 50) return 'usage-medium';
    return 'usage-low';
  }

  getMemoryClass(memoryUsage: number): string {
    if (memoryUsage > 80) return 'usage-high';
    if (memoryUsage > 50) return 'usage-medium';
    return 'usage-low';
  }
}
