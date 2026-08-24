export type ShippingMethod = "standard" | "expedited" | "overnight";
export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "payment_failed"
  | "cancelled";

export interface CartInput {
  productId: string;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface CheckoutContact {
  email: string;
  fullName: string;
  phone: string;
}

export interface ShippingAddress {
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface QuoteLine {
  productId: string;
  variantId: string;
  title: string;
  variantTitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface CheckoutQuote {
  lines: QuoteLine[];
  shippingMethod: ShippingMethod;
  subtotal: number;
  shipping: number;
  tax: null;
  totalBeforeTax: number;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
}

export interface AuthSession {
  user: AuthUser;
  createdAt: string;
  expiresAt: string;
}

export interface SignUpInput {
  fullName: string;
  email: string;
  password: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface Order {
  id: string;
  accessToken: string;
  userId: string | null;
  status: OrderStatus;
  contact: CheckoutContact;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethod;
  lines: QuoteLine[];
  subtotal: number;
  shipping: number;
  tax: number | null;
  totalBeforeTax: number;
  paymentReference: string | null;
  createdAt: string;
}

export interface CreateOrderInput {
  userId: string | null;
  contact: CheckoutContact;
  shippingAddress: ShippingAddress;
  quote: CheckoutQuote;
}

export interface PaymentCapabilities {
  configured: boolean;
  methods: string[];
}

export interface PaymentStartResult {
  orderStatus: OrderStatus;
  paymentReference: string | null;
}

export interface AuthAdapter {
  signUp(input: SignUpInput): Promise<AuthSession>;
  signIn(input: SignInInput): Promise<AuthSession>;
  signOut(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
}

export interface OrderRepository {
  create(input: CreateOrderInput): Promise<Order>;
  getById(id: string, accessToken: string): Promise<Order | null>;
  listByUser(userId: string): Promise<Order[]>;
}

export interface PaymentAdapter {
  getCapabilities(): Promise<PaymentCapabilities>;
  start(order: Order): Promise<PaymentStartResult>;
  getStatus(reference: string): Promise<OrderStatus>;
}
