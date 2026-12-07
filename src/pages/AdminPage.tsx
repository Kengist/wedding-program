import { useEffect, useState, type ReactNode } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { HymnEditor, SectionEditor, WeddingEditor } from "../components/admin/Editors.tsx";
import { FloralCorner, GoldRings } from "../components/wedding/Florals.tsx";
import { withSectionNumbers } from "../data/lookup.ts";
import type { Hymn, ProgrammeContent, ProgrammeSection } from "../data/types.ts";
import { firebaseAuth } from "../firebase/app.ts";
import { bundledContent } from "../firebase/contentStore.ts";
import { useContent } from "../context/ContentProvider.tsx";

type Tab = "wedding" | "sections" | "hymns";

function tidyLines(lines: string[] | undefined) {
  if (!lines) return undefined;
  const next = lines.map((line) => line.trim()).filter(Boolean);
  return next.length > 0 ? next : undefined;
}

function cleanContent(content: ProgrammeContent): ProgrammeContent {
  return {
    wedding: content.wedding,
    hymns: content.hymns.map((hymn) => ({
      ...hymn,
      title: hymn.title.trim(),
      subtitle: hymn.subtitle?.trim() || undefined,
      chorus: tidyLines(hymn.chorus),
      verses: hymn.verses.map((verse) => ({
        ...verse,
        lines: verse.lines.map((line) => line.trim()).filter(Boolean),
        refrain: tidyLines(verse.refrain),
      })),
    })),
    programme: withSectionNumbers(
      content.programme.map((section) => ({
        ...section,
        title: section.title.trim(),
        shortTitle: section.shortTitle.trim(),
        page: section.page?.trim() || undefined,
        blocks: section.blocks.map((block) => {
          if (block.type === "list" || block.type === "numbered") {
            return { ...block, items: block.items.map((item) => item.trim()).filter(Boolean) };
          }
          return block;
        }),
      })),
    ),
  };
}

function EditorFrame({
  wedding,
  children,
}: {
  wedding: { monogram: string; bride: string; groom: string; event: string };
  children: ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-md pt-2 sm:pt-6">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-pine bg-cream px-6 py-6 shadow-[0_28px_60px_-36px_rgba(7,91,69,0.65)] sm:px-8">
        <div className="pointer-events-none absolute inset-2 rounded-[1.55rem] border border-gold/80" />
        <FloralCorner className="absolute -top-3 -right-3 h-24 w-24 rotate-90 opacity-80" />
        <div className="relative">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pine font-serif text-base tracking-wide text-ivory">
            {wedding.monogram}
          </div>
          <p className="mt-4 text-center text-[11px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            {wedding.event}
          </p>
          <h1 className="mt-1 text-center font-serif text-4xl leading-none text-pine">Sign in</h1>
          <p className="text-center font-script text-3xl leading-tight text-peach">
            {wedding.bride} & {wedding.groom}
          </p>
          <GoldRings className="mx-auto mt-1 h-7 w-12" />
          <p className="mt-2 mb-5 text-center text-sm leading-relaxed text-muted">
            Private editor for the wedding programme. Use the admin account created in Firebase.
          </p>
          {children}
        </div>
      </div>
    </article>
  );
}

function loginMessage(error: unknown) {
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found" || code === "auth/invalid-email") {
    return "That email or password was not accepted.";
  }
  if (code === "auth/too-many-requests") return "Too many attempts. Wait a moment and try again.";
  if (code === "permission-denied" || code.includes("permission-denied")) {
    return "This account cannot save the programme. Check that Firestore rules are deployed.";
  }
  return "The programme could not be saved. Check the connection and try again.";
}

