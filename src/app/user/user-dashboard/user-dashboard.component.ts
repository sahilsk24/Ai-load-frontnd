import { Component ,OnInit} from '@angular/core';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-dashboard',
  imports: [CommonModule],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {
      dashboard: any;
  loading = true;

  constructor(private userService: UserService,
     private router: Router,
     private auth:AuthService
  ) {}

  ngOnInit(): void {
    this.userService.getDashboard().subscribe({
      next: (res) => {
        this.dashboard = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
    
  }
  goHome() {
  this.router.navigate(['user/home']); 
}
openDashboard(): void {
    this.router.navigate(['user/dashboard']);
  }

  logout(): void {
  this.auth.logoutRequest().subscribe({
    next: () => {
      localStorage.clear();
      this.router.navigate(['/login']);
    },
    error: () => {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
  });
}
}
