import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ProgrammeSection } from "../components/programme/ProgrammeSection.tsx";
import { SectionNavigation } from "../components/navigation/SectionNavigation.tsx";
import { TableOfContents } from "../components/navigation/TableOfContents.tsx";
import { useContent } from "../context/ContentProvider.tsx";
import { readSavedSection, saveSection } from "../hooks/useReadingPosition.ts";

export function ProgrammePage() {
  const { sectionId } = useParams();
  const { programme, getSection, neighbours } = useContent();
  const section = getSection(sectionId);
  const savedId = readSavedSection(programme);
  const saved = savedId ? getSection(savedId) : undefined;

  useEffect(() => {
    if (section) saveSection(section.id);
  }, [section]);

  if (!sectionId) {
    return (
      <>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
          Order of service
        </p>
        <h1 className="mt-1 font-serif text-4xl text-pine">Wedding programme</h1>
        <p className="mt-3 max-w-xl leading-relaxed">
          {programme.length} parts. Choose one to follow it on its own page, then use Previous and
          Next as the service moves on.
        </p>
        {saved ? (
          <Link
            to={`/programme/${saved.id}`}
            className="mt-4 inline-flex min-h-12 items-center rounded-full bg-royal px-5 text-sm font-semibold text-ivory"
          >
            Continue: {saved.shortTitle}
          </Link>
        ) : null}
        <div className="mt-6">
          <TableOfContents currentId={savedId ?? undefined} />
        </div>
      </>
    );
  }

  if (!section) {
    return (
      <>
        <h1 className="font-serif text-4xl text-pine">Section not found</h1>
        <p className="mt-3">That part is not in this wedding programme.</p>
        <Link
          to="/programme"
          className="mt-4 inline-flex min-h-12 items-center rounded-full bg-pine px-5 text-sm font-semibold text-ivory"
        >
          Back to contents
        </Link>
      </>
    );
  }

  const { prev, next } = neighbours(section.id);

  return (
    <>
      <ProgrammeSection section={section} />
      <SectionNavigation
        prev={
          prev
            ? { to: `/programme/${prev.id}`, label: "Previous", name: prev.shortTitle }
            : undefined
        }
        next={
          next
            ? { to: `/programme/${next.id}`, label: "Next", name: next.shortTitle }
            : undefined
        }
        center={{ to: "/programme", label: "Contents", name: "Contents" }}
      />
    </>
  );
}
