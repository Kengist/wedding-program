import {
  benedictionLines,
  couplePrayer,
  dioceseMission,
  dioceseSlogan,
  dioceseVision,
  openingMessage,
  priestPrayers,
} from "./prayers.ts";
import { ephesians, psalm128, psalmGloria } from "./readings.ts";
import type { ProgrammeGroup, ProgrammeSection } from "./types.ts";
import { wedding } from "./wedding.ts";

const nameNote =
  "Printed names in the order of service were crossed out by hand. This programme uses the confirmed names Ada Echa and Iyke Afams.";

export const programmeGroups: { id: ProgrammeGroup; label: string }[] = [
  { id: "opening", label: "Opening" },
  { id: "church", label: "Church service" },
  { id: "after", label: "After the service" },
];

export const programme: ProgrammeSection[] = [
  {
    id: "cover",
    number: 1,
    title: "Wedding programme",
    shortTitle: "Cover",
    group: "opening",
    blocks: [
      { type: "kicker", text: `${wedding.diocese} · ${wedding.communion}` },
      { type: "subheading", text: wedding.church },
      { type: "paragraph", text: "Order of Service for the Solemnization of Holy Matrimony" },
      {
        type: "emphasis",
        text: `Between ${wedding.groomFormal} and ${wedding.brideFormal}`,
      },
      {
        type: "paragraph",
        text: `${wedding.dateLabel}. ${wedding.serviceTime}.`,
      },
      { type: "subheading", text: "Those leading the service" },
      { type: "people", people: wedding.officials.map((person) => ({ ...person })) },
      { type: "note", text: nameNote },
    ],
  },
  {
    id: "opening-prayer",
    number: 2,
    title: "Of faith, hope and love",
    shortTitle: "A prayer",
    group: "opening",
    blocks: [
      { type: "kicker", text: "Wedding prayer" },
      { type: "emphasis", text: openingMessage },
    ],
  },
  {
    id: "processional",
    number: 3,
    title: "Processional Hymn — Blessed Assurance",
    shortTitle: "Blessed Assurance",
    group: "church",
    hymnId: "blessed-assurance",
    blocks: [{ type: "hymn", hymnId: "blessed-assurance" }],
  },
  {
    id: "introduction",
    number: 4,
    title: "Introduction",
    shortTitle: "Introduction",
    group: "church",
    blocks: [
      {
        type: "rubric",
        text: "The congregation remains standing as the bride and bridegroom stand before the Priest and the Priest says:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Dearly beloved, we have come together in the presence of God, to witness and to celebrate the Marriage of ${wedding.groomFormal} and ${wedding.brideFormal} to ask His blessing on them, and to share in their joy. Our Lord Jesus Christ was Himself a Guest at a wedding in Cana of Galilee and blessed this way of Life; and through His Spirit He is with us now.`,
      },
      {
        type: "paragraph",
        text: "The Scripture teaches us that marriage is a gift of God in creation and a means of His grace; a holy mystery in which man and woman become one flesh. It is God's purpose that, as husband and wife give themselves to each other in love, throughout their lives; they shall be united in their love as Christ is united with His Church.",
      },
      {
        type: "paragraph",
        text: "Marriage is given primarily that husband and wife may comfort and help each other, living faithfully together in need and in plenty, in sorrow and in joy. It is also given that with delight and tenderness, they may know each other in love, and through the joy of their bodily union, may strengthen the union of their hearts and lives.",
      },
      {
        type: "paragraph",
        text: "Lastly, it is given that they may have children and be blessed in caring for them and bringing them up in accordance with God's will, to His praise and glory.",
      },
      {
        type: "paragraph",
        text: "In marriage, husband and wife belong to one another, and are linked to each other's family and they begin a new life together in the Community. This is the way of life that all should honour; and must not be undertaken carelessly, lightly or selfishly, but reverently, responsibly and after serious thought.",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Into this way of life ${wedding.groomFormal} and ${wedding.brideFormal} come now to be joined. If anyone of you can show a just cause why they may not lawfully be married you must now declare it.`,
      },
      {
        type: "rubric",
        text: "If there is no impediment declared, the Minister continues.",
      },
    ],
  },
  {
    id: "declaration",
    number: 5,
    title: "Declaration",
    shortTitle: "Declaration",
    group: "church",
    blocks: [
      { type: "rubric", text: "The priest says to the couple:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `${wedding.brideFormal} and ${wedding.groomFormal}, the vows you are about to take are to be made in the Name of God and I charge you both, as you will answer before God who is the judge of all and who knows all the secret of our hearts; that if either of you knows a reason why you may not lawfully marry, you must declare it now.`,
      },
      { type: "rubric", text: "The Priest says to the Bridegroom:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `${wedding.groomFormal}, of your own free choice, will you take ${wedding.brideFormal} to be your wife?`,
      },
      {
        type: "dialogue",
        speaker: "groom",
        label: "Bridegroom",
        text: "I will.",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: "Will you love her, comfort her, honour and protect her, in sickness and in health, in poverty and prosperity and forsaking all others, be faithful to her as long as you both shall live?",
      },
      {
        type: "dialogue",
        speaker: "groom",
        label: "Bridegroom",
        text: "I will.",
      },
      {
        type: "placeholder",
        title: "Bride's declaration not in the supplied text",
        text: "The questions the Priest puts to the bride, and her answers, were not in the supplied transcription. They are left blank here rather than rewritten.",
      },
    ],
  },
  {
    id: "christian-homes",
    number: 6,
    title: "Hymn — God, Give Us Christian Homes",
    shortTitle: "Christian Homes",
    group: "church",
    hymnId: "christian-homes",
    blocks: [{ type: "hymn", hymnId: "christian-homes" }],
  },
  {
    id: "the-marriage",
    number: 7,
    title: "The Marriage",
    shortTitle: "The Marriage",
    group: "church",
    page: "7",
    blocks: [
      { type: "rubric", text: "The congregation remain standing. Then the Priest asks:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Who gives ${wedding.brideFormal} to be married to ${wedding.groomFormal}?`,
      },
      {
        type: "rubric",
        text: "The Bride's father or his representatives comes out and hands over the Bride to the Priest, and says:",
      },
      {
        type: "dialogue",
        speaker: "father",
        label: "Father or his representatives",
        text: "I DO",
      },
    ],
  },
  {
    id: "vows",
    number: 8,
    title: "Exchange of Vows",
    shortTitle: "The Vows",
    group: "church",
    blocks: [
      {
        type: "rubric",
        text: "The Priest, receiving the Bride from the hand of her father or his representatives, shall cause the man to take the woman by his right hand, facing each other. The Bridegroom says:",
      },
      {
        type: "dialogue",
        speaker: "groom",
        label: "Bridegroom",
        text: `I, ${wedding.groomFormal}, take you, ${wedding.brideFormal}, to be my wife, to have and to hold from this day forward: for better, for worse, for richer, for poorer; in sickness and in health; to love and to cherish, until we are parted by death according to God's holy law. This is my solemn vow.`,
      },
      { type: "rubric", text: "They loose hands." },
      {
        type: "rubric",
        text: "The bride takes the bridegroom's right hand in hers, and says:",
      },
      {
        type: "dialogue",
        speaker: "bride",
        label: "Bride",
        text: `I, ${wedding.brideFormal}, take you, ${wedding.groomFormal}, to be my husband, to have and to hold from this day forward: for better, for worse, for richer, for poorer; in sickness and in health, to love and to cherish, until we are parted by death according to God's holy law.\n\nThis is my solemn vow.`,
      },
    ],
  },
  {
    id: "rings",
    number: 9,
    title: "Exchange of Rings",
    shortTitle: "The Rings",
    group: "church",
    page: "8",
    blocks: [
      { type: "rubric", text: "Then the Priest continues." },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: "And what token do you share to represent your love and commitment to each other?",
      },
      {
        type: "rubric",
        text: "The Priest receives the rings, holding up the rings, saying:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: "The ring is the symbol of wholeness and perfection. It is made of gold, which is a precious and durable metal. What better representation of your feelings for each other!",
      },
      { type: "rubric", text: "Then he prays:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Heavenly Father, by Your blessing, let these rings be to ${wedding.brideFormal} and ${wedding.groomFormal} a symbol of unending love and faithfulness; to remind them of the vow and covenant which they have made this day; through Jesus Christ our Lord. Amen.`,
      },
      {
        type: "rubric",
        text: "The Bridegroom places the ring on the fourth finger of the Bride's left hand, holding it there, and says:",
      },
      {
        type: "dialogue",
        speaker: "groom",
        label: "Bridegroom",
        text: "I give you this ring as a sign of our marriage, and a token of my love and my fidelity to you. With my body I honour you, all that I am, I give to you; and all that I have I share with you, within the love of God, Father, Son and Holy Spirit. Amen.",
      },
      {
        type: "rubric",
        text: "When the ring is given, they loose hands and the Bride places the other rings in the fourth finger of the Bridegroom's left hand, and holding it there says:",
      },
      {
        type: "dialogue",
        speaker: "bride",
        label: "Bride",
        text: "I give you this ring as a sign of our marriage, and a token of my love and my fidelity to you. With my body I honour you, all that I am, I give to you; and all that I have I share with you, within the love of God, the Father, Son and the Holy Spirit. Amen.",
      },
    ],
  },
  {
    id: "declaration-blessing",
    number: 10,
    title: "Marriage Declaration and Blessing",
    shortTitle: "The Blessing",
    group: "church",
    page: "9",
    blocks: [
      {
        type: "rubric",
        text: "The Bride and the Bridegroom kneel, while the congregation remains standing, then the Priest says:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Eternal God, Creator and Preserver of all mankind; giver of all spiritual grace and author of everlasting life; send Your blessing upon ${wedding.groom} and ${wedding.bride} whom we bless in Your name; that living faithfully together, they may fulfil the vows and covenant they have made in your name of which the ring given and received are token and pledge; and may ever remain in perfect love, peace together; and live according to Your laws, through Jesus Christ our Lord. Amen.`,
      },
      {
        type: "rubric",
        text: "The Priest joins their hands together and says:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Now that ${wedding.bride} and ${wedding.groom} had given their consent and made their vows to each other before God and this Congregation, with the joining of hands and the giving and receiving of rings, I declare that they are husband and wife in the name of God the Father, the Son and the Holy Spirit. Amen.`,
      },
      {
        type: "emphasis",
        text: "THOSE WHOM GOD HAS JOINED TOGETHER, LET NO MAN PUT ASUNDER. AMEN.",
      },
      { type: "rubric", text: "The Priest blesses them:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: "God the Father, God the Son, God the Holy Spirit, bless, preserve and keep you; the Lord pour upon you the riches of His grace, that you may faithfully live together and receive the blessing of eternal life. Amen.",
      },
    ],
  },
  {
    id: "parents-blessing",
    number: 11,
    title: "Parents' Blessing and Congregational Support",
    shortTitle: "Parents' Blessing",
    group: "church",
    blocks: [
      {
        type: "rubric",
        text: "The Couples remain kneeling, then the Priest says to the parents:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `As ${wedding.bride} and ${wedding.groom} enter a new life together, will you, their parents, give them your blessing in the presence of this congregation?`,
      },
      { type: "rubric", text: "The parents say to the couple:" },
      {
        type: "dialogue",
        speaker: "parents",
        label: "Parents",
        text: "May God bless you both in Jesus' name. Amen.",
      },
      { type: "rubric", text: "The Priest then asks the congregation:" },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `You, as friends and families, have come to witness their exchange of vows; between ${wedding.bride} and ${wedding.groom}. Will you do all in your power to support this Marriage now and in the years ahead?`,
      },
      {
        type: "dialogue",
        speaker: "congregation",
        label: "Congregation",
        text: "WE WILL",
      },
      { type: "rubric", text: "The congregation remains standing." },
      {
        type: "rubric",
        text: "The husband and wife kneel, and the Priest blesses them.",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: "God the Father, God the Son, God the Holy Spirit bless, preserve and keep you, the Lord mercifully grant you the riches of His grace that you may please Him both in body and soul, living together in faith and love, may receive the blessings of eternal life. Amen.",
      },
    ],
  },
  {
    id: "acclamation",
    number: 12,
    title: "Acclamation",
    shortTitle: "Acclamation",
    group: "church",
    page: "10",
    blocks: [
      {
        type: "rubric",
        text: "The Mother of the Bridegroom moves forward; and the Priest says to her:",
      },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `In the name of God and in the presence of this congregation, we hand over ${wedding.bride}, now Mrs. Ada Afams, to you as a full member of your family. Will you promise on behalf of your family to continue to uphold them in your prayer and give them your moral support?`,
      },
      { type: "rubric", text: "The Mother-in-law replies:" },
      {
        type: "dialogue",
        speaker: "mother",
        label: "Mother of the Bridegroom",
        text: "I promise in the name of God.",
      },
      { type: "rubric", text: "The Priest then prays for the family." },
      {
        type: "dialogue",
        speaker: "priest",
        label: "Priest",
        text: `Eternal God, Creator and Sustainer of us all, give Your grace to the family of Mr. & Mrs. ${wedding.groom}. Grant them that in the years ahead, they may be united in Your love and in the strength of the Holy Spirit may they live together in love, joy and peace of our Saviour Jesus Christ. Amen.`,
      },
    ],
  },
  {
    id: "psalm-128",
    number: 13,
    title: "Psalm 128",
    shortTitle: "Psalm 128",
    group: "church",
    blocks: [
      {
        type: "scripture",
        citation: "Psalm 128",
        note: "To be chanted",
        verses: psalm128,
        gloria: psalmGloria,
      },
    ],
  },
  {
    id: "ephesians",
    number: 14,
    title: "Bible Reading — Ephesians 5:22–33",
    shortTitle: "Ephesians 5",
    group: "church",
    page: "11–12",
    blocks: [
      {
        type: "scripture",
        citation: "Ephesians 5:22–33",
        verses: ephesians,
      },
    ],
  },
  {
    id: "showers-of-blessing",
    number: 15,
    title: "Hymn — There Shall Be Showers of Blessing",
    shortTitle: "Showers of Blessing",
    group: "church",
    page: "12",
    hymnId: "showers-of-blessing",
    blocks: [{ type: "hymn", hymnId: "showers-of-blessing" }],
  },
  {
    id: "sermon",
    number: 16,
    title: "Sermon",
    shortTitle: "Sermon",
    group: "church",
    blocks: [
      {
        type: "placeholder",
        title: "Sermon text not printed",
        text: "No sermon text was printed in the supplied programme. The sermon is given in the service at this point.",
      },
    ],
  },
  {
    id: "o-perfect-love",
    number: 17,
    title: "Hymn — O Perfect Love",
    shortTitle: "O Perfect Love",
    group: "church",
    page: "13",
    hymnId: "o-perfect-love",
    blocks: [{ type: "hymn", hymnId: "o-perfect-love" }],
  },
  {
    id: "prayers",
    number: 18,
    title: "Prayers",
    shortTitle: "Prayers",
    group: "church",
    page: "13",
    blocks: [
      { type: "subheading", text: "The couple" },
      {
        type: "dialogue",
        speaker: "couple",
        label: "The Couple",
        text: couplePrayer,
      },
      { type: "subheading", text: "Priest's prayer" },
      ...priestPrayers.map(
        (text) =>
          ({
            type: "dialogue",
            speaker: "priest",
            label: "Priest",
            text,
          }) as const,
      ),
    ],
  },
  {
    id: "register",
    number: 19,
    title: "Signing of the Marriage Register",
    shortTitle: "The Register",
    group: "church",
    blocks: [
      {
        type: "placeholder",
        title: "No further text printed",
        text: "The marriage register is signed at this point. No additional wording was printed in the supplied programme.",
      },
    ],
  },
  {
    id: "thanksgiving",
    number: 20,
    title: "Thanksgiving",
    shortTitle: "Thanksgiving",
    group: "church",
    blocks: [
      {
        type: "placeholder",
        title: "No further text printed",
        text: "Thanksgiving follows in the service. No thanksgiving text was printed in the supplied programme.",
      },
    ],
  },
  {
    id: "christian-mothers",
    number: 21,
    title: "Christian Mothers Presentation",
    shortTitle: "Christian Mothers",
    group: "church",
    blocks: [
      {
        type: "placeholder",
        title: "No further text printed",
        text: "The Christian Mothers presentation takes place here. No presentation text was printed in the supplied programme.",
      },
    ],
  },
  {
    id: "benediction",
    number: 22,
    title: "Benediction",
    shortTitle: "Benediction",
    group: "church",
    page: "14",
    blocks: benedictionLines.map((text) => ({ type: "paragraph" as const, text })),
  },
  {
    id: "notices",
    number: 23,
    title: "Notices",
    shortTitle: "Notices",
    group: "church",
    blocks: [
      {
        type: "placeholder",
        title: "Announcements are given in the service",
        text: "No notice text was printed in the supplied programme, apart from the diocesan vision, mission and slogan at the back of the booklet.",
      },
      { type: "subheading", text: "Our vision" },
      { type: "paragraph", text: dioceseVision },
      { type: "subheading", text: "Our mission statement" },
      { type: "numbered", items: [...dioceseMission] },
      { type: "subheading", text: "Slogan" },
      { type: "emphasis", text: dioceseSlogan },
    ],
  },
  {
    id: "withdrawal",
    number: 24,
    title: "Withdrawal Hymn — To God Be the Glory",
    shortTitle: "To God Be the Glory",
    group: "church",
    page: "15",
    hymnId: "to-god-be-the-glory",
    blocks: [{ type: "hymn", hymnId: "to-god-be-the-glory" }],
  },
  {
    id: "photographs",
    number: 25,
    title: "Order of Photographs",
    shortTitle: "Photographs",
    group: "after",
    page: "16",
    blocks: [
      {
        type: "list",
        items: [
          "BRIDE & GROOM",
          "BRIDE ALONE",
          "GROOM ALONE",
          "COUPLE WITH",
          "OFFICIATING MINISTERS",
          "CHOIR",
          "BRIDE'S PARENTS",
          "BRIDE'S SIBLINGS",
          "BRIDE'S FAMILY",
          "GROOM'S PARENTS",
          "GROOM'S SIBLINGS",
          "GROOM'S FAMILY",
          "BOTH FAMILIES",
          "BEST MAN AND MAID OF HONOUR",
          "FRIENDS",
          "ANY OTHER PHOTOGRAPHS",
        ],
      },
    ],
  },
  {
    id: "engagement",
    number: 26,
    title: "Engagement",
    shortTitle: "Engagement",
    group: "after",
    blocks: [
      {
        type: "placeholder",
        title: "Engagement text not supplied",
        text: "The programme includes a heading for the Engagement. No further engagement text was supplied.",
      },
    ],
  },
  {
    id: "reception",
    number: 27,
    title: "Reception Programme",
    shortTitle: "Reception",
    group: "after",
    blocks: [
      {
        type: "paragraph",
        text: `${wedding.receptionVenue} ${wedding.receptionNote} Toast at ${wedding.receptionToast}.`,
      },
      {
        type: "numbered",
        items: [
          "Arrival of Guests",
          "Introduction & Procession",
          "Opening Prayer",
          "Chairman's Opening Remark",
          "Refreshment",
          "Cutting the Wedding Cake",
          "Toast to the Bride and Groom",
          "Couple's Dance",
          "Tossing of Bouquet",
          "Vote of Thanks",
          "Chairman's Closing Remark",
          "Closing Prayer",
          "Dance! Dance!! Dance!!!",
        ],
      },
    ],
  },
  {
    id: "wedding-details",
    number: 28,
    title: "Wedding Details and Dress Code",
    shortTitle: "Details",
    group: "after",
    blocks: [{ type: "details" }],
  },
];

export function getSection(id: string | undefined) {
  if (!id) return undefined;
  return programme.find((section) => section.id === id);
}

export function sectionIndex(id: string) {
  return programme.findIndex((section) => section.id === id);
}

export function neighbouringSections(id: string) {
  const index = sectionIndex(id);
  return {
    index,
    prev: index > 0 ? programme[index - 1] : undefined,
    next: index >= 0 && index < programme.length - 1 ? programme[index + 1] : undefined,
  };
}