export default function AdminPage() {
  const content = useContent();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!content.configured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<Tab>("wedding");
  const [edited, setEdited] = useState<ProgrammeContent | null>(null);
  const [editorFor, setEditorFor] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const userId = user?.uid ?? null;

  if (userId !== editorFor) {
    setEditorFor(userId);
    setEdited(null);
  }

  const draft = user
    ? (edited ?? { wedding: content.wedding, hymns: content.hymns, programme: content.programme })
    : null;

  useEffect(() => {
    const auth = firebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (next) => {
      setUser(next);
      setAuthReady(true);
    });
  }, []);

  if (!content.configured) {
    return (
      <article className="mx-auto max-w-xl">
        <h1 className="font-serif text-4xl text-pine">Programme editor</h1>
        <p className="mt-3 leading-relaxed">
          Guests can already read the programme saved in this app. Connect a new Firebase project when you want to change the wording from this page.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
          <li>Create a new Firebase project for this programme.</li>
          <li>Turn on Authentication, choose Email/Password, and create one admin user. Guests never sign up.</li>
          <li>Create a Firestore database.</li>
          <li>Copy <code>.env.example</code> to <code>.env</code> and paste the web app config.</li>
          <li>From this folder, run <code>firebase use --add</code> and then <code>firebase deploy --only firestore:rules</code>.</li>
          <li>Restart the app, open /admin, sign in, and save the programme already in the app.</li>
        </ol>
      </article>
    );
  }

  if (!authReady) {
    return (
      <EditorFrame wedding={content.wedding}>
        <p className="text-center font-serif text-2xl text-pine">Checking the editor sign-in…</p>
      </EditorFrame>
    );
  }

  if (!user || !draft) {
    return (
      <EditorFrame wedding={content.wedding}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const auth = firebaseAuth();
            if (!auth) return;
            setBusy(true);
            setMessage("");
            signInWithEmailAndPassword(auth, email.trim(), password)
              .catch((error: unknown) => setMessage(loginMessage(error)))
              .finally(() => setBusy(false));
          }}
        >
          <div>
            <label className="text-sm font-medium tracking-wide text-pine" htmlFor="admin-email">
              Email
            </label>
            <input
              id="admin-email"
              className="mt-1.5 min-h-12 w-full rounded-2xl border border-line bg-ivory px-4 text-base text-ink outline-none focus:border-pine"
              type="email"
              autoComplete="username"
              autoFocus
              placeholder="name@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div>
            <div className="flex items-center justify-between gap-3">
              <label className="text-sm font-medium tracking-wide text-pine" htmlFor="admin-password">
                Password
              </label>
              <button
                type="button"
                className="text-xs font-semibold tracking-wide text-gold-deep uppercase"
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="admin-password"
              className="mt-1.5 min-h-12 w-full rounded-2xl border border-line bg-ivory px-4 text-base text-ink outline-none focus:border-pine"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {message ? (
            <p className="rounded-2xl bg-peach/15 px-4 py-3 text-sm leading-relaxed text-peach-deep" role="alert">
              {message}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="flex min-h-12 w-full items-center justify-center rounded-full bg-pine px-5 text-sm font-semibold tracking-wide text-ivory disabled:opacity-60"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </EditorFrame>
    );
  }

  const save = async (next: ProgrammeContent, notice: string) => {
    setBusy(true);
    setMessage("");
    try {
      const cleaned = cleanContent(next);
      await content.saveContent(cleaned);
      setEdited(cleaned);
      setMessage(notice);
    } catch (error) {
      setMessage(loginMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <article>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl text-pine">Programme editor</h1>
          <p className="mt-2 text-sm text-muted">Signed in as {user.email}</p>
        </div>
        <button
          type="button"
          className="min-h-11 rounded-full border border-line px-4 text-sm"
          onClick={() => {
            const auth = firebaseAuth();
            if (auth) void signOut(auth);
          }}
        >
          Sign out
        </button>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed">
        Names printed inside the order of service, vows and prayers are edited on Sections. The Wedding tab changes the welcome page, details page and countdown. Save sends the whole programme to Firebase. Guests who are offline keep the last copy this phone stored.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Editor sections">
        {(
          [
            ["wedding", "Wedding"],
            ["sections", "Sections"],
            ["hymns", "Hymns"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
              tab === id ? "bg-pine text-ivory" : "border border-line"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5">
        {tab === "wedding" ? (
          <WeddingEditor wedding={draft.wedding} onChange={(wedding) => setEdited({ ...draft, wedding })} />
        ) : null}
        {tab === "sections" ? (
          <SectionEditor
            sections={draft.programme}
            hymns={draft.hymns}
            onChange={(programme: ProgrammeSection[]) => setEdited({ ...draft, programme })}
          />
        ) : null}
        {tab === "hymns" ? (
          <HymnEditor
            hymns={draft.hymns}
            onChange={(hymns: Hymn[]) => setEdited({ ...draft, hymns })}
          />
        ) : null}
      </div>
      {message ? (
        <p className="mt-4 text-sm" role="status">
          {message}
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          className="inline-flex min-h-12 items-center rounded-full bg-pine px-5 text-sm font-semibold text-ivory disabled:opacity-60"
          onClick={() => void save(draft, "Saved. Guests will see this the next time they open the programme online.")}
        >
          {busy ? "Saving…" : "Save programme"}
        </button>
        <button
          type="button"
          disabled={busy}
          className="inline-flex min-h-12 items-center rounded-full border border-pine px-5 text-sm font-semibold text-pine disabled:opacity-60"
          onClick={() => {
            const replace = window.confirm(
              "Replace the saved programme with the copy bundled in this app? Edits that exist only in Firebase will be overwritten.",
            );
            if (!replace) return;
            void save(bundledContent(), "The programme bundled in this app is now the saved copy.");
          }}
        >
          Save the programme already in the app
        </button>
      </div>
    </article>
  );
}
