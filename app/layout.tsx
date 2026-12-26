import type { Metadata, Viewport } from 'next';
import { price, product } from '@/lib/product';
import './globals.css';

export const metadata: Metadata = {
  title: product.product_name,
  description: `${product.product_name}, ${price}. See every size in stock and order yours.`,
};

export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#d5ff2e' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-ink">{children}</body>
    </html>
  );
}
