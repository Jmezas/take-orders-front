import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from '../../components/header/header';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Header, CommonModule, DecimalPipe],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  cart = inject(CartService);
  private router = inject(Router);

  goToCheckout() {
    this.cart.toggleCart();
    this.router.navigate(['/checkout']);
  }
}
