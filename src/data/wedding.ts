import type { WeddingContent } from "./types.ts";

export const wedding: WeddingContent = {
  event: "MYCHOICE 2026",
  monogram: "MC",
  bride: "Ada Echa",
  groom: "Iyke Afams",
  brideFormal: "ADA ECHA",
  groomFormal: "IYKE AFAMS",
  brideParents: "Mr. Sunday & Mrs. Virginia Echa",
  groomParents: "Chief Dr. Afam & Prof. Melody Modebelu",
  dateLabel: "Wednesday, 23rd December 2026",
  serviceTime: "10:30 AM prompt",
  ceremonyStart: "2026-12-23T10:30:00+01:00",
  church: "Anglican Church of Transfiguration",
  churchAddress: "Federal Low Cost Estate, Ikorodu, Lagos State.",
  churchFull:
    "Anglican Church of Transfiguration, Federal Low Cost Estate, Ikorodu, Lagos State.",
  receptionNote: "Follows immediately after the church service.",
  receptionVenue:
    "Magrellos Hall, close to The Place Restaurant, Ikorodu Garage, Lagos State.",
  receptionToast: "12:00 PM noon",
  toastMessage:
    "A Toast to Love & Forever. Two hearts, one love, and a lifetime of beautiful memories. You are mine always, mine forever, and my sweetest love story.",
  rsvpDisplay: "08033276256",
  rsvpTel: "+2348033276256",
  diocese: "Diocese of Lagos West",
  communion: "Anglican Communion",
  welcome:
    "You are welcome to follow the solemnization of holy matrimony, one part at a time. Hymns, prayers, readings and the marriage itself each have their own page, so you can stay with the service from your seat.",
  dressCode: [
    { name: "Royal Blue", hex: "#3439B8" },
    { name: "Emerald Green", hex: "#075B45" },
    { name: "Peach", hex: "#C77A52" },
    { name: "Off-White", hex: "#F8F7F1" },
  ],
  officials: [
    { name: "MR. FOLUSO IBITOYE", role: "Organist" },
    { name: "MRS OLUCHI OKOYE (ESQ)", role: "Churchwarden" },
    { name: "MR. OMOTUNDE ADENUGA", role: "Churchwarden" },
    { name: "THE REVD. JOHN OLUSOMOKA OMOTOSO", role: "Assisting Priest" },
    { name: "VEN. JOHN O. ABAYOMI OSINAIWO", role: "Vicar / Archdeacon" },
    {
      name: "THE RT REVD DR JAMES OLUSOLA OPEDEJI",
      role: "The Lord Bishop of Lagos West",
    },
  ],
};

export function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
