import { API_BASE_URL } from "./config";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
}

/** Shape that the backend cart stores */
interface BackendCartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
}

function toBackendItem(item: CartItem): BackendCartItem {
  return {
    productId: item.id,
    name: item.name,
    price: item.price,
    image: item.image,
    size: item.size,
    quantity: item.quantity,
  };
}

function toCartItem(item: BackendCartItem): CartItem {
  return {
    id: item.productId,
    name: item.name,
    price: item.price,
    image: item.image,
    size: item.size,
    quantity: item.quantity,
  };
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/**
 * Fetch the authenticated user's cart from the backend.
 */
export async function fetchCart(token: string): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE_URL}/api/cart`, {
    headers: authHeaders(token),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch cart: ${res.status} - ${errorText}`);
  }

  const data = await res.json();

  if (!data || !Array.isArray(data.items)) {
    return [];
  }

  return data.items.map(toCartItem);
}

/**
 * Replace the entire cart on the backend.
 */
export async function saveCart(token: string, items: CartItem[]): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/cart`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ items: items.map(toBackendItem) }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to save cart: ${res.status} - ${errorText}`);
  }
}

/**
 * Clear the authenticated user's cart on the backend.
 */
export async function clearCart(token: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/cart`, {
    method: "DELETE",
    headers: authHeaders(token),
  });

  if (!res.ok) {
    throw new Error("Failed to clear cart");
  }
}
