import content from '@/content.json';
import { product, readStock } from '@/lib/product';
import Rows from './Rows';

export default function Specs() {
  const sizes = readStock();
  const last = sizes[sizes.length - 1];
  const launched = new Date(product.launch_date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  return (
    <section aria-labelledby="specs" className="mt-11">
      <h2 id="specs" className="font-display text-[1.75rem] leading-[1.15] font-black">Specs</h2>
      <Rows
        rows={[
          { label: 'Color', value: product.colorway.replace(/[/-]/g, ' / ') },
          { label: 'Style', value: product.style_code },
          { label: 'Launched', value: launched },
          { label: 'Size range', value: `M ${product.size_us_men} to ${last.size_us_men}, W ${product.size_us_women} to ${last.size_us_women}` },
          ...content.specs,
        ]}
      />
    </section>
  );
}
