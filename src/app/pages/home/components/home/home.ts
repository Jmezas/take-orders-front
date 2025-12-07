import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../../../core/services/cart.service';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../shared/models/types';

@Component({
  selector: 'app-home',
  imports: [CommonModule, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  cart = inject(CartService);
  productService = inject(ProductService);

  // Usar productos del servicio
  products = this.productService.filteredProducts;

  getQty(productId: string): number {
    const item = this.cart.items().find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  }
}
