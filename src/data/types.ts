export type ProgrammeGroup = "opening" | "church" | "after";

export type DialogueSpeaker =
  | "priest"
  | "bride"
  | "groom"
  | "congregation"
  | "father"
  | "parents"
  | "mother"
  | "couple";

export type ScriptureVerse = {
  n: string;
  text: string;
};

export type ContentBlock =
  | { type: "kicker"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "rubric"; text: string }
  | { type: "dialogue"; speaker: DialogueSpeaker; label: string; text: string }
  | { type: "emphasis"; text: string }
  | { type: "people"; people: { name: string; role: string }[] }
  | { type: "list"; items: string[] }
  | { type: "numbered"; items: string[] }
  | {
      type: "scripture";
      citation: string;
      note?: string;
      verses: ScriptureVerse[];
      gloria?: string;
    }
  | { type: "hymn"; hymnId: string }
  | { type: "placeholder"; title: string; text: string }
  | { type: "note"; text: string }
  | { type: "details" };

export type ProgrammeSection = {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  group: ProgrammeGroup;
  /** Printed page number, where the booklet shows one. */
  page?: string;
  hymnId?: string;
  blocks: ContentBlock[];
};

export type HymnVerse = {
  number: number;
  lines: string[];
  refrain?: string[];
};

export type Hymn = {
  id: string;
  title: string;
  subtitle?: string;
  sectionId: string;
  verses: HymnVerse[];
  /** Full chorus printed in the booklet. Repeated after every verse in the reader. */
  chorus?: string[];
};

export type WeddingContent = {
  event: string;
  monogram: string;
  bride: string;
  groom: string;
  brideFormal: string;
  groomFormal: string;
  brideParents: string;
  groomParents: string;
  dateLabel: string;
  serviceTime: string;
  ceremonyStart: string;
  church: string;
  churchAddress: string;
  churchFull: string;
  receptionNote: string;
  receptionVenue: string;
  receptionToast: string;
  toastMessage: string;
  rsvpDisplay: string;
  rsvpTel: string;
  diocese: string;
  communion: string;
  welcome: string;
  dressCode: { name: string; hex: string }[];
  officials: { name: string; role: string }[];
};

export type ProgrammeContent = {
  wedding: WeddingContent;
  hymns: Hymn[];
  programme: ProgrammeSection[];
};
