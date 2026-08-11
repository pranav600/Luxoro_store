import { API_BASE_URL } from "./config";

export interface Product {
  _id: string;
  title: string;
  price: string;
  oldPrice?: string;
  image: string;
  category: string;
  gender?: string;
  summerType?: string;
  summerStyle?: string;
  winterType?: string;
  winterStyle?: string;
  royalType?: string;
  accessoriesType?: string;
}

export interface ProductFilters {
  category: string;
  gender?: string | null;
  summerType?: string | null;
  summerStyle?: string | null;
  winterType?: string | null;
  winterStyle?: string | null;
  royalType?: string | null;
  accessoriesType?: string | null;
}

/**
 * Fetches products for a category with optional filters.
 */
export async function fetchProducts(filters: ProductFilters): Promise<Product[]> {
  const params = new URLSearchParams({ category: filters.category });

  if (filters.gender)          params.append("gender", filters.gender);
  if (filters.summerType)      params.append("summerType", filters.summerType);
  if (filters.summerStyle)     params.append("summerStyle", filters.summerStyle);
  if (filters.winterType)      params.append("winterType", filters.winterType);
  if (filters.winterStyle)     params.append("winterStyle", filters.winterStyle);
  if (filters.royalType)       params.append("royalType", filters.royalType);
  if (filters.accessoriesType) params.append("accessoriesType", filters.accessoriesType);

  const res = await fetch(`${API_BASE_URL}/api/products?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }
  return res.json();
}

/**
 * Fetches a single product by its ID (searches across all categories).
 */
export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
  if (!res.ok) {
    throw new Error("Product not found");
  }
  return res.json();
}

/**
 * Searches products by title across all categories.
 */
export async function searchProducts(query: string): Promise<Product[]> {
  const res = await fetch(
    `${API_BASE_URL}/api/products/search?q=${encodeURIComponent(query)}`
  );
  if (!res.ok) {
    throw new Error("Search failed");
  }
  return res.json();
}
