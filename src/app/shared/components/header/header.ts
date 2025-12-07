import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  cart = inject(CartService);
  auth = inject(AuthService);
  productService = inject(ProductService);

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.productService.setSearchQuery(input.value);
  }
}
