import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {

  orderData: any;

  constructor(private router: Router) {
    this.orderData = this.router.getCurrentNavigation()?.extras.state;
  }

  goHome() {
    this.router.navigate(['user/home']);
  }
}