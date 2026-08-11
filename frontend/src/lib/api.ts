/**
 * @deprecated Use lib/services/orderService.ts instead.
 * This file is kept for backwards compatibility and re-exports from the service layer.
 */
export type { Order as OrderType } from "./services/orderService";
export { fetchUserOrders as getOrders } from "./services/orderService";
