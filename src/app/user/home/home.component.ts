

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RequestService } from '../request.service';
import { AuthService } from '../../services/auth.service';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;   
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  loading = false;

  products: Product[] = [
    { id: 1, name: 'T-Shirt',  price: 499,  image: 'assets/shirt.png' },
    { id: 2, name: 'Jeans',    price: 999,  image: 'assets/jeans.png' },
    { id: 3, name: 'Jacket',   price: 1499, image: 'assets/jacket.png' },
    { id: 4, name: 'Sneakers', price: 1999, image: 'assets/shoe.png' }
  ];

  constructor(
    private requestService: RequestService,
    private router: Router,
    private auth:AuthService
  ) {}

  buyProduct(product: Product): void {

    this.loading = true;

    this.requestService.sendRequest().subscribe({
      next: (res) => {

        const orderData = {
          product,
          orderId: 'ORD' + Math.floor(Math.random() * 100000),
          assignedServer: res.assignedServer,
          serverIp: res.serverIp,
          responseTime: res.responseTime,
          selectionMethod: res.selectionMethod
        };

        this.loading = false;

        this.router.navigate(['/checkout'], {
          state: orderData
        });
      },
      error: () => {
        this.loading = false;
        alert("Server error. Try again.");
      }
    });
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