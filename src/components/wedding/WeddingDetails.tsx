import { Link } from "react-router-dom";
import { useContent } from "../../context/ContentProvider.tsx";
import { mapsSearchUrl } from "../../data/wedding.ts";
import { DressCode } from "./DressCode.tsx";

export function WeddingDetails() {
  const { wedding } = useContent();
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
          {wedding.event}
        </p>
        <h1 className="mt-1 font-serif text-4xl leading-tight text-pine">
          {wedding.bride}
          <span className="mx-2 font-script text-3xl text-gold-deep">&</span>
          {wedding.groom}
        </h1>
      </header>

      <section className="rounded-3xl border border-line bg-cream p-4">
        <h2 className="font-serif text-2xl text-pine">Church service</h2>
        <dl className="mt-3 space-y-3 text-base">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Date</dt>
            <dd>{wedding.dateLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Time</dt>
            <dd>{wedding.serviceTime}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Venue</dt>
            <dd>
              {wedding.church}
              <span className="mt-1 block">{wedding.churchAddress}</span>
            </dd>
          </div>
        </dl>
        <a
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-pine px-4 text-sm font-semibold text-ivory"
          href={mapsSearchUrl(wedding.churchFull)}
          target="_blank"
          rel="noreferrer"
        >
          Open church in Google Maps
        </a>
        <p className="mt-2 text-sm text-muted">
          Opens a map search for the church name and address. No map pin has been guessed.
        </p>
      </section>

      <section className="rounded-3xl border border-line bg-cream p-4">
        <h2 className="font-serif text-2xl text-pine">Reception</h2>
        <p className="mt-2">{wedding.receptionNote}</p>
        <p className="mt-2">{wedding.receptionVenue}</p>
        <p className="mt-2">
          <span className="font-semibold text-pine">Toast: </span>
          {wedding.receptionToast}
        </p>
        <p className="mt-3 font-serif text-xl leading-relaxed text-ink italic">
          {wedding.toastMessage}
        </p>
        <a
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-pine px-4 text-sm font-semibold text-pine"
          href={mapsSearchUrl(wedding.receptionVenue)}
          target="_blank"
          rel="noreferrer"
        >
          Open reception in Google Maps
        </a>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-pine">Dress code</h2>
        <div className="mt-3">
          <DressCode />
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-cream p-4">
        <h2 className="font-serif text-2xl text-pine">Families</h2>
        <p className="mt-3 text-xs font-semibold tracking-wide text-muted uppercase">
          Bride's parents
        </p>
        <p>{wedding.brideParents}</p>
        <p className="mt-3 text-xs font-semibold tracking-wide text-muted uppercase">
          Groom's parents
        </p>
        <p>{wedding.groomParents}</p>
      </section>

      <section className="rounded-3xl border border-line bg-cream p-4">
        <h2 className="font-serif text-2xl text-pine">RSVP</h2>
        <p className="mt-2 font-serif text-3xl text-pine">{wedding.rsvpDisplay}</p>
        <a
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-royal px-4 text-sm font-semibold text-ivory"
          href={`tel:${wedding.rsvpTel}`}
        >
          Call {wedding.rsvpDisplay}
        </a>
      </section>

      <Link
        to="/invitation"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-pine px-4 text-sm font-semibold text-pine"
      >
        View the invitation
      </Link>
    </div>
  );
}
