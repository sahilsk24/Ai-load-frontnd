import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../admin.service';
import { Router } from '@angular/router';
import { ServerHealthComponent } from '../server-health/server-health.component';
import { UserAccountingComponent } from '../user-accounting/user-accounting.component';
import { LoadDistributionComponent } from '../load-distribution/load-distribution.component'; 
import { AdminOverviewComponent } from '../../admin-overview/admin-overview.component';


@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, AdminOverviewComponent, ServerHealthComponent, UserAccountingComponent, LoadDistributionComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  dashboard: any;
  loading = true;

  constructor(private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.adminService.getDashboard().subscribe({
      next: res => {
        this.dashboard = res;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.loading = false;
      }
    });
  }

   activeTab: string = 'overview';

 

  switchTab(tab: string) {
    this.activeTab = tab;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
