import { useMatch } from "react-router-dom";
import type { ReactNode } from "react";
import { BottomNavigation } from "../navigation/BottomNavigation.tsx";
import { useOnlineStatus } from "../../hooks/useOnlineStatus.ts";
import { WeddingHeader } from "./WeddingHeader.tsx";

export function AppShell({ children }: { children: ReactNode }) {
  const section = useMatch("/programme/:sectionId");
  const hymn = useMatch("/hymns/:hymnId");
  const admin = useMatch("/admin");
  const roomy = Boolean(section || hymn);
  const online = useOnlineStatus();

  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <WeddingHeader />
      <main
        id="content"
        className={`mx-auto min-h-screen max-w-3xl px-4 pt-[calc(4.75rem+env(safe-area-inset-top))] ${
          admin
            ? "pb-[calc(2.5rem+env(safe-area-inset-bottom))]"
            : roomy
              ? "pb-[calc(10rem+env(safe-area-inset-bottom))] md:pb-28"
              : "pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-12"
        }`}
      >
        {online ? null : (
          <p className="mb-4 rounded-2xl bg-peach/15 px-4 py-3 text-sm leading-relaxed text-peach-deep" role="status">
            You are offline. The hymns, prayers and readings in this programme are still available on this phone.
          </p>
        )}
        {children}
      </main>
      {admin ? null : <BottomNavigation />}
    </>
  );
}
