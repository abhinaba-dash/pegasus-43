'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { stockNote, type Size } from '@/lib/stock';
import Rows from './Rows';
import SizeGrid from './SizeGrid';

const SAVED = 'pegasus43';
const button = 'min-h-13 touch-manipulation rounded-full px-7 text-[1.0625rem] leading-tight font-bold';

type Props = { initialSizes: Size[]; price: string; name: string; children: ReactNode };

export default function OrderFlow({ initialSizes, price, name, children }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const doneTitle = useRef<HTMLHeadingElement>(null);
  const [sizes, setSizes] = useState(initialSizes);
  const [sku, setSku] = useState<string | null>(null);
  const [message, setMessage] = useState<[string, string] | null>(null);
  const [placing, setPlacing] = useState(false);
  const [problem, setProblem] = useState('');
  const [done, setDone] = useState(false);

  const chosen = sizes.find(size => size.sku === sku);

  const radio = (field: string, value: string | null) =>
    Array.from(form.current!.querySelectorAll<HTMLInputElement>(`input[name=${field}]`)).find(i => i.value === value);
  const checked = (field: string) =>
    form.current!.querySelector<HTMLInputElement>(`input[name=${field}]:checked`)?.value ?? null;

  const save = useCallback(() => {
    try {
      localStorage.setItem(SAVED, JSON.stringify({ unit: checked('unit'), sku: checked('size') }));
    } catch {}
  }, []);

  /** Gets fresh stock. Returns true if the chosen size has just sold out. */
  const refresh = useCallback(async () => {
    const response = await fetch('/api/stock', { cache: 'no-store', signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error('Stock is unavailable');
    const latest: Size[] = await response.json();
    const picked = latest.find(size => size.sku === checked('size'));
    setSizes(latest);
    if (!picked || picked.in_stock) return false;
    radio('size', picked.sku)!.checked = false;
    setSku(null);
    setMessage([`${picked.size_label} just sold out`, 'Choose another size']);
    save();
    return true;
  }, [save]);

  useEffect(() => {
    // Order was tapped before this script loaded: the browser put the choice in the address.
    const early = new URLSearchParams(location.search);
    let saved: { unit?: string; sku?: string } = {};
    try {
      saved = JSON.parse(localStorage.getItem(SAVED) ?? '{}') ?? {};
    } catch {}
    // A size tapped while the page was loading wins over a remembered one.
    if (!checked('size')) {
      const unit = radio('unit', early.get('unit') ?? saved.unit ?? null);
      if (unit && checked('unit') === 'm') unit.checked = true;
      const size = radio('size', early.get('size') ?? saved.sku ?? null);
      if (size && !size.disabled) size.checked = true;
    }
    setSku(checked('size'));
    save();
    if (early.has('unit')) {
      history.replaceState(null, '', location.pathname);
      if (early.has('size') && checked('size')) dialog.current!.showModal();
      else setMessage(['Choose a size first', 'Then tap Order']);
    }
    refresh().catch(() => {});
  }, [refresh, save]);

  useEffect(() => {
    if (done) doneTitle.current?.focus();
  }, [done]);

  function change() {
    setSku(checked('size'));
    if (checked('size')) setMessage(null);
    save();
  }

  function review(event: FormEvent) {
    event.preventDefault();
    if (!chosen) {
      setMessage(['Choose a size first', 'Then tap Order']);
      form.current!.querySelector('#sizes')!.scrollIntoView();
      form.current!.querySelector<HTMLInputElement>('input[name=size]:enabled')?.focus({ preventScroll: true });
      return;
    }
    setProblem('');
    setDone(false);
    dialog.current!.showModal();
  }

  async function place() {
    if (placing) return;
    setPlacing(true);
    setProblem('');
    try {
      const soldOut = await refresh();
      if (!soldOut) setDone(true);
      else {
        dialog.current!.close();
        form.current!.querySelector('#sizes')!.scrollIntoView();
      }
    } catch {
      setProblem('No connection. Your size is saved, so try again.');
    } finally {
      setPlacing(false);
    }
  }

  const close = () => dialog.current!.close();
  const [title, detail] =
    message ??
    (chosen
      ? [chosen.size_label, chosen.stock_status === 'low_stock' ? `Only ${stockNote(chosen)}` : `${chosen.stock_quantity} in stock`]
      : ['Choose your size', price]);

  return (
    <>
      <form ref={form} id="order" onChange={change} onSubmit={review} className="group/order mt-5">
        <SizeGrid sizes={sizes} />
      </form>

      {children}

      <div
        role="region"
        aria-label="Your order"
        className="fixed inset-x-0 bottom-0 z-20 flex min-h-20 items-center justify-between gap-4 bg-ink px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-white min-[900px]:px-[max(40px,calc(50vw-580px))]"
      >
        <p role="status" className="min-w-0 leading-[1.35]">
          <strong className="block text-[1.0625rem] leading-[1.35]">{title}</strong>
          <span className="text-[0.9375rem] leading-[1.35] text-[#d3d5cf]">{detail}</span>
        </p>
        <button type="submit" form="order" className={`${button} flex-none bg-volt text-ink focus-visible:outline-white`}>
          Order
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={done ? 'done-title' : 'check-title'}
        className="mx-auto mt-auto mb-0 max-h-[92%] w-full max-w-[480px] overflow-auto rounded-t-2xl bg-white px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-ink backdrop:bg-black/60 min-[900px]:my-auto min-[900px]:rounded-2xl"
      >
        {done ? (
          <>
            <h2 id="done-title" ref={doneTitle} tabIndex={-1} className="font-display text-[1.75rem] leading-[1.15] font-black">
              Demo order complete
            </h2>
            <p className="mt-2">
              {name}, size {chosen?.size_label}, {price}.
            </p>
            <p className="mt-2">This is a prototype. No order was sent and nothing was charged.</p>
            <button type="button" onClick={close} className={`${button} mt-3 w-full bg-volt`}>
              Close
            </button>
          </>
        ) : (
          <>
            <h2 id="check-title" className="font-display text-[1.75rem] leading-[1.15] font-black">
              Is this your size?
            </h2>
            {chosen && (
              <Rows
                rows={[
                  { label: 'Men’s US', value: chosen.size_us_men },
                  { label: 'Women’s US', value: chosen.size_us_women },
                  { label: 'EU', value: chosen.size_eu },
                  { label: 'Price', value: price },
                ]}
              />
            )}
            <p role="alert" className="mt-3 min-h-6 font-semibold text-low">
              {problem}
            </p>
            <button type="button" onClick={place} aria-disabled={placing} className={`${button} mt-3 w-full bg-volt`}>
              {placing ? 'Checking stock…' : 'Place order'}
            </button>
            <button type="button" onClick={close} className={`${button} mt-3 w-full border border-line`}>
              Change size
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
