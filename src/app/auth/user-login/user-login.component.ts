import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';   
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [
    CommonModule,            // ✅ REQUIRED for *ngIf, *ngFor
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './user-login.component.html',
  styleUrl: './user-login.component.css'
})
export class UserLoginComponent {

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

    this.auth.userLogin(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.auth.saveAuthData(res.token, res.role);
        this.router.navigate(['user/home']);
      },
      error: () => {
        this.loginError = 'Invalid email/username or password';
      }
    });
  }
}
