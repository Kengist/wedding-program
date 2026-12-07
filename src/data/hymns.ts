import type { Hymn } from "./types.ts";

const blessedAssuranceChorus = [
  "This is my story, this is my song",
  "Praising my Saviour all the day long",
  "This is my story, this is my song",
  "Praising my Saviour all the day long.",
];

const showersChorus = [
  "Showers of blessing",
  "Showers of blessing we need",
  "Mercy drops round us are falling",
  "But for the showers we plead",
];

const gloryChorus = [
  "Praise the Lord! Praise the Lord!",
  "Let the earth hear His voice",
  "Praise the Lord! Praise the Lord!",
  "Let the people rejoice",
  "O come to the Father, through Jesus the Son",
  "And give Him the glory! Great things He hath done.",
];

const homesRefrain = ["God, give us Christian homes", "God, give us Christian homes"];

export const hymns: Hymn[] = [
  {
    id: "blessed-assurance",
    title: "Blessed Assurance",
    sectionId: "processional",
    chorus: blessedAssuranceChorus,
    verses: [
      {
        number: 1,
        lines: [
          "Blessed assurance, Jesus is mine",
          "Oh, what a foretaste of glory divine",
          "Heir of salvation, purchase of God",
          "Born of Spirit, washed in His Blood.",
        ],
      },
      {
        number: 2,
        lines: [
          "Perfect salvation, perfect delight",
          "Visions of rapture burst on my sight",
          "Angels descending bring from above",
          "Echoes of mercy, whispers of love.",
        ],
      },
      {
        number: 3,
        lines: [
          "Perfect submission, all is at rest",
          "I in my Saviour, am happy and blest",
          "Watching and waiting, looking above",
          "Filled with His goodness, lost in His love.",
        ],
      },
    ],
  },
  {
    id: "christian-homes",
    title: "God, Give Us Christian Homes",
    sectionId: "christian-homes",
    verses: [
      {
        number: 1,
        lines: [
          "God, give us Christian homes!",
          "Homes where the Bible is loved and taught",
          "Homes where the Master's will is sought",
          "Homes crowned with beauty Your love has wrought",
        ],
        refrain: homesRefrain,
      },
      {
        number: 2,
        lines: [
          "God, give us Christian homes",
          "Homes where the father is true and strong",
          "Homes that are free from the blight of wrong",
          "Homes that are joyous with love and song",
        ],
        refrain: homesRefrain,
      },
      {
        number: 3,
        lines: [
          "God, give us Christian homes",
          "Homes where the mother, in caring quest",
          "Strives to show others Your way is best",
          "Homes where the Lord is an honoured guest",
        ],
        refrain: homesRefrain,
      },
      {
        number: 4,
        lines: [
          "God, give us Christian homes",
          "Homes where the children are led to know",
          "Christ in His beauty who loves them so",
          "Homes where the altar fires burn and glow",
        ],
        refrain: homesRefrain,
      },
    ],
  },
  {
    id: "showers-of-blessing",
    title: "There Shall Be Showers of Blessing",
    subtitle: "Covenant Seed",
    sectionId: "showers-of-blessing",
    chorus: showersChorus,
    verses: [
      {
        number: 1,
        lines: [
          "There shall be showers of blessing",
          "This is the promise of love",
          "There shall be seasons refreshing",
          "Sent from the Saviour above",
        ],
      },
      {
        number: 2,
        lines: [
          "There shall be showers of blessing",
          "Precious reviving again",
          "Over the hills and the valleys",
          "Sound of abundance of rain",
        ],
      },
      {
        number: 3,
        lines: [
          "There shall be showers of blessing",
          "Send them upon us, O Lord",
          "Grant to us now a refreshing",
          "Come and now honour Thy Word",
        ],
      },
      {
        number: 4,
        lines: [
          "There shall be showers of blessing",
          "Oh that today they might fall",
          "Now as to God we're confessing",
          "Now as on Jesus we call",
        ],
      },
    ],
  },
  {
    id: "o-perfect-love",
    title: "O Perfect Love",
    sectionId: "o-perfect-love",
    verses: [
      {
        number: 1,
        lines: [
          "O perfect love, all human thought transcending",
          "Lowly we kneel in prayer before Thy throne",
          "That theirs may be the love which knows no ending",
          "Whom Thou forevermore dost join in one.",
        ],
      },
      {
        number: 2,
        lines: [
          "O perfect love, be Thou their full assurance",
          "Of tender charity and steadfast faith, of patience",
          "Hope and quiet brave endurance",
          "With childlike trust that fears nor pain nor death.",
        ],
      },
      {
        number: 3,
        lines: [
          "Grant them the joy which brightens earthly sorrow",
          "Grant them the peace which calms all earthly strife",
          "And to life's day the glorious unknown morrow",
          "That dawns upon eternal love and life.",
        ],
      },
    ],
  },
  {
    id: "to-god-be-the-glory",
    title: "To God Be the Glory",
    sectionId: "withdrawal",
    chorus: gloryChorus,
    verses: [
      {
        number: 1,
        lines: [
          "To God be the glory, great things He hath done",
          "So loved He the world that He gave us His Son",
          "Who yielded His life an atonement for sin",
          "And opened the life gate that all may go in.",
        ],
      },
      {
        number: 2,
        lines: [
          "O perfect redemption, the purchase of blood",
          "To every believer the promise of God",
          "The vilest offender who truly believes",
          "That moment from Jesus a pardon receives.",
        ],
      },
      {
        number: 3,
        lines: [
          "Great things He hath taught us, great things He hath done",
          "And great our rejoicing through Jesus the Son",
          "But purer, and higher, and greater will be",
          "Our wonder, our rapture, when Jesus we see.",
        ],
      },
    ],
  },
];

export function getHymn(id: string) {
  return hymns.find((hymn) => hymn.id === id);
}

export function hymnIndex(id: string) {
  return hymns.findIndex((hymn) => hymn.id === id);
}

export function neighbouringHymns(id: string) {
  const index = hymnIndex(id);
  return {
    prev: index > 0 ? hymns[index - 1] : undefined,
    next: index >= 0 && index < hymns.length - 1 ? hymns[index + 1] : undefined,
  };
}
