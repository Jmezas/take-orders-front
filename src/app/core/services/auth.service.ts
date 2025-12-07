import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../shared/models/types';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Signal para estado reactivo del usuario
  currentUser = signal<User | null>(null);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  constructor(private router: Router) {
    // Recuperar sesión si existe (persistencia básica)
    if (this.isBrowser) {
      const stored = localStorage.getItem('ab_user');
      if (stored) this.currentUser.set(JSON.parse(stored));
    }
  }

  login(documentNumber: string, password: string): boolean {
    // Mock login: Acepta cualquier password por ahora
    if (documentNumber.length >= 8) {
      const user: User = {
        documentType: documentNumber.length === 11 ? 'RUC' : 'DNI',
        documentNumber,
        razonSocial: 'Bodega Jhaser E.I.R.L',
        address: 'Av. Francisco Javier Mariátegui 543 - Jesús María',
        phone: '987654321'
      };
      this.currentUser.set(user);
      if (this.isBrowser) {
        localStorage.setItem('ab_user', JSON.stringify(user));
      }
      this.router.navigate(['/']);
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser.set(null);
    if (this.isBrowser) {
      localStorage.removeItem('ab_user');
    }
    this.router.navigate(['/auth/login']);
  }
}
