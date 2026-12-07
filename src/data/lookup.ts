import type { Hymn, ProgrammeSection } from "./types.ts";

export function findSection(programme: ProgrammeSection[], id: string | undefined) {
  if (!id) return undefined;
  return programme.find((section) => section.id === id);
}

export function sectionNeighbours(programme: ProgrammeSection[], id: string) {
  const index = programme.findIndex((section) => section.id === id);
  return {
    index,
    prev: index > 0 ? programme[index - 1] : undefined,
    next: index >= 0 && index < programme.length - 1 ? programme[index + 1] : undefined,
  };
}

export function findHymn(hymns: Hymn[], id: string | undefined) {
  if (!id) return undefined;
  return hymns.find((hymn) => hymn.id === id);
}

export function hymnNeighbours(hymns: Hymn[], id: string) {
  const index = hymns.findIndex((hymn) => hymn.id === id);
  return {
    prev: index > 0 ? hymns[index - 1] : undefined,
    next: index >= 0 && index < hymns.length - 1 ? hymns[index + 1] : undefined,
  };
}

export function withSectionNumbers(programme: ProgrammeSection[]) {
  return programme.map((section, index) => ({ ...section, number: index + 1 }));
}
