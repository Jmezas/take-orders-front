import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { MainLayout } from './shared/layouts/main-layout/main-layout';
import { Login } from './pages/auth/components/login/login';
import { Register } from './pages/auth/components/register/register';
import { Home } from './pages/home/components/home/home';
import { Checkout } from './pages/checkout/components/checkout/checkout';
import { Orders } from './pages/orders/components/orders/orders';
import { Profile } from './pages/profile/components/profile/profile';

export const routes: Routes = [
  // Ruta de Auth (Layout independiente)
  {
    path: 'auth/login',
    component: Login
  },
  {
    path: 'auth/register',
    component: Register
  },

  // Rutas Principales (Layout con Navbar y Footer)
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: '', component: Home },
      { path: 'checkout', component: Checkout },
      { path: 'orders', component: Orders },
      { path: 'profile', component: Profile }
    ]
  },

  { path: '**', redirectTo: '' }
];
