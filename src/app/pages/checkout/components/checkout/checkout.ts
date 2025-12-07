import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../../core/services/cart.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  cart = inject(CartService);
  auth = inject(AuthService);
  router = inject(Router);

  currentStep = signal<number>(1);

  // Datos de Despacho
  deliveryAddress = signal<string>('');
  deliveryDate = signal<string>('2025-12-06');

  // Datos de Pago
  paymentMethod = signal<'tarjeta' | 'transferencia' | 'efectivo'>('transferencia');
  cashAmount = signal<number>(0);

  ngOnInit() {
    // Cargar dirección del usuario
    const user = this.auth.currentUser();
    if (user) {
      this.deliveryAddress.set(user.address);
    }
  }

  nextStep() {
    if (this.currentStep() < 2) {
      this.currentStep.set(this.currentStep() + 1);
    }
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.set(this.currentStep() - 1);
    }
  }

  selectDate(date: string) {
    this.deliveryDate.set(date);
  }

  selectPaymentMethod(method: 'tarjeta' | 'transferencia' | 'efectivo') {
    this.paymentMethod.set(method);
  }

  calculateChange(): number {
    if (this.paymentMethod() === 'efectivo' && this.cashAmount() > 0) {
      return this.cashAmount() - this.cart.subtotal();
    }
    return 0;
  }

  finishOrder() {
    const user = this.auth.currentUser();
    if (!user) return;

    const order = {
      id: Date.now().toString(),
      userId: user.documentNumber,
      items: this.cart.items(),
      subtotal: this.cart.subtotal(),
      savings: this.cart.savings(),
      total: this.cart.subtotal(),
      deliveryAddress: this.deliveryAddress(),
      deliveryDate: this.deliveryDate(),
      paymentMethod: this.paymentMethod(),
      cashAmount: this.paymentMethod() === 'efectivo' ? this.cashAmount() : undefined,
      status: 'solicitado' as const,
      createdAt: new Date()
    };

    console.log('Pedido creado:', order);

    // Guardar en localStorage para demo
    const orders = JSON.parse(localStorage.getItem('ab_orders') || '[]');
    orders.push(order);
    localStorage.setItem('ab_orders', JSON.stringify(orders));

    // Limpiar carrito
    this.cart.items().forEach(item => {
      this.cart.addToCart(item.product, -item.quantity);
    });

    alert('¡Pedido realizado con éxito! Tu pedido ha sido registrado.');
    this.router.navigate(['/']);
  }
}
