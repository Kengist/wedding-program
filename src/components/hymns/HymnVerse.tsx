import { HymnChorus } from "./HymnChorus.tsx";

export function HymnVerseView({
  number,
  lines,
  refrain,
}: {
  number: number;
  lines: string[];
  refrain?: string[];
}) {
  return (
    <article className="mb-7">
      <h3 className="font-serif text-3xl leading-none text-pine">
        <span className="sr-only">Verse </span>
        {number}
      </h3>
      <div className="mt-2 space-y-1">
        {lines.map((line, index) => (
          <p key={`${index}-${line}`}>{line}</p>
        ))}
      </div>
      {refrain ? <HymnChorus lines={refrain} label="Refrain" /> : null}
    </article>
  );
}
