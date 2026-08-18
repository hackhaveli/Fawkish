import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://cmykrxdgozfoaizklonr.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNteWtyeGRnb3pmb2Fpemtsb25yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5MzU1MTgsImV4cCI6MjA5MjUxMTUxOH0.1gamtGVm8AbwifYspal65iyad7NxodsYSdpDHJxofkM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SiteSetting {
  id: string;
  key: string;
  value: string | null;
  updated_at: string;
}

export interface VariantImage {
  id: string;
  variant_id: string;
  url: string;
  alt: string | null;
  sort_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  hex: string;
  sort_order: number;
  variant_images: VariantImage[];
}

export interface Product {
  id: string;
  name: string;
  price: string;
  original_price?: string;
  discount?: string;
  category: string;
  tag: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  product_variants: ProductVariant[];
}

export interface Category {
  id: string;
  name: string;
  count: string;
  image: string;
  alt: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string | null;
  rating: number;
  text: string;
  avatar_url: string | null;
  product_ref: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Order {
  id: string;
  product_name: string | null;
  color_name: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  status: 'new' | 'contacted' | 'confirmed' | 'shipped' | 'completed' | 'cancelled';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// ─── Curated Menswear Catalog with 100% Studio Apparel Photography ───────────

export const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Oversized Tees',
    count: '14 Items',
    image: '/assets/images/black_oversized_tee.png',
    alt: 'Oversized Heavyweight Tees',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'cat-2',
    name: 'Luxury Hoodies',
    count: '9 Items',
    image: '/assets/images/mens_hoodie_studio.jpg',
    alt: 'French Terry Hoodies',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'cat-3',
    name: 'Cuban & Linen Shirts',
    count: '11 Items',
    image: '/assets/images/mens_linen_shirt_studio.jpg',
    alt: 'Resort Linen Shirts',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 'cat-4',
    name: 'Trousers & Cargos',
    count: '8 Items',
    image: '/assets/images/mens_cargos_studio.jpg',
    alt: 'Tailored Cargos',
    sort_order: 4,
    is_active: true,
  },
];

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Heavyweight Boxy Tee (380 GSM)',
    price: '1,499',
    original_price: '1,999',
    discount: '25% OFF',
    category: 'Oversized Tees',
    tag: 'Bestseller',
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-1a',
        product_id: 'prod-1',
        name: 'Obsidian Black',
        hex: '#181614',
        sort_order: 1,
        variant_images: [
          { id: 'img-1a', variant_id: 'var-1a', url: '/assets/images/black_oversized_tee.png', alt: 'Black Heavyweight Boxy Tee', sort_order: 1 },
          { id: 'img-1a2', variant_id: 'var-1a', url: '/assets/images/olive_oversized_tee.png', alt: 'Olive Heavyweight Tee', sort_order: 2 },
        ],
      },
      {
        id: 'var-1b',
        product_id: 'prod-1',
        name: 'Vintage Olive',
        hex: '#5A6250',
        sort_order: 2,
        variant_images: [
          { id: 'img-1b', variant_id: 'var-1b', url: '/assets/images/olive_oversized_tee.png', alt: 'Olive Heavyweight Tee', sort_order: 1 },
        ],
      },
      {
        id: 'var-1c',
        product_id: 'prod-1',
        name: 'Chalk White',
        hex: '#F0EDE6',
        sort_order: 3,
        variant_images: [
          { id: 'img-1c', variant_id: 'var-1c', url: '/assets/images/white_oversized_tee.png', alt: 'White Heavyweight Tee', sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: 'prod-2',
    name: 'Archival French Terry Hoodie',
    price: '2,999',
    original_price: '3,999',
    discount: '25% OFF',
    category: 'Luxury Hoodies',
    tag: 'Limited Drop',
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-2a',
        product_id: 'prod-2',
        name: 'Charcoal Slate',
        hex: '#2B2B2B',
        sort_order: 1,
        variant_images: [
          { id: 'img-2a', variant_id: 'var-2a', url: '/assets/images/mens_hoodie_studio.jpg', alt: 'Charcoal Slate French Terry Hoodie', sort_order: 1 },
          { id: 'img-2a2', variant_id: 'var-2a', url: '/assets/images/lookbook_1.png', alt: 'Charcoal Hoodie Model Fit', sort_order: 2 },
        ],
      },
    ],
  },
  {
    id: 'prod-3',
    name: 'Resort Linen Cuban Collar Shirt',
    price: '2,199',
    original_price: '2,899',
    discount: '24% OFF',
    category: 'Cuban & Linen Shirts',
    tag: 'New Drop',
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-3a',
        product_id: 'prod-3',
        name: 'Ecru Natural',
        hex: '#E7DEC8',
        sort_order: 1,
        variant_images: [
          { id: 'img-3a', variant_id: 'var-3a', url: '/assets/images/mens_linen_shirt_studio.jpg', alt: 'Ecru Linen Cuban Shirt', sort_order: 1 },
          { id: 'img-3a2', variant_id: 'var-3a', url: '/assets/images/lookbook_2.png', alt: 'Ecru Shirt Model Fit', sort_order: 2 },
        ],
      },
    ],
  },
  {
    id: 'prod-4',
    name: 'Tailored Pleated Utility Cargos',
    price: '2,699',
    original_price: '3,499',
    discount: '23% OFF',
    category: 'Trousers & Cargos',
    tag: 'Essential',
    sort_order: 4,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-4a',
        product_id: 'prod-4',
        name: 'Deep Espresso',
        hex: '#302621',
        sort_order: 1,
        variant_images: [
          { id: 'img-4a', variant_id: 'var-4a', url: '/assets/images/mens_cargos_studio.jpg', alt: 'Espresso Cargo Trousers', sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: 'prod-5',
    name: '380 GSM Vintage Olive Drop Tee',
    price: '1,499',
    original_price: '1,999',
    discount: '25% OFF',
    category: 'Oversized Tees',
    tag: 'Drop 02',
    sort_order: 5,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-5a',
        product_id: 'prod-5',
        name: 'Vintage Olive',
        hex: '#5A6250',
        sort_order: 1,
        variant_images: [
          { id: 'img-5a', variant_id: 'var-5a', url: '/assets/images/olive_oversized_tee.png', alt: 'Vintage Olive Heavyweight Tee', sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: 'prod-6',
    name: '380 GSM Chalk White Boxy Tee',
    price: '1,499',
    original_price: '1,999',
    discount: '25% OFF',
    category: 'Oversized Tees',
    tag: 'Essential',
    sort_order: 6,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-6a',
        product_id: 'prod-6',
        name: 'Chalk White',
        hex: '#F0EDE6',
        sort_order: 1,
        variant_images: [
          { id: 'img-6a', variant_id: 'var-6a', url: '/assets/images/white_oversized_tee.png', alt: 'Chalk White Heavyweight Tee', sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: 'prod-7',
    name: 'Minimalist Heavyweight Street Set',
    price: '3,999',
    original_price: '5,299',
    discount: '25% OFF',
    category: 'Luxury Hoodies',
    tag: 'Full Set',
    sort_order: 7,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-7a',
        product_id: 'prod-7',
        name: 'Charcoal Fit',
        hex: '#2B2B2B',
        sort_order: 1,
        variant_images: [
          { id: 'img-7a', variant_id: 'var-7a', url: '/assets/images/lookbook_1.png', alt: 'Heavyweight Street Set', sort_order: 1 },
        ],
      },
    ],
  },
  {
    id: 'prod-8',
    name: 'Riviera Linen & Pleated Trouser Look',
    price: '4,499',
    original_price: '5,999',
    discount: '25% OFF',
    category: 'Cuban & Linen Shirts',
    tag: 'Curated Look',
    sort_order: 8,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product_variants: [
      {
        id: 'var-8a',
        product_id: 'prod-8',
        name: 'Ecru & Sand',
        hex: '#E7DEC8',
        sort_order: 1,
        variant_images: [
          { id: 'img-8a', variant_id: 'var-8a', url: '/assets/images/lookbook_2.png', alt: 'Linen Lookbook Outfit', sort_order: 1 },
        ],
      },
    ],
  },
];
