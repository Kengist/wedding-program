export function HymnChorus({
  lines,
  label = "Chorus",
}: {
  lines: string[];
  label?: string;
}) {
  return (
    <div className="my-4 rounded-2xl border-l-4 border-gold bg-chorus px-4 py-3">
      <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">{label}</p>
      {lines.map((line, index) => (
        <p key={`${index}-${line}`} className="mt-1">
          {line}
        </p>
      ))}
    </div>
  );
}
