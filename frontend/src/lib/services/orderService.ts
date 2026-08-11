import { API_BASE_URL } from "./config";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  type?: "home" | "work" | "other";
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  status: "pending" | "confirmed" | "cancelled";
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  discount?: { amount: number; promoCode?: string };
  shippingCost?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderPayload {
  items: OrderItem[];
  total: number;
  subtotal: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  discount?: { amount: number; promoCode?: string };
  shippingCost?: number;
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/**
 * Fetch all orders for the currently authenticated user.
 */
export async function fetchUserOrders(token: string): Promise<Order[]> {
  const res = await fetch(`${API_BASE_URL}/api/orders`, {
    headers: authHeaders(token),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch orders: ${res.status}`);
  }

  return res.json();
}

/**
 * Create a new order for the authenticated user.
 */
export async function createOrder(token: string, payload: CreateOrderPayload): Promise<Order> {
  const res = await fetch(`${API_BASE_URL}/api/orders`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `Failed to create order: ${res.status}`);
  }

  const data = await res.json();
  return data.order;
}

/**
 * Fetch a single order by ID.
 */
export async function fetchOrderById(token: string, orderId: string): Promise<Order> {
  const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
    headers: authHeaders(token),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch order: ${res.status}`);
  }

  const data = await res.json();
  return data.order;
}
