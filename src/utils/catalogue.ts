import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

// Rows as the Data API returns them: bigint ids arrive as numbers and numeric(10,2) may arrive as a string.
type DatabaseId = number | string;

export type CategoryRow = { id: DatabaseId; name: string; image: string };

export type ProductRow = {
  id: DatabaseId;
  name: string;
  image: string;
  category_id: DatabaseId;
  quantity: string;
  price: number | string;
};

export function toCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
}

export function toProduct(row: ProductRow): Product {
  return {
    id: String(row.id),
    name: row.name,
    image: row.image,
    category_id: String(row.category_id),
    quantity: row.quantity,
    price: Number(row.price),
  };
}

/** Category ids are positive bigints. Anything else cannot match a row, so it is not sent to the database. */
export function isCategoryId(value: string): boolean {
  return /^[1-9]\d{0,17}$/.test(value);
}

/** ₹49 for whole rupees, ₹12.50 when there are paise. */
export function formatPrice(price: number): string {
  return `₹${Number.isInteger(price) ? price : price.toFixed(2)}`;
}
