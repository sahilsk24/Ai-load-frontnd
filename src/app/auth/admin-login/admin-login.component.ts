import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [
    CommonModule,          // for *ngIf
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {

  loginForm: FormGroup;
  loginError = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      emailOrUsername: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.loginForm.invalid) return;

    this.loginError = '';

    this.auth.adminLogin(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.auth.saveAuthData(res.token, res.role);
        this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        this.loginError = 'Invalid admin credentials';
      }
    });
  }
}
