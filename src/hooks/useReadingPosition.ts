const KEY = "mychoice-2026-section";

export function readSavedSection(sections: { id: string }[]) {
  try {
    const id = localStorage.getItem(KEY);
    if (id && sections.some((section) => section.id === id)) return id;
  } catch {
    return null;
  }
  return null;
}

export function saveSection(id: string) {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* Private browsing can block storage. The address bar still keeps the place. */
  }
}
