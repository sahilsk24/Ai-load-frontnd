import { Routes } from '@angular/router';
// import { HomeComponent } from './home/home.component';
import { UserLoginComponent } from './auth/user-login/user-login.component';
import { UserSignupComponent } from './auth/user-signup/user-signup.component';
import { AdminLoginComponent } from './auth/admin-login/admin-login.component';
import { UserDashboardComponent } from './user/user-dashboard/user-dashboard.component';
import { HomeComponent } from './user/home/home.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { CheckoutComponent } from './user/checkout/checkout.component';
export const routes: Routes = [
  { path: 'login', component: UserLoginComponent },
  { path: 'signup', component: UserSignupComponent },
  { path: 'admin/login', component: AdminLoginComponent },

  { path: 'user/dashboard', component: UserDashboardComponent },
  { path: 'user/home', component: HomeComponent },
{path: 'admin/dashboard', component: AdminDashboardComponent},
{ path: 'checkout', component: CheckoutComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
