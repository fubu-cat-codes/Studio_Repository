export type TimelineAccent = "pink" | "blue";

/** Hover scrap photo — sizes/filters match Figma WText variants */
export type TimelineScrap = {
  src: string;
  width: number;
  height: number;
  /** CSS class for Figma image filters */
  treatment: "none" | "mono" | "mono-contrast" | "repeal-a" | "repeal-b";
  /** Absolute offset within summary stage (Figma px × 0.8) */
  left?: number;
  top?: number;
};

export type TimelineEntry = {
  id: string;
  year: string | null;
  tags: { label: string; accent: TimelineAccent }[];
  title: string;
  /** Exact Figma body copy; paragraphs split on blank lines from the text node */
  paragraphs: string[];
  /** Figma text-box width × 0.8 (px) */
  bodyWidth: number;
  underlines: { text: string; accent: TimelineAccent }[];
  summary: {
    headline: string;
    /** Figma WText headline box width × 0.8 — scrap offsets relative to this */
    headlineWidth: number;
    accent: TimelineAccent;
    /** Center-align the last line so it sits between scrap photos */
    centerLastLine?: boolean;
    note?: string;
    images?: TimelineScrap[];
  };
};

export const timeline: TimelineEntry[] = [
  {
    id: "1938",
    year: "1938",
    tags: [{ label: "Basic Rights", accent: "pink" }],
    title: "Section 377A Introduced",
    bodyWidth: 408.8,
    paragraphs: [
      "Introduced under British colonial rule, Section 377A criminalised acts of “gross indecency” between men, including consensual same-sex relations.",
      "For decades, the law reinforced a climate of fear, stigma and silence for queer individuals.",
    ],
    underlines: [
      { text: "criminalised", accent: "pink" },
      { text: "reinforced a climate of fear, stigma and silence", accent: "pink" },
    ],
    summary: {
      headline: "consensual relations between gay men are illegal",
      headlineWidth: 462.4,
      accent: "pink",
      images: [
        {
          src: "/assets/timeline/1938-scrap.png",
          width: 154.4,
          height: 70.4,
          treatment: "none",
          left: 293.6,
          top: 8.8,
        },
      ],
    },
  },
  {
    id: "1961",
    year: "1961",
    tags: [{ label: "Marriage", accent: "pink" }],
    title: "Women's Charter: Section 12(1) Enacted",
    bodyWidth: 460.8,
    paragraphs: [
      "The Women’s Charter established Singapore’s framework for civil marriage.",
      "Section 12(1) states that marriages between persons who are not respectively male and female are void. This applies to marriages solemnised both in Singapore and overseas.",
    ],
    underlines: [
      {
        text: "marriages between persons who are not respectively male and female are void",
        accent: "pink",
      },
    ],
    summary: {
      headline: "marriage between\nsame-sex couples\nare void",
      headlineWidth: 446.4,
      accent: "pink",
      centerLastLine: true,
      images: [
        {
          src: "/assets/timeline/1961-a.png",
          width: 98.4,
          height: 55.2,
          treatment: "mono",
          left: 8,
          top: 135.2,
        },
        {
          src: "/assets/timeline/1961-b.png",
          width: 98.4,
          height: 55.2,
          treatment: "mono",
          left: 337.6,
          top: 135.2,
        },
      ],
    },
  },
  {
    id: "1996",
    year: "1996",
    tags: [{ label: "Marriage", accent: "blue" }],
    title: "Women's Charter: Section 12(2-3) Amended",
    bodyWidth: 467.2,
    paragraphs: [
      "In 1991, the High Court invalidated a marriage between a transgender man and a cisgender woman, creating barriers for transgender individuals seeking to marry in accordance with their gender identity.",
      "Following this ruling, the Women's Charter through\u00a0Section 12(2) and 12(3) was amended in 1996 to allow post-operative transgender individuals to marry in accordance with their legally recognised sex.",
    ],
    underlines: [
      {
        text: "allow post-operative transgender individuals to marry in accordance with their legally recognised sex.",
        accent: "blue",
      },
    ],
    summary: {
      headline: "Post-op trans* people can marry",
      headlineWidth: 485.6,
      accent: "blue",
      note: "*Only valid if the couple is heterosexual",
    },
  },
  {
    id: "2022-adoption",
    year: "2022",
    tags: [{ label: "Adoption", accent: "pink" }],
    title: "Adoption of Children Act: Section 4 Passed",
    bodyWidth: 467.2,
    paragraphs: [
      "Passed in 2022, the Adoption of Children Act restricts joint adoption applications under Section 4 to couples whose marriages are legally recognised in Singapore.",
      "This excludes queer couples from adopting children jointly.",
    ],
    underlines: [
      { text: "restricts joint adoption", accent: "pink" },
      { text: "marriages are legally recognised", accent: "pink" },
    ],
    summary: {
      headline: "QUEER COUPLES    RESTRICTED FROM ADOPTING TOGETHER",
      headlineWidth: 485.6,
      accent: "pink",
    },
  },
  {
    id: "2022-156",
    year: null,
    tags: [
      { label: "Marriage", accent: "pink" },
      { label: "Family", accent: "pink" },
    ],
    title: "Constitution of the Republic of Singapore: Article 156 Introduced",
    bodyWidth: 476.8,
    paragraphs: [
      "Introduced alongside the repeal of Section 377A, Article 156 of the\nConstitution protects the Government’s ability to define and promote\nmarriage as a union between a man and a woman.",
      "It also shields marriage-related laws and government policies based on\nthis definition from constitutional challenges, including those concerning housing, adoption and other areas of public life.",
    ],
    underlines: [
      {
        text: "define and promote marriage as a union between a man and a woman",
        accent: "pink",
      },
      {
        text: "shields marriage-related laws and government policies",
        accent: "pink",
      },
    ],
    summary: {
      headline: "reinforces the state’s narrow definition of family",
      headlineWidth: 485.6,
      accent: "pink",
      images: [
        {
          src: "/assets/timeline/156-scrap.png",
          width: 128,
          height: 72.8,
          treatment: "mono-contrast",
          left: 333.6,
          top: 32.8,
        },
      ],
    },
  },
  {
    id: "2023-repeal",
    year: "2023",
    tags: [{ label: "Basic Rights", accent: "blue" }],
    title: "Section 377A Repealed",
    bodyWidth: 440.8,
    paragraphs: [
      "The Repeal 377A Campaign was launched in 2007, gathering 8,120 signatures in an open letter to the Prime Minister.",
      "After five constitutional challenges were filed against Section 377A between 2010 and 2019, then-Prime Minister Lee Hsien Loong announced its repeal in 2022. It officially took effect on January 2023.",
    ],
    underlines: [{ text: "repeal in 2022.", accent: "blue" }],
    summary: {
      headline: "relations BETWEEN      GAY MEN NOW LEGAL",
      headlineWidth: 531.2,
      accent: "blue",
      images: [
        {
          src: "/assets/timeline/2022-repeal-a.png",
          width: 121.6,
          height: 64.8,
          treatment: "repeal-a",
          left: 53.6,
          top: -49.6,
        },
        {
          src: "/assets/timeline/2022-repeal-b.png",
          width: 136,
          height: 72,
          treatment: "repeal-b",
          left: 344.8,
          top: 121.6,
        },
      ],
    },
  },
  {
    id: "2023-health",
    year: null,
    tags: [{ label: "Parenthood", accent: "pink" }],
    title: "Healthcare Services Regulations: \nRegulation 31 Implemented",
    bodyWidth: 476.8,
    paragraphs: [
      "Introduced in 2023, the Healthcare Services (Assisted Reproduction Service) Regulations established the regulatory framework for assisted reproduction services. Elective egg freezing became available to women aged 21 to below 38 from July that year.",
      "However, only legally married couples can use the frozen eggs for procreation, excluding queer couples from accessing this pathway to parenthood.",
    ],
    underlines: [
      {
        text: "only legally married couples can use the frozen eggs",
        accent: "pink",
      },
    ],
    summary: {
      headline: "QUEER women BARRED from REPRODUCTIVE ASSISTANCE",
      headlineWidth: 517.6,
      accent: "pink",
    },
  },
];

