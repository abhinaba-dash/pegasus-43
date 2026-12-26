import { stockNote, type Size } from '@/lib/stock';

const UNITS = [
  { value: 'm', label: 'Men’s US' },
  { value: 'w', label: 'Women’s US' },
  { value: 'eu', label: 'EU' },
];
const cover = 'absolute inset-0 size-full cursor-pointer opacity-0';

/**
 * Plain radio buttons styled by CSS, so tapping works before any JavaScript has loaded.
 * Stock updates change the words and state inside a cell, never its size or position.
 */
export default function SizeGrid({ sizes }: { sizes: Size[] }) {
  return (
    <>
      <fieldset className="min-w-0">
        <legend className="sr-only">Show sizes in</legend>
        <div className="mb-3 grid grid-cols-3 overflow-hidden rounded-lg border border-line">
          {UNITS.map((unit, i) => (
            <label key={unit.value} className={`relative block ${i ? 'border-l border-line' : ''}`}>
              <input type="radio" name="unit" value={unit.value} defaultChecked={i === 0} className={`peer ${cover}`} />
              <span className="grid min-h-11 place-items-center text-[0.9375rem] font-semibold peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-3 peer-focus-visible:outline-focus forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:text-[HighlightText] forced-colors:peer-checked:forced-color-adjust-none">
                {unit.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset id="sizes" tabIndex={-1} className="min-w-0">
        <legend className="sr-only">Choose your size</legend>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(3.75rem,1fr))] gap-2">
          {sizes.map(size => {
            const note = stockNote(size);
            return (
              <label key={size.sku} className="relative block touch-manipulation">
                <input
                  type="radio"
                  name="size"
                  value={size.sku}
                  disabled={!size.in_stock}
                  aria-label={`Men's ${size.size_us_men}, women's ${size.size_us_women}, EU ${size.size_eu}${note && `, ${note}`}`}
                  className={`peer ${cover} disabled:cursor-not-allowed`}
                />
                <span className="flex h-14 flex-col items-center justify-center rounded-lg border border-line text-lg leading-[1.35rem] font-bold tabular-nums peer-checked:border-ink peer-checked:bg-ink peer-checked:text-volt peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-focus peer-disabled:border-transparent peer-disabled:bg-off peer-disabled:font-medium peer-disabled:text-soft forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:text-[HighlightText] forced-colors:peer-checked:forced-color-adjust-none peer-checked:[&_small]:text-white peer-disabled:[&_b]:line-through peer-disabled:[&_small]:font-medium peer-disabled:[&_small]:text-soft">
                  <b className="font-[weight:inherit] group-has-[input[value=eu]:checked]/order:hidden group-has-[input[value=w]:checked]/order:hidden">{size.size_us_men}</b>
                  <b className="hidden font-[weight:inherit] group-has-[input[value=w]:checked]/order:block">{size.size_us_women}</b>
                  <b className="hidden font-[weight:inherit] group-has-[input[value=eu]:checked]/order:block">{size.size_eu}</b>
                  {note && <small className="text-xs leading-4 font-semibold whitespace-nowrap text-low">{note}</small>}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
