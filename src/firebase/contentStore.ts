import { hymns } from "../data/hymns.ts";
import { programme } from "../data/programme.ts";
import type { ProgrammeContent } from "../data/types.ts";
import { wedding } from "../data/wedding.ts";
import { isFirebaseConfigured } from "./config.ts";

const CACHE_KEY = "mychoice-2026-content";

export function bundledContent(): ProgrammeContent {
  return structuredClone({ wedding, hymns, programme });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseContent(value: unknown): ProgrammeContent | null {
  if (!isRecord(value)) return null;
  const { wedding: weddingValue, hymns: hymnValue, programme: programmeValue } = value;
  if (!isRecord(weddingValue) || typeof weddingValue.bride !== "string") return null;
  if (typeof weddingValue.groom !== "string" || typeof weddingValue.church !== "string") return null;
  if (!Array.isArray(hymnValue) || !Array.isArray(programmeValue)) return null;
  const sectionsOk = programmeValue.every(
    (section) =>
      isRecord(section) && typeof section.id === "string" && Array.isArray(section.blocks),
  );
  if (!sectionsOk) return null;
  const bundled = bundledContent();
  const weddingRecord = weddingValue as ProgrammeContent["wedding"];
  return {
    wedding: {
      ...bundled.wedding,
      ...weddingRecord,
      dressCode: Array.isArray(weddingRecord.dressCode)
        ? weddingRecord.dressCode
        : bundled.wedding.dressCode,
      officials: Array.isArray(weddingRecord.officials)
        ? weddingRecord.officials
        : bundled.wedding.officials,
    },
    hymns: hymnValue as ProgrammeContent["hymns"],
    programme: programmeValue as ProgrammeContent["programme"],
  };
}

export function readCachedContent() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return parseContent(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writeCachedContent(content: ProgrammeContent) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(content));
  } catch {
    /* The bundled programme remains available. */
  }
}

export async function fetchRemoteContent() {
  if (!isFirebaseConfigured()) return null;
  const { doc, getDoc } = await import("firebase/firestore");
  const { firebaseDb } = await import("./app.ts");
  const db = firebaseDb();
  if (!db) return null;
  const snapshot = await getDoc(doc(db, "programme", "current"));
  if (!snapshot.exists()) return null;
  return parseContent(snapshot.data());
}

export async function saveRemoteContent(content: ProgrammeContent) {
  if (!isFirebaseConfigured()) throw new Error("Firebase is not configured yet.");
  const { doc, setDoc } = await import("firebase/firestore");
  const { firebaseDb } = await import("./app.ts");
  const db = firebaseDb();
  if (!db) throw new Error("Firebase is not configured yet.");
  const payload = JSON.parse(JSON.stringify(content)) as ProgrammeContent;
  await setDoc(doc(db, "programme", "current"), {
    ...payload,
    updatedAt: new Date().toISOString(),
  });
}