export const schemeRows = [
  {
    scheme: "Baby Bonus",
    detail:
      "$11,000 for the first and second child; $13,000 for subsequent children under the existing scheme.",
    answer:
      "No. Parents in non-recognised marriages are excluded from the cash gift under the existing eligibility framework.",
  },
  {
    scheme: "Working Mother's Child Relief (WMCR)",
    detail:
      "Annual tax relief of $8,000, $10,000 or $12,000 depending on birth order, for qualifying children born from 2024.",
    answer: "No. Excludes mothers who have never been legally married",
  },
  {
    scheme: "Working Mother's Child Relief (WMCR)",
    detail:
      "Annual tax relief of $8,000, $10,000 or $12,000 depending on birth order, for qualifying children born from 2024.",
    answer: "No. Excludes mothers who have never been legally married",
  },
  {
    scheme: "Parenthood Tax Rebate (PTR)",
    detail:
      "$5,000 for the first child, $10,000 for the second and $20,000 for each subsequent child.",
    answer: "No. Not extended to single unwed parents.",
  },
  {
    scheme: "HDB family-based housing schemes",
    detail:
      "Access to subsidised public housing, family-based housing grants and priority allocation.",
    answer:
      "No. Queer couples cannot apply together as a married family nucleus. Individual parents may qualify through other Singles Schemes.",
  },
];
