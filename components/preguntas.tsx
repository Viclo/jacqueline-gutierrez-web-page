export function Preguntas({ lista }: { lista: { p: string; r: string }[] }) {
  return (
    <div className="divide-y divide-nude border-y border-nude">
      {lista.map(({ p, r }, i) => (
        <details key={p} open={i === 0} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
            {p}
            <span aria-hidden="true" className="text-[28px] font-normal leading-none text-borgona transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-[38em] pb-6">{r}</p>
        </details>
      ))}
    </div>
  );
}
