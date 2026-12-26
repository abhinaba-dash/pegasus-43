import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Size } from './stock';

const STOCK_FILE = 'nike_pegasus_size_stock_b2ebb9fac7f74d6a8bb3432d7642176f.json';

/** Reads the stock file from disk each time, so edits show up without a rebuild. */
export function readStock(): Size[] {
  const sizes: Size[] = JSON.parse(readFileSync(join(process.cwd(), STOCK_FILE), 'utf8'));
  return sizes.sort((a, b) => a.display_order - b.display_order);
}

export const product = readStock()[0];
export const price = `$${Number.isInteger(product.price) ? product.price : product.price.toFixed(2)}`;
