import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import type { ProgrammeSection as ProgrammeSectionData } from "../../data/types.ts";
import { FontSizeControl } from "../hymns/FontSizeControl.tsx";
import { QuickJumpDrawer } from "../navigation/QuickJumpDrawer.tsx";
import { ContentBlocks } from "./ContentBlocks.tsx";

export function ProgrammeSection({ section }: { section: ProgrammeSectionData }) {
  const { programme } = useContent();
  const [open, setOpen] = useState(false);
  const jumpRef = useRef<HTMLButtonElement>(null);
  const headingId = `section-${section.id}`;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(headingId)?.focus();
      window.scrollTo(0, 0);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [headingId]);

  const progress = (section.number / programme.length) * 100;

  return (
    <article>
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 -mx-4 mb-5 border-b border-line bg-ivory/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 text-sm">
            <span className="font-semibold text-pine">
              {section.number} of {programme.length}
            </span>
            <span className="mx-1.5 text-gold">·</span>
            <span className="text-ink">{section.shortTitle}</span>
          </p>
          <FontSizeControl />
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={programme.length}
          aria-valuenow={section.number}
          aria-label="Progress through the programme"
        >
          <div className="h-full rounded-full bg-pine" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 flex gap-2">
          <button
            ref={jumpRef}
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-11 rounded-full bg-pine px-4 text-sm font-semibold text-ivory"
          >
            Jump to section
          </button>
          <Link
            to="/programme"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold"
          >
            Back to contents
          </Link>
        </div>
      </div>

      <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
        {section.group === "opening"
          ? "Opening"
          : section.group === "church"
            ? "Church service"
            : "After the service"}
        {section.page ? ` · Page ${section.page}` : ""}
      </p>
      <h1
        id={headingId}
        tabIndex={-1}
        className="mt-1 font-serif text-4xl leading-tight text-pine outline-none"
      >
        {section.title}
      </h1>
      <div className="mt-5">
        <ContentBlocks blocks={section.blocks} />
      </div>
      <QuickJumpDrawer
        open={open}
        currentId={section.id}
        onClose={() => {
          setOpen(false);
          jumpRef.current?.focus();
        }}
      />
    </article>
  );
}
