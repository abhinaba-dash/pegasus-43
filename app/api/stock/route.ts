import { readStock } from '@/lib/product';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(readStock(), { headers: { 'Cache-Control': 'no-store' } });
}
