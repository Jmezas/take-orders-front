import { computed, Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../../shared/models/types';

@Injectable(
  { providedIn: 'root' }
)
export class CartService {
readonly items = signal<CartItem[]>([]);
  readonly isOpen = signal<boolean>(false); // Para controlar el sidebar lateral

  // Cálculos automáticos
  readonly totalItems = computed(() => this.items().reduce((acc, i) => acc + i.quantity, 0));

  readonly subtotal = computed(() =>
    this.items().reduce((acc, i) => acc + (i.currentPrice * i.quantity), 0)
  );

  // Calcula cuánto se ahorró comparando precio base vs precio obtenido
  readonly savings = computed(() => {
    const totalBase = this.items().reduce((acc, i) => acc + (i.product.basePrice * i.quantity), 0);
    return totalBase - this.subtotal();
  });

  toggleCart() {
    this.isOpen.update(v => !v);
  }

  addToCart(product: Product, quantityDelta: number) {
    this.items.update(currentItems => {
      const existingItem = currentItems.find(i => i.product.id === product.id);
      const currentQty = existingItem?.quantity || 0;
      const newQty = currentQty + quantityDelta;

      if (newQty <= 0) {
        return currentItems.filter(i => i.product.id !== product.id);
      }

      // Lógica de Precios Escalonados (Tiered Pricing)
      // Ordenamos tiers descendente para encontrar el mejor descuento aplicable
      const activeTier = product.tiers
        .sort((a, b) => b.minQuantity - a.minQuantity)
        .find(t => newQty >= t.minQuantity);

      const finalPrice = activeTier ? activeTier.unitPrice : product.basePrice;

      if (existingItem) {
        return currentItems.map(i => i.product.id === product.id
          ? { ...i, quantity: newQty, currentPrice: finalPrice }
          : i);
      }

      return [...currentItems, { product, quantity: newQty, currentPrice: finalPrice }];
    });

    // Abrir carrito automáticamente al agregar el primer item
    if (this.items().length === 1 && quantityDelta > 0) this.isOpen.set(true);
  }

}
