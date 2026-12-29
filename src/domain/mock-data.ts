import type { Category, Order, Product, StoreProfile } from "./types";

export const DEMO_STORE: StoreProfile = {
  id: "store-forneria-bela-vista",
  name: "Forneria Bela Vista",
  slug: "forneria-bela-vista",
  subdomain: "forneria.mesago.app",
  description:
    "Massas de fermentação natural, pizzas artesanais no forno a lenha e focaccias quentinhas.",
  whatsapp: "(11) 99482-3100",
  openingHours: "Terça a Domingo · 18h às 23h",
  address: "Rua Pamplona, 812 — Bela Vista, São Paulo",
  isPublished: true,
  deliveryFeeCents: 800,
  minOrderCents: 3000,
  themePreset: "terracota-oliva",
};

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "cat-pizzas",
    name: "Pizzas",
    slug: "pizzas",
    description: "Fermentação natural 48h assadas na pedra",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat-focaccias",
    name: "Focaccias",
    slug: "focaccias",
    description: "Azeite extravirgem e ervas frescas",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "cat-sobremesas",
    name: "Sobremesas",
    slug: "sobremesas",
    description: "Doces italianos preparados diariamente",
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "cat-bebidas",
    name: "Bebidas",
    slug: "bebidas",
    description: "Refrescos artesanais e italian sodas",
    sortOrder: 4,
    isActive: true,
  },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-margherita",
    categoryId: "cat-pizzas",
    name: "Margherita Napolitana",
    description:
      "Molho de tomate San Marzano, fior di latte, manjericão fresco e azeite extravirgem.",
    priceCents: 5490,
    isAvailable: true,
    isFeatured: true,
    prepTimeMinutes: 25,
  },
  {
    id: "prod-calabresa",
    categoryId: "cat-pizzas",
    name: "Calabresa Artesanal",
    description:
      "Linguiça calabresa curada fatiada fina, cebola roxa, azeitonas pretas e orégano.",
    priceCents: 5890,
    isAvailable: true,
    prepTimeMinutes: 25,
  },
  {
    id: "prod-focaccia",
    categoryId: "cat-focaccias",
    name: "Focaccia de Alecrim",
    description:
      "Massa alta e aerada com alecrim fresco, flor de sal e azeite extravirgem.",
    priceCents: 2850,
    isAvailable: true,
    isFeatured: true,
    prepTimeMinutes: 15,
  },
  {
    id: "prod-tiramisu",
    categoryId: "cat-sobremesas",
    name: "Tiramisù Clássico",
    description:
      "Creme de mascarpone, biscoito champagne embebido em espresso e cacau 100%.",
    priceCents: 2600,
    isAvailable: false,
    prepTimeMinutes: 10,
  },
  {
    id: "prod-limonada",
    categoryId: "cat-bebidas",
    name: "Limonada Siciliana",
    description:
      "Suco fresco de limão siciliano com toque de hortelã e água com gás (400ml).",
    priceCents: 1490,
    isAvailable: true,
    prepTimeMinutes: 5,
  },
];

export const DEMO_ORDERS: Order[] = [
  {
    id: "ord-1048",
    code: "#MG-1048",
    customerName: "Mariana Costa",
    customerPhone: "(11) 98211-4410",
    fulfillment: "Entrega",
    totalCents: 8450,
    status: "preparing",
    createdAtLabel: "19:42",
    itemsSummary: "1x Margherita Napolitana, 1x Focaccia de Alecrim",
  },
  {
    id: "ord-1047",
    code: "#MG-1047",
    customerName: "Lucas Ferreira",
    customerPhone: "(11) 97654-3321",
    fulfillment: "Retirada",
    totalCents: 5890,
    status: "received",
    createdAtLabel: "19:38",
    itemsSummary: "1x Calabresa Artesanal",
  },
  {
    id: "ord-1046",
    code: "#MG-1046",
    customerName: "Camila Ribeiro",
    customerPhone: "(11) 99123-8876",
    fulfillment: "Entrega",
    totalCents: 11380,
    status: "completed",
    createdAtLabel: "19:15",
    itemsSummary: "2x Margherita Napolitana",
  },
  {
    id: "ord-1045",
    code: "#MG-1045",
    customerName: "Rafael Almeida",
    customerPhone: "(11) 98801-1209",
    fulfillment: "Entrega",
    totalCents: 4340,
    status: "cancelled",
    createdAtLabel: "18:54",
    itemsSummary: "1x Focaccia de Alecrim, 1x Limonada Siciliana",
  },
];
