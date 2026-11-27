export type Resource = {
  id: string;
  name: string;
  body: string;
  tags: { label: string; accent: "pink" | "blue" }[];
  image: string;
  imageAlt: string;
};

export const resources: Resource[] = [
  {
    id: "proud-parents",
    name: "Proud Parents Singapore",
    body: "Founded by a group of queer parents, Proud Parents SG is a network of LGBTQ+ parents that supports existing and aspiring queer families in Singapore. The group aims to increase the visibility of alternative family structures, foster acceptance of different pathways to parenthood and facilitate the sharing of information and experiences among queer parents. While prioritising the privacy and anonymity of its members, they created the ‘SG Queer Families Map’ that aims to make queer families more visible.",
    tags: [{ label: "Support Group", accent: "blue" }],
    image: "/assets/pages/community-proud-parents.jpg",
    imageAlt: "Proud Parents Singapore gathering with a Pride flag",
  },
  {
    id: "oogachaga",
    name: "Oogachaga",
    body: "Established in 1999, Oogachaga is a non-profit organisation providing LGBTQ+-affirming counselling and community support in Singapore. Its services extend to individuals, couples and families navigating personal, relational and socio-cultural challenges.",
    tags: [
      { label: "Non-Profit", accent: "pink" },
      { label: "Counselling", accent: "blue" },
    ],
    image: "/assets/pages/community-oogachaga.jpg",
    imageAlt: "Oogachaga Community Services Limited logo",
  },
  {
    id: "same-but-different",
    name: "Same But Different",
    body: "Established in 2015 by a group of lawyers, Same But Different is a community-led initiative that seeks to make legal information more accessible to LGBTQ+ individuals, couples and families in Singapore. Through its legal guides and resources, the initiative helps queer families better understand their rights, navigate legal complexities and make informed decisions to safeguard their loved ones in the absence of legal recognition. Their resources include a legal guidebook and a LGBTQ+-inclusive lawyers directory.",
    tags: [{ label: "Legal Guidance", accent: "blue" }],
    image: "/assets/pages/community-same-but-different.jpg",
    imageAlt: "Same But Different legal guidebook cover",
  },
  {
    id: "pelangi",
    name: "Pelangi Pride Centre",
    body: "Established in 2003, Pelangi Pride Centre is a volunteer-run LGBTQ+ library and resource centre. They offer a collection of fiction and non-fiction books of LGBTQ+ interests including local titles.",
    tags: [
      { label: "Resource Centre", accent: "pink" },
      { label: "Library", accent: "blue" },
    ],
    image: "/assets/pages/community-pelangi.jpg",
    imageAlt: "Pelangi Pride Centre exterior",
  },
  {
    id: "prout",
    name: "Prout",
    body: "Prout is a community-driven platform for queer women that facilitates connections within Singapore’s LGBTQ+ community. Its service directory connects individuals with queer inclusive providers across healthcare, legal services, housing and employment.",
    tags: [
      { label: "Platform", accent: "pink" },
      { label: "Service Directory", accent: "blue" },
    ],
    image: "/assets/pages/community-prout.jpg",
    imageAlt: "Prout community platform branding",
  },
];
