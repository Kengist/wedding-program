import type { DialogueSpeaker } from "../../data/types.ts";

const tones: Record<DialogueSpeaker, string> = {
  priest: "border-pine",
  bride: "border-peach",
  groom: "border-royal",
  congregation: "border-gold bg-[#f8f3e4]",
  father: "border-pine",
  parents: "border-peach",
  mother: "border-royal",
  couple: "border-gold",
};

const labels: Record<DialogueSpeaker, string> = {
  priest: "text-pine",
  bride: "text-peach-deep",
  groom: "text-royal",
  congregation: "text-gold-deep",
  father: "text-pine",
  parents: "text-peach-deep",
  mother: "text-royal",
  couple: "text-gold-deep",
};

export function CeremonyDialogue({
  speaker,
  label,
  text,
}: {
  speaker: DialogueSpeaker;
  label: string;
  text: string;
}) {
  return (
    <figure className={`my-4 border-l-4 bg-cream px-4 py-3 ${tones[speaker]}`}>
      <figcaption className={`text-xs font-semibold tracking-[0.16em] uppercase ${labels[speaker]}`}>
        {label}
      </figcaption>
      <blockquote className="mt-1 whitespace-pre-line text-ink">{text}</blockquote>
    </figure>
  );
}
