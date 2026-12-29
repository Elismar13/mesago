export type OrderStatus =
  | "received"
  | "preparing"
  | "completed"
  | "cancelled";

export type FulfillmentMode = "Entrega" | "Retirada";

export interface StoreProfile {
  id: string;
  name: string;
  slug: string;
  subdomain: string;
  description: string;
  whatsapp: string;
  openingHours: string;
  address: string;
  isPublished: boolean;
  deliveryFeeCents: number;
  minOrderCents: number;
  themePreset: "terracota-oliva" | "brasa-grafite" | "verde-bistro";
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceCents: number;
  isAvailable: boolean;
  isFeatured?: boolean;
  prepTimeMinutes?: number;
}

export interface Order {
  id: string;
  code: string;
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentMode;
  totalCents: number;
  status: OrderStatus;
  createdAtLabel: string;
  itemsSummary: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
