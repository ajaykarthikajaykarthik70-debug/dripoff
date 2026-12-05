/**
 * Supabase Database TypeScript Definitions
 * Automatically maps to the 17 PostgreSQL tables in Supabase.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRoleType = 'customer' | 'staff' | 'manager' | 'admin' | 'super_admin';
export type OrderStatusType = 'pending' | 'processing' | 'preparing_shipment' | 'dispatched' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatusType = 'pending' | 'authorized' | 'captured' | 'failed' | 'refunded' | 'cod_pending' | 'cod_collected';
export type PaymentGatewayType = 'stripe' | 'razorpay' | 'cod' | 'cashfree' | 'manual';
export type ShipmentStatusType = 'label_created' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed_attempt' | 'returned_to_origin';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          tier: string;
          sizing_preference: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          tier?: string;
          sizing_preference?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      user_roles: {
        Row: {
          id: string;
          user_id: string;
          role: UserRoleType;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role?: UserRoleType;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['user_roles']['Insert']>;
      };
      products: {
        Row: {
          id: string;
          sku: string;
          name: string;
          slug: string;
          category_slug: string;
          category_name: string;
          description: string | null;
          price: number;
          original_price: number | null;
          discount_percentage: number;
          fit: string;
          fabric: string;
          gsm: number;
          details: Json;
          care_instructions: Json;
          model_info: string | null;
          is_available: boolean;
          is_new_arrival: boolean;
          is_best_seller: boolean;
          is_featured: boolean;
          total_stock: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          sku: string;
          name: string;
          slug: string;
          category_slug: string;
          category_name: string;
          description?: string | null;
          price: number;
          original_price?: number | null;
          discount_percentage?: number;
          fit?: string;
          fabric?: string;
          gsm?: number;
          details?: Json;
          care_instructions?: Json;
          model_info?: string | null;
          is_available?: boolean;
          is_new_arrival?: boolean;
          is_best_seller?: boolean;
          is_featured?: boolean;
          total_stock?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          image_url: string;
          alt_text: string | null;
          display_order: number;
          is_primary: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          image_url: string;
          alt_text?: string | null;
          display_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['product_images']['Insert']>;
      };
      product_variants: {
        Row: {
          id: string;
          product_id: string;
          variant_sku: string;
          size: string;
          color_name: string;
          color_hex: string;
          price_override: number | null;
          is_available: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          variant_sku: string;
          size: string;
          color_name: string;
          color_hex?: string;
          price_override?: number | null;
          is_available?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['product_variants']['Insert']>;
      };
      inventory: {
        Row: {
          id: string;
          variant_id: string;
          product_id: string;
          quantity_on_hand: number;
          quantity_reserved: number;
          low_stock_threshold: number;
          warehouse_location: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          variant_id: string;
          product_id: string;
          quantity_on_hand?: number;
          quantity_reserved?: number;
          low_stock_threshold?: number;
          warehouse_location?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['inventory']['Insert']>;
      };
      carts: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['carts']['Insert']>;
      };
      cart_items: {
        Row: {
          id: string;
          cart_id: string;
          variant_id: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          cart_id: string;
          variant_id: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['cart_items']['Insert']>;
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          address_type: string;
          is_default: boolean;
          full_name: string;
          phone: string;
          address_line1: string;
          address_line2: string | null;
          city: string;
          state: string | null;
          postal_code: string;
          country: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          address_type?: string;
          is_default?: boolean;
          full_name: string;
          phone: string;
          address_line1: string;
          address_line2?: string | null;
          city: string;
          state?: string | null;
          postal_code: string;
          country?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['addresses']['Insert']>;
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          user_id: string | null;
          guest_email: string | null;
          status: OrderStatusType;
          currency: string;
          subtotal: number;
          shipping_fee: number;
          discount_amount: number;
          tax_amount: number;
          total_amount: number;
          coupon_code: string | null;
          shipping_address: Json;
          billing_address: Json | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          user_id?: string | null;
          guest_email?: string | null;
          status?: OrderStatusType;
          currency?: string;
          subtotal: number;
          shipping_fee?: number;
          discount_amount?: number;
          tax_amount?: number;
          total_amount: number;
          coupon_code?: string | null;
          shipping_address: Json;
          billing_address?: Json | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          variant_id: string | null;
          product_name: string;
          variant_sku: string | null;
          size: string;
          color_name: string;
          unit_price: number;
          quantity: number;
          total_price: number;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id?: string | null;
          variant_id?: string | null;
          product_name: string;
          variant_sku?: string | null;
          size: string;
          color_name: string;
          unit_price: number;
          quantity?: number;
          total_price: number;
          image_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['order_items']['Insert']>;
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          gateway: PaymentGatewayType;
          transaction_reference: string | null;
          amount: number;
          currency: string;
          status: PaymentStatusType;
          gateway_response: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          gateway?: PaymentGatewayType;
          transaction_reference?: string | null;
          amount: number;
          currency?: string;
          status?: PaymentStatusType;
          gateway_response?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['payments']['Insert']>;
      };
      shipments: {
        Row: {
          id: string;
          order_id: string;
          carrier: string;
          tracking_number: string | null;
          tracking_url: string | null;
          status: ShipmentStatusType;
          shipped_at: string | null;
          delivered_at: string | null;
          estimated_delivery: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          carrier?: string;
          tracking_number?: string | null;
          tracking_url?: string | null;
          status?: ShipmentStatusType;
          shipped_at?: string | null;
          delivered_at?: string | null;
          estimated_delivery?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['shipments']['Insert']>;
      };
      coupons: {
        Row: {
          id: string;
          code: string;
          description: string | null;
          discount_percentage: number | null;
          discount_amount: number | null;
          min_order_amount: number;
          max_discount_amount: number | null;
          max_uses: number | null;
          times_used: number;
          is_active: boolean;
          expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          description?: string | null;
          discount_percentage?: number | null;
          discount_amount?: number | null;
          min_order_amount?: number;
          max_discount_amount?: number | null;
          max_uses?: number | null;
          times_used?: number;
          is_active?: boolean;
          expires_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['coupons']['Insert']>;
      };
      reviews: {
        Row: {
          id: string;
          product_id: string;
          user_id: string | null;
          author_name: string;
          rating: number;
          title: string | null;
          body: string;
          verified_purchase: boolean;
          helpful_count: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          user_id?: string | null;
          author_name: string;
          rating: number;
          title?: string | null;
          body: string;
          verified_purchase?: boolean;
          helpful_count?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['reviews']['Insert']>;
      };
      store_settings: {
        Row: {
          key: string;
          value: Json;
          description: string | null;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          description?: string | null;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['store_settings']['Insert']>;
      };
      heroslide: {
        Row: {
          id: string;
          title: string;
          brand_kicker: string;
          tag: string;
          subtitle: string | null;
          cta_text: string;
          cta_link: string;
          category_slug: string | null;
          image_url: string;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          brand_kicker?: string;
          tag?: string;
          subtitle?: string | null;
          cta_text?: string;
          cta_link?: string;
          category_slug?: string | null;
          image_url: string;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['heroslide']['Insert']>;
      };
    };
  };
}
