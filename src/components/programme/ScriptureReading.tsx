import type { ScriptureVerse } from "../../data/types.ts";

export function ScriptureReading({
  citation,
  note,
  verses,
  gloria,
}: {
  citation: string;
  note?: string;
  verses: ScriptureVerse[];
  gloria?: string;
}) {
  return (
    <article>
      <header className="mb-4">
        <h2 className="font-serif text-3xl text-pine">{citation}</h2>
        {note ? <p className="mt-1 text-sm font-medium tracking-wide text-gold-deep uppercase">{note}</p> : null}
      </header>
      <ol className="space-y-4">
        {verses.map((verse) => (
          <li key={verse.n} className="grid grid-cols-[2.5rem_1fr] gap-2">
            <span className="font-serif text-xl text-peach-deep">{verse.n}</span>
            <span>{verse.text}</span>
          </li>
        ))}
      </ol>
      {gloria ? (
        <p className="mt-6 border-t border-line pt-4 font-serif text-xl leading-relaxed text-pine italic">
          {gloria}
        </p>
      ) : null}
    </article>
  );
}
