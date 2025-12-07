export interface PriceTier {
  minQuantity: number;
  unitPrice: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  basePrice: number;
  tiers: PriceTier[]; // Reglas de mayoreo
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  currentPrice: number; // Precio calculado
}

export interface User {
  documentType: 'RUC' | 'DNI';
  documentNumber: string;
  razonSocial: string;
  address: string;
  phone: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  savings: number;
  total: number;
  deliveryAddress: string;
  deliveryDate: string;
  paymentMethod: 'tarjeta' | 'transferencia' | 'efectivo';
  cashAmount?: number;
  status: 'solicitado' | 'confirmado' | 'rechazado' | 'facturado' | 'entregado';
  createdAt: Date;
}
