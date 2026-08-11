/**
 * Central API base URL.
 * Set NEXT_PUBLIC_API_BASE_URL in .env.local for local development.
 * Falls back to the production Render backend.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://luxoro-store-backend.onrender.com";
