import { useState } from "react";
import type { ContentBlock, DialogueSpeaker, Hymn, ProgrammeSection, WeddingContent } from "../../data/types.ts";
import { withSectionNumbers } from "../../data/lookup.ts";

const speakers: DialogueSpeaker[] = [
  "priest",
  "bride",
  "groom",
  "congregation",
  "father",
  "parents",
  "mother",
  "couple",
];

const fieldClass = "mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2 text-base";

export function TextField({
  label,
  value,
  onChange,
  area = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  area?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-pine">{label}</span>
      {area ? (
        <textarea className={`${fieldClass} min-h-28`} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className={fieldClass} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

type WeddingTextKey = {
  [Key in keyof WeddingContent]: WeddingContent[Key] extends string ? Key : never;
}[keyof WeddingContent];

const weddingFields: { key: WeddingTextKey; label: string; area?: boolean }[] = [
  { key: "event", label: "Event name" },
  { key: "monogram", label: "Monogram" },
  { key: "bride", label: "Bride" },
  { key: "groom", label: "Groom" },
  { key: "brideFormal", label: "Bride, as printed in the service" },
  { key: "groomFormal", label: "Groom, as printed in the service" },
  { key: "brideParents", label: "Bride's parents" },
  { key: "groomParents", label: "Groom's parents" },
  { key: "dateLabel", label: "Wedding date" },
  { key: "serviceTime", label: "Church time" },
  { key: "ceremonyStart", label: "Countdown start (ISO time)" },
  { key: "church", label: "Church" },
  { key: "churchAddress", label: "Church address" },
  { key: "churchFull", label: "Church, full line for maps" },
  { key: "receptionVenue", label: "Reception venue" },
  { key: "receptionNote", label: "Reception note" },
  { key: "receptionToast", label: "Toast time" },
  { key: "toastMessage", label: "Toast message", area: true },
  { key: "rsvpDisplay", label: "RSVP number" },
  { key: "rsvpTel", label: "RSVP dial number" },
  { key: "welcome", label: "Welcome note", area: true },
  { key: "diocese", label: "Diocese" },
  { key: "communion", label: "Communion" },
];

export function WeddingEditor({
  wedding,
  onChange,
}: {
  wedding: WeddingContent;
  onChange: (wedding: WeddingContent) => void;
}) {
  return (
    <div className="grid gap-4">
      {weddingFields.map((field) => (
        <TextField
          key={field.key}
          label={field.label}
          area={field.area}
          value={String(wedding[field.key])}
          onChange={(value) => onChange({ ...wedding, [field.key]: value })}
        />
      ))}
      <div>
        <p className="font-medium text-pine">Dress code</p>
        <div className="mt-2 grid gap-2">
          {wedding.dressCode.map((colour, index) => (
            <div key={`${colour.name}-${index}`} className="grid grid-cols-[1fr_7rem] gap-2">
              <input
                className={fieldClass}
                value={colour.name}
                aria-label={`Dress colour ${index + 1} name`}
                onChange={(event) => {
                  const dressCode = wedding.dressCode.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, name: event.target.value } : item,
                  );
                  onChange({ ...wedding, dressCode });
                }}
              />
              <input
                className={fieldClass}
                value={colour.hex}
                aria-label={`Dress colour ${index + 1} hex`}
                onChange={(event) => {
                  const dressCode = wedding.dressCode.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, hex: event.target.value } : item,
                  );
                  onChange({ ...wedding, dressCode });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SectionEditor({
  sections,
  hymns,
  onChange,
}: {
  sections: ProgrammeSection[];
  hymns: Hymn[];
  onChange: (sections: ProgrammeSection[]) => void;
}) {
  const [selected, setSelected] = useState(0);
  const section = sections[selected];
  if (!section) return <p>No sections yet.</p>;

  const update = (next: ProgrammeSection) => {
    onChange(sections.map((item, index) => (index === selected ? next : item)));
  };

  const move = (direction: -1 | 1) => {
    const target = selected + direction;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [item] = copy.splice(selected, 1);
    if (!item) return;
    copy.splice(target, 0, item);
    onChange(withSectionNumbers(copy));
    setSelected(target);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
      <div className="max-h-[70vh] space-y-1 overflow-y-auto">
        {sections.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(index)}
            className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${
              index === selected ? "bg-pine text-ivory" : "bg-cream"
            }`}
          >
            {item.number}. {item.shortTitle}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        <div className="flex gap-2">
          <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm" onClick={() => move(-1)}>
            Move up
          </button>
          <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm" onClick={() => move(1)}>
            Move down
          </button>
        </div>
        <p className="text-sm text-muted">Section id: {section.id}</p>
        <TextField label="Title" value={section.title} onChange={(title) => update({ ...section, title })} />
        <TextField
          label="Short title"
          value={section.shortTitle}
          onChange={(shortTitle) => update({ ...section, shortTitle })}
        />
        <TextField
          label="Printed page"
          value={section.page ?? ""}
          onChange={(page) => update({ ...section, page: page || undefined })}
        />
        {section.blocks.map((block, index) => (
          <BlockEditor
            key={`${section.id}-${index}`}
            block={block}
            hymns={hymns}
            onChange={(next) => {
              const blocks = section.blocks.map((item, itemIndex) => (itemIndex === index ? next : item));
              update({ ...section, blocks });
            }}
          />
        ))}
      </div>
    </div>
  );
}

function linesOf(value: string) {
  const lines = value.split("\n");
  return lines.some((line) => line.trim()) ? lines : undefined;
}

function BlockEditor({
  block,
  hymns,
  onChange,
}: {
  block: ContentBlock;
  hymns: Hymn[];
  onChange: (block: ContentBlock) => void;
}) {
  return (
    <fieldset className="space-y-3 rounded-2xl border border-line bg-cream p-4">
      <legend className="px-1 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
        {block.type}
      </legend>
      <BlockFields block={block} hymns={hymns} onChange={onChange} />
    </fieldset>
  );
}

function BlockFields({
  block,
  hymns,
  onChange,
}: {
  block: ContentBlock;
  hymns: Hymn[];
  onChange: (block: ContentBlock) => void;
}) {
  if (
    block.type === "paragraph" ||
    block.type === "rubric" ||
    block.type === "kicker" ||
    block.type === "subheading" ||
    block.type === "emphasis" ||
    block.type === "note"
  ) {
    return (
      <TextField
        label="Text"
        area
        value={block.text}
        onChange={(text) => onChange({ ...block, text })}
      />
    );
  }
  if (block.type === "dialogue") {
    return (
      <div className="space-y-3">
        <label className="block text-sm">
          <span className="font-medium text-pine">Speaker</span>
          <select
            className={fieldClass}
            value={block.speaker}
            onChange={(event) => onChange({ ...block, speaker: event.target.value as DialogueSpeaker })}
          >
            {speakers.map((speaker) => (
              <option key={speaker} value={speaker}>
                {speaker}
              </option>
            ))}
          </select>
        </label>
        <TextField label="Label" value={block.label} onChange={(label) => onChange({ ...block, label })} />
        <TextField label="Words" area value={block.text} onChange={(text) => onChange({ ...block, text })} />
      </div>
    );
  }
  if (block.type === "list" || block.type === "numbered") {
    return (
      <TextField
        label="Items, one on each line"
        area
        value={block.items.join("\n")}
        onChange={(value) => onChange({ ...block, items: value.split("\n") })}
      />
    );
  }
  if (block.type === "placeholder") {
    return (
      <div className="space-y-3">
        <TextField label="Label" value={block.title} onChange={(title) => onChange({ ...block, title })} />
        <TextField label="Text" area value={block.text} onChange={(text) => onChange({ ...block, text })} />
      </div>
    );
  }
  if (block.type === "hymn") {
    return (
      <label className="block text-sm">
        <span className="font-medium text-pine">Hymn</span>
        <select
          className={fieldClass}
          value={block.hymnId}
          onChange={(event) => onChange({ ...block, hymnId: event.target.value })}
        >
          {hymns.map((hymn) => (
            <option key={hymn.id} value={hymn.id}>
              {hymn.title}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (block.type === "people") {
    return (
      <div className="space-y-2">
        {block.people.map((person, index) => (
          <div key={`${person.name}-${index}`} className="grid gap-2 sm:grid-cols-2">
            <input
              className={fieldClass}
              value={person.name}
              aria-label={`Person ${index + 1} name`}
              onChange={(event) => {
                const people = block.people.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, name: event.target.value } : item,
                );
                onChange({ ...block, people });
              }}
            />
            <input
              className={fieldClass}
              value={person.role}
              aria-label={`Person ${index + 1} role`}
              onChange={(event) => {
                const people = block.people.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, role: event.target.value } : item,
                );
                onChange({ ...block, people });
              }}
            />
          </div>
        ))}
      </div>
    );
  }
  if (block.type === "scripture") {
    return (
      <div className="space-y-3">
        <TextField label="Citation" value={block.citation} onChange={(citation) => onChange({ ...block, citation })} />
        <TextField label="Note" value={block.note ?? ""} onChange={(note) => onChange({ ...block, note: note || undefined })} />
        {block.verses.map((verse, index) => (
          <div key={`${verse.n}-${index}`} className="grid grid-cols-[4rem_1fr] gap-2">
            <input
              className={fieldClass}
              value={verse.n}
              aria-label={`Verse ${verse.n} number`}
              onChange={(event) => {
                const verses = block.verses.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, n: event.target.value } : item,
                );
                onChange({ ...block, verses });
              }}
            />
            <textarea
              className={`${fieldClass} min-h-20`}
              value={verse.text}
              aria-label={`Verse ${verse.n} text`}
              onChange={(event) => {
                const verses = block.verses.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, text: event.target.value } : item,
                );
                onChange({ ...block, verses });
              }}
            />
          </div>
        ))}
        <TextField
          label="Gloria"
          area
          value={block.gloria ?? ""}
          onChange={(gloria) => onChange({ ...block, gloria: gloria || undefined })}
        />
      </div>
    );
  }
  return <p className="text-sm">This block shows the wedding details from the Wedding tab.</p>;
}

export function HymnEditor({
  hymns,
  onChange,
}: {
  hymns: Hymn[];
  onChange: (hymns: Hymn[]) => void;
}) {
  const [selected, setSelected] = useState(0);
  const hymn = hymns[selected];
  if (!hymn) return <p>No hymns yet.</p>;

  const update = (next: Hymn) => {
    onChange(hymns.map((item, index) => (index === selected ? next : item)));
  };

  return (
    <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
      <div className="space-y-1">
        {hymns.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(index)}
            className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${
              index === selected ? "bg-pine text-ivory" : "bg-cream"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        <p className="text-sm text-muted">Hymn id: {hymn.id}</p>
        <TextField label="Title" value={hymn.title} onChange={(title) => update({ ...hymn, title })} />
        <TextField
          label="Subtitle"
          value={hymn.subtitle ?? ""}
          onChange={(subtitle) => update({ ...hymn, subtitle: subtitle || undefined })}
        />
        <TextField
          label="Chorus, one line each"
          area
          value={(hymn.chorus ?? []).join("\n")}
          onChange={(value) => update({ ...hymn, chorus: linesOf(value) })}
        />
        {hymn.verses.map((verse, index) => (
          <div key={verse.number} className="space-y-3 rounded-2xl border border-line p-4">
            <p className="font-serif text-2xl text-pine">Verse {verse.number}</p>
            <TextField
              label="Lines"
              area
              value={verse.lines.join("\n")}
              onChange={(value) => {
                const verses = hymn.verses.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, lines: value.split("\n") } : item,
                );
                update({ ...hymn, verses });
              }}
            />
            <TextField
              label="Refrain, one line each"
              area
              value={(verse.refrain ?? []).join("\n")}
              onChange={(value) => {
                const lines = value.split("\n").filter((line) => line.length > 0);
                const verses = hymn.verses.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, refrain: lines.length > 0 ? lines : undefined } : item,
                );
                update({ ...hymn, verses });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
