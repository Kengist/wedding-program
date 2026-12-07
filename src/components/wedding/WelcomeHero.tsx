import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import { readSavedSection } from "../../hooks/useReadingPosition.ts";
import { Countdown } from "./Countdown.tsx";
import { FloralCorner, GoldRings } from "./Florals.tsx";

export function WelcomeHero() {
  const { wedding, programme, getSection } = useContent();
  const saved = readSavedSection(programme);
  const savedSection = saved ? getSection(saved) : undefined;

  return (
    <div className="relative mx-auto max-w-lg">
      <FloralCorner className="absolute -top-2 -left-2 z-10 h-28 w-28" />
      <div className="relative overflow-hidden rounded-t-[7.5rem] rounded-b-[2rem] border-2 border-pine bg-cream px-5 pt-14 pb-7 shadow-[0_24px_50px_-32px_rgba(7,91,69,0.55)]">
        <div className="pointer-events-none absolute inset-2 rounded-t-[6.6rem] rounded-b-[1.5rem] border border-gold/80" />
        <div className="relative text-center">
          <p className="font-serif text-sm font-semibold tracking-[0.28em] text-pine">
            {wedding.event}
          </p>
          <p className="mt-3 font-script text-4xl text-pine">The families of</p>
          <p className="mt-2 text-xs leading-relaxed font-semibold tracking-wide text-ink">
            {wedding.brideParents}
          </p>
          <GoldRings className="mx-auto mt-2 h-8 w-14" />
          <p className="text-xs leading-relaxed font-semibold tracking-wide text-ink">
            {wedding.groomParents}
          </p>
          <p className="mt-4 font-script text-3xl text-gold-deep">Solemnization of</p>
          <p className="font-serif text-2xl font-semibold tracking-wide text-pine">
            HOLY MATRIMONY
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-none font-semibold text-ink">
            <span className="block">{wedding.brideFormal}</span>
            <span className="my-1 block font-script text-4xl font-normal text-peach">&</span>
            <span className="block">{wedding.groomFormal}</span>
          </h1>
          <p className="mt-4 text-sm font-medium text-pine">{wedding.dateLabel}</p>
          <p className="text-sm text-muted">{wedding.serviceTime}</p>
          <div className="mt-4">
            <Countdown />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {wedding.church}
            <span className="mt-1 block text-muted">{wedding.churchAddress}</span>
          </p>
          <div className="mt-5 space-y-3">
            <Link
              to="/programme"
              className="flex min-h-12 items-center justify-center rounded-full bg-pine px-4 text-sm font-semibold text-ivory"
            >
              Open Wedding Programme
            </Link>
            <Link
              to="/details"
              className="flex min-h-12 items-center justify-center rounded-full border border-pine px-4 text-sm font-semibold text-pine"
            >
              View Wedding Details
            </Link>
            {savedSection ? (
              <Link
                to={`/programme/${savedSection.id}`}
                className="flex min-h-12 items-center justify-center rounded-full px-4 text-sm font-semibold text-royal"
              >
                Continue: {savedSection.shortTitle}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
