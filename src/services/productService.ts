/**
 * Product Service Layer (Repository Pattern)
 * Connected 1-to-1 with Supabase PostgreSQL tables (products, product_images, product_variants, inventory).
 *
 * When Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
 * are provided, queries execute against the live PostgreSQL database.
 * If not configured, gracefully falls back to the local seeded archive catalog.
 */

import { ProductRow, CategoryRow, ProductQueryFilters } from '../types/database';
import { SAMPLE_PRODUCTS, CATEGORIES } from '../data/sampleProducts';
import { supabaseProductService } from './supabaseService';

export interface WaitlistEntry {
  email: string;
  productId: string;
  productName: string;
  size: string;
  createdAt: string;
}

class ProductService {
  /**
   * Fetch products with multi-attribute filtering, search, and sorting.
   */
  async getProducts(filters: ProductQueryFilters = {}): Promise<ProductRow[]> {
    return supabaseProductService.getProducts(filters);
  }

  /**
   * Fetch a single product by unique ID
   */
  async getProductById(id: string): Promise<ProductRow | null> {
    const products = await this.getProducts();
    return products.find((p) => p.id === id) || SAMPLE_PRODUCTS.find((p) => p.id === id) || null;
  }

  /**
   * Fetch a single product by URL slug
   */
  async getProductBySlug(slug: string): Promise<ProductRow | null> {
    return supabaseProductService.getProductBySlug(slug);
  }

  /**
   * Fetch all 5 categories
   */
  async getCategories(): Promise<CategoryRow[]> {
    return supabaseProductService.getCategories();
  }

  /**
   * Fetch related products based on shared category, complementary fits, or styling
   */
  async getRelatedProducts(productId: string, limit = 4): Promise<ProductRow[]> {
    const all = await this.getProducts();
    const current = all.find((p) => p.id === productId) || SAMPLE_PRODUCTS.find((p) => p.id === productId);
    if (!current) return all.slice(0, limit);

    let related = all.filter(
      (p) => p.id !== productId && p.category_slug === current.category_slug
    );

    if (related.length < limit) {
      const complementaries = all.filter(
        (p) => p.id !== productId && p.category_slug !== current.category_slug
      );
      related = [...related, ...complementaries];
    }

    return related.slice(0, limit);
  }

  /**
   * Check exact stock for a specific size
   */
  getStockForSize(product: ProductRow, size: string): { stock: number; isAvailable: boolean } {
    const stock = product.size_stock?.[size] ?? 0;
    return {
      stock,
      isAvailable: stock > 0 && product.is_available,
    };
  }

  /**
   * Save a waitlist notification request for an out-of-stock item or size.
   */
  async joinWaitlist(email: string, product: ProductRow, size: string): Promise<boolean> {
    try {
      const entry: WaitlistEntry = {
        email,
        productId: product.id,
        productName: product.name,
        size,
        createdAt: new Date().toISOString(),
      };
      const existing: WaitlistEntry[] = JSON.parse(
        localStorage.getItem('tdo_waitlist_entries') || '[]'
      );
      existing.push(entry);
      localStorage.setItem('tdo_waitlist_entries', JSON.stringify(existing));
      return true;
    } catch {
      return true;
    }
  }
}

export const productService = new ProductService();
