export type OrderStatus =
  | 'Proofing'
  | 'In Oven'
  | 'Glazing'
  | 'Ready for Pickup'
  | 'Delivered'
  | 'Completed';

export type PaymentStatus = 'Paid' | 'Pending' | 'Invoice (Net 14)';

export type CustomerType = 'Counter POS' | 'Online Pre-order' | 'Wholesale Café' | 'Event Catering';

export type PastryCategory =
  | 'all'
  | 'viennoiserie'
  | 'bread'
  | 'tarte'
  | 'entremet'
  | 'beverage';

export interface PastryItem {
  id: string;
  name: string;
  frenchName: string;
  category: 'viennoiserie' | 'bread' | 'tarte' | 'entremet' | 'beverage';
  price: number;
  cost: number;
  batchSize: number;
  stockRemaining: number;
  batchesPlanned: number;
  ovenTemp: number; // in Celsius
  bakeMinutes: number;
  imageUrl: string;
  isSeasonal?: boolean;
  flavorNotes: string;
  allergens: string[];
  hydration?: string; // for breads
}

export interface OrderItem {
  pastryId: string;
  pastryName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone?: string;
  customerType: CustomerType;
  items: OrderItem[];
  totalAmount: number;
  taxAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  pickupTime: string;
  notes?: string;
  channel: 'In-Store' | 'Web Pre-order' | 'B2B Wholesale';
}

export interface BakingBatch {
  id: string;
  batchCode: string;
  pastryId: string;
  pastryName: string;
  category: string;
  trayCount: number;
  totalPieces: number;
  status: 'Proofing' | 'In Oven' | 'Glazing' | 'Ready for Pickup' | 'Completed';
  ovenDeck: string; // e.g. "Deck A (Top)", "Deck B", "Deck C", "Proofing Box 1"
  temperature: number; // C
  startTime: string;
  targetReadyTime: string;
  progressPercent: number;
}

export interface IngredientStock {
  id: string;
  name: string;
  category: 'Flour' | 'Dairy / Butter' | 'Chocolate' | 'Sugar & Fruit' | 'Yeast & Levain';
  origin: string;
  currentStock: number;
  unit: string;
  minThreshold: number;
  costPerUnit: number;
  status: 'optimal' | 'low' | 'critical';
}

export interface HourlySalesData {
  time: string;
  revenue: number;
  cost: number;
  orders: number;
  bakingOutput: number;
}

export interface CategoryPerformance {
  category: string;
  name: string;
  revenue: number;
  unitsSold: number;
  marginPercent: number;
  color: string;
}
