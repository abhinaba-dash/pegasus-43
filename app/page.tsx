import OrderFlow from '@/components/OrderFlow';
import Photo from '@/components/Photo';
import Reviews from '@/components/Reviews';
import Specs from '@/components/Specs';
import { price, product, readStock } from '@/lib/product';

export default function Page() {
  return (
    <>
      <a href="#sizes" className="absolute -top-20 left-2 z-30 bg-ink px-4 py-3 text-white focus:top-2">
        Skip to sizes
      </a>
      <main className="min-[900px]:mx-auto min-[900px]:grid min-[900px]:max-w-[1240px] min-[900px]:grid-cols-[1.2fr_1fr]">
        <Photo />
        <div className="px-5 min-[900px]:px-10 min-[900px]:py-5">
          <h1 className="mt-5 font-display text-[clamp(2.75rem,15vw,4rem)] leading-none font-black tracking-[-0.01em]">
            {product.product_name.replace(/^Nike /, '')}
          </h1>
          <p className="mt-1 text-[1.375rem] leading-[1.4] font-semibold">{price}</p>
          <OrderFlow initialSizes={readStock()} price={price} name={product.product_name}>
            <Specs />
            <Reviews />
          </OrderFlow>
        </div>
      </main>
    </>
  );
}
