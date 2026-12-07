import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import type { Hymn } from "../../data/types.ts";
import { useWakeLock } from "../../hooks/useWakeLock.ts";
import { SectionNavigation } from "../navigation/SectionNavigation.tsx";
import { FontSizeControl } from "./FontSizeControl.tsx";
import { HymnChorus } from "./HymnChorus.tsx";
import { HymnVerseView } from "./HymnVerse.tsx";

export function HymnBody({
  hymn,
  linked = false,
}: {
  hymn: Hymn;
  linked?: boolean;
}) {
  return (
    <div className={linked ? "reading" : "hymn-reading"}>
      {hymn.subtitle ? (
        <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-gold-deep uppercase">
          {hymn.subtitle}
        </p>
      ) : null}
      {hymn.verses.map((verse) => (
        <div key={verse.number}>
          <HymnVerseView number={verse.number} lines={verse.lines} refrain={verse.refrain} />
          {hymn.chorus ? <HymnChorus lines={hymn.chorus} /> : null}
        </div>
      ))}
      {linked ? (
        <Link
          to={`/hymns/${hymn.id}`}
          className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-5 text-sm font-semibold text-ivory"
        >
          Open hymn reader
        </Link>
      ) : null}
    </div>
  );
}

export function HymnReader({ hymn }: { hymn: Hymn }) {
  useWakeLock(true);
  const { prev, next } = useContent().hymnNeighbours(hymn.id);

  return (
    <>
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 -mx-4 mb-5 border-b border-line bg-ivory/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-pine">Hymn reader</p>
          <FontSizeControl />
        </div>
      </div>
      <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">Hymn</p>
      <h1 className="mt-1 font-serif text-4xl leading-tight text-pine">{hymn.title}</h1>
      <div className="mt-5">
        <HymnBody hymn={hymn} />
      </div>
      <SectionNavigation
        prev={
          prev
            ? { to: `/hymns/${prev.id}`, label: "Previous hymn", name: prev.title }
            : undefined
        }
        next={
          next ? { to: `/hymns/${next.id}`, label: "Next hymn", name: next.title } : undefined
        }
        center={{
          to: `/programme/${hymn.sectionId}`,
          label: "Back to service",
          name: "Service",
        }}
      />
    </>
  );
}
