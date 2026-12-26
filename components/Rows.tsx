type Row = { label: string; value: string | number | null };

export default function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="mt-2">
      {rows.map(({ label, value }) => (
        <div key={label} className="grid grid-cols-[9rem_1fr] gap-3 border-b border-hair py-3">
          <dt className="text-soft">{label}</dt>
          <dd className={value === null ? 'text-soft italic' : 'font-semibold'}>{value ?? 'To be confirmed'}</dd>
        </div>
      ))}
    </dl>
  );
}
