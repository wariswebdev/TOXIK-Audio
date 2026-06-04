/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'over-ear' | 'earbuds' | 'apparel' | 'accessories';
  description: string;
  longDescription: string;
  images: {
    'lime': string[];
    'stealth': string[];
  };
  features: string[];
  specs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: 'lime' | 'stealth';
}

export type ViewState = 'home' | 'pdp' | 'about' | 'support' | 'shop';

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'firmware' | 'warranty';
}

export interface SocialPost {
  id: string;
  username: string;
  imageUrl: string;
  caption: string;
  likes: number;
}
