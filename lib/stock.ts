export type Size = {
  sku: string;
  style_code: string;
  product_name: string;
  colorway: string;
  price: number;
  size_label: string;
  size_us_men: number;
  size_us_women: number;
  size_eu: string;
  display_order: number;
  in_stock: boolean;
  stock_quantity: number;
  stock_status: 'in_stock' | 'low_stock' | 'sold_out';
  launch_date: string;
};

/** The short line under a size. Empty for normal stock. */
export function stockNote(size: Size) {
  if (!size.in_stock) return 'Sold out';
  return size.stock_status === 'low_stock' ? `${size.stock_quantity} left` : '';
}
