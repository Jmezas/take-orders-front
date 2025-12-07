import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../../shared/models/types';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  searchQuery = signal<string>('');

  // Catálogo completo de productos (datos en duro para demo)
  private allProducts = signal<Product[]>([
    {
      id: '1',
      name: 'Aceite Vegetal Cocinero 20 Lt',
      brand: 'Alicorp',
      category: 'Aceites',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/27471616-512-512/20194605.jpg',
      basePrice: 178.42,
      tiers: [{ minQuantity: 3, unitPrice: 176.0 }],
    },
    {
      id: '2',
      name: 'Arroz Superior Faraón Saco x 49 kg',
      brand: 'Faraón',
      category: 'Abarrotes',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/565744-512-512/200387.jpg',
      basePrice: 192.0,
      tiers: [{ minQuantity: 5, unitPrice: 185.0 }],
    },
    {
      id: '3',
      name: 'Aceite Primor Premium 1L',
      brand: 'Alicorp',
      category: 'Aceites',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/554972-512-512/202684.jpg',
      basePrice: 12.5,
      tiers: [{ minQuantity: 12, unitPrice: 11.8 }],
    },
    {
      id: '4',
      name: 'Leche Gloria Azul 400gr Pack 24',
      brand: 'Gloria',
      category: 'Lácteos',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/28555294-512-512/7750243053648.jpg',
      basePrice: 98.0,
      tiers: [],
    },
    {
      id: '5',
      name: 'Azúcar Blanca Cartavio 50kg',
      brand: 'Cartavio',
      category: 'Abarrotes',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/390481-512-512/980282.jpg',
      basePrice: 145.0,
      tiers: [{ minQuantity: 10, unitPrice: 140.0 }],
    },
    {
      id: '6',
      name: 'Detergente Ariel 6kg',
      brand: 'Ariel',
      category: 'Limpieza',
      imageUrl: 'https://plazavea.vteximg.com.br/arquivos/ids/27608775-512-512/20204427.jpg',
      basePrice: 65.0,
      tiers: [{ minQuantity: 6, unitPrice: 62.0 }],
    },
  ]);

  // Productos filtrados según búsqueda
  filteredProducts = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.allProducts();

    return this.allProducts().filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  });

  setSearchQuery(query: string) {
    this.searchQuery.set(query);
  }
}
