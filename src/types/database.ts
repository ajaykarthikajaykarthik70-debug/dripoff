/**
 * Supabase-ready TypeScript types and database schema definition.
 * Models relational tables for products, categories, variants, inventory, and images.
 */

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: CategoryRow;
        Insert: Omit<CategoryRow, 'created_at'>;
        Update: Partial<Omit<CategoryRow, 'id' | 'created_at'>>;
      };
      products: {
        Row: ProductRow;
        Insert: Omit<ProductRow, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<ProductRow, 'id' | 'created_at'>>;
      };
      product_inventory: {
        Row: ProductInventoryRow;
        Insert: ProductInventoryRow;
        Update: Partial<ProductInventoryRow>;
      };
    };
  };
}

export interface CategoryRow {
  id: string;
  name: string;
  slug: 'oversized-t-shirts' | 'regular-t-shirts' | 'shirts' | 'baggy-pants' | 'jackets';
  tagline: string;
  description: string;
  cover_image: string;
  display_order: number;
  created_at?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface SizeStock {
  size: string;
  stock: number;
  isAvailable: boolean;
}

export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  category_slug: 'oversized-t-shirts' | 'regular-t-shirts' | 'shirts' | 'baggy-pants' | 'jackets';
  category_name: string;
  sku: string;
  price: number;
  original_price?: number;
  discount_percentage?: number;
  is_new_arrival: boolean;
  is_best_seller: boolean;
  is_featured: boolean;
  is_available: boolean; // Product-level availability
  total_stock: number;
  fit: string;
  fabric: string;
  gsm: number;
  description: string;
  details: string[];
  care_instructions: string[];
  model_info: string;
  images: string[];
  colors: ColorOption[];
  sizes: string[];
  size_stock: Record<string, number>; // Size -> quantity
  created_at?: string;
  updated_at?: string;
}

export interface ProductInventoryRow {
  product_id: string;
  size: string;
  color: string;
  quantity: number;
  sku_variant: string;
}

// Client-facing query filter parameters
export interface ProductQueryFilters {
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'discount' | 'featured';
  inStockOnly?: boolean;
  onSaleOnly?: boolean;
  searchQuery?: string;
}
