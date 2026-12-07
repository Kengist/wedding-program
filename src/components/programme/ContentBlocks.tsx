import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import type { ContentBlock } from "../../data/types.ts";
import { mapsSearchUrl } from "../../data/wedding.ts";
import { HymnBody } from "../hymns/HymnReader.tsx";
import { DressCode } from "../wedding/DressCode.tsx";
import { CeremonyDialogue } from "./CeremonyDialogue.tsx";
import { ScriptureReading } from "./ScriptureReading.tsx";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="reading space-y-4">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "kicker":
      return (
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">{block.text}</p>
      );
    case "subheading":
      return <h2 className="font-serif text-2xl text-pine">{block.text}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "rubric":
      return <p className="text-[0.95em] text-muted italic">{block.text}</p>;
    case "dialogue":
      return <CeremonyDialogue speaker={block.speaker} label={block.label} text={block.text} />;
    case "emphasis":
      return (
        <p className="py-2 text-center font-serif text-2xl leading-snug text-pine">{block.text}</p>
      );
    case "people":
      return (
        <ul className="divide-y divide-line rounded-2xl border border-line bg-cream">
          {block.people.map((person) => (
            <li key={person.name} className="px-4 py-3">
              <p className="font-serif text-xl leading-tight text-ink">{person.name}</p>
              <p className="text-sm text-muted">{person.role}</p>
            </li>
          ))}
        </ul>
      );
    case "list":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="rounded-2xl border border-line bg-cream px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol className="space-y-2">
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-3 rounded-2xl border border-line bg-cream px-4 py-3">
              <span className="font-serif text-xl text-pine">{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "scripture":
      return (
        <ScriptureReading
          citation={block.citation}
          note={block.note}
          verses={block.verses}
          gloria={block.gloria}
        />
      );
    case "hymn":
      return <HymnBlock hymnId={block.hymnId} />;
    case "placeholder":
      return (
        <aside className="rounded-2xl border border-dashed border-gold bg-cream px-4 py-4" role="note">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
            {block.title}
          </p>
          <p className="mt-2">{block.text}</p>
        </aside>
      );
    case "note":
      return (
        <p className="rounded-2xl bg-chorus px-4 py-3 text-sm leading-relaxed" role="note">
          {block.text}
        </p>
      );
    case "details":
      return <DetailsSummary />;
    default:
      return null;
  }
}

function HymnBlock({ hymnId }: { hymnId: string }) {
  const hymn = useContent().getHymn(hymnId);
  if (!hymn) {
    return (
      <aside className="rounded-2xl border border-dashed border-gold px-4 py-4" role="note">
        This hymn is not in the programme data.
      </aside>
    );
  }
  return <HymnBody hymn={hymn} linked />;
}

function DetailsSummary() {
  const { wedding } = useContent();
  return (
    <div className="space-y-4">
      <p>
        {wedding.dateLabel}. Church service at {wedding.serviceTime}, {wedding.churchFull} Reception
        at {wedding.receptionVenue} Toast at {wedding.receptionToast}.
      </p>
      <DressCode />
      <Link
        to="/details"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-5 text-sm font-semibold text-ivory"
      >
        Open wedding details
      </Link>
      <a
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-pine px-5 text-sm font-semibold text-pine"
        href={mapsSearchUrl(wedding.churchFull)}
        target="_blank"
        rel="noreferrer"
      >
        Church on Google Maps
      </a>
    </div>
  );
}
