import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { programmeGroups } from "../data/programme.ts";
import {
  findHymn,
  findSection,
  hymnNeighbours,
  sectionNeighbours,
} from "../data/lookup.ts";
import type { ProgrammeContent } from "../data/types.ts";
import { isFirebaseConfigured } from "../firebase/config.ts";
import {
  bundledContent,
  fetchRemoteContent,
  readCachedContent,
  saveRemoteContent,
  writeCachedContent,
} from "../firebase/contentStore.ts";

type ContentSource = "firebase" | "cache" | "bundled";

type ContentValue = ProgrammeContent & {
  source: ContentSource;
  ready: boolean;
  configured: boolean;
  saveContent: (content: ProgrammeContent) => Promise<void>;
  getSection: (id: string | undefined) => ReturnType<typeof findSection>;
  neighbours: (id: string) => ReturnType<typeof sectionNeighbours>;
  getHymn: (id: string | undefined) => ReturnType<typeof findHymn>;
  hymnNeighbours: (id: string) => ReturnType<typeof hymnNeighbours>;
  groups: typeof programmeGroups;
};

const ContentContext = createContext<ContentValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const configured = isFirebaseConfigured();
  const [content, setContent] = useState<ProgrammeContent>(
    () => readCachedContent() ?? bundledContent(),
  );
  const [source, setSource] = useState<ContentSource>(() =>
    readCachedContent() ? "cache" : "bundled",
  );
  const [ready, setReady] = useState(!configured);

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;
    fetchRemoteContent()
      .then((remote) => {
        if (cancelled || !remote) return;
        setContent(remote);
        writeCachedContent(remote);
        setSource("firebase");
      })
      .catch(() => {
        /* Keep the saved or bundled programme. */
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [configured]);

  const value = useMemo<ContentValue>(() => {
    const saveContent = async (next: ProgrammeContent) => {
      await saveRemoteContent(next);
      writeCachedContent(next);
      setContent(next);
      setSource("firebase");
    };
    return {
      ...content,
      source,
      ready,
      configured,
      saveContent,
      getSection: (id) => findSection(content.programme, id),
      neighbours: (id) => sectionNeighbours(content.programme, id),
      getHymn: (id) => findHymn(content.hymns, id),
      hymnNeighbours: (id) => hymnNeighbours(content.hymns, id),
      groups: programmeGroups,
    };
  }, [configured, content, ready, source]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const value = useContext(ContentContext);
  if (!value) throw new Error("useContent must be used within ContentProvider");
  return value;
}
