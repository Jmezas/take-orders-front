import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Order } from '../../../../shared/models/types';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, DecimalPipe, RouterLink],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  orders = signal<Order[]>([]);

  ngOnInit() {
    if (this.isBrowser) {
      const stored = localStorage.getItem('ab_orders');
      if (stored) {
        this.orders.set(JSON.parse(stored));
      }
    }
  }

  getStatusBadge(status: Order['status']): { color: string; text: string } {
    const badges = {
      solicitado: { color: 'bg-blue-100 text-blue-800', text: 'Solicitado' },
      confirmado: { color: 'bg-green-100 text-green-800', text: 'Confirmado' },
      rechazado: { color: 'bg-red-100 text-red-800', text: 'Rechazado' },
      facturado: { color: 'bg-purple-100 text-purple-800', text: 'Facturado' },
      entregado: { color: 'bg-gray-100 text-gray-800', text: 'Entregado' }
    };
    return badges[status];
  }
}
