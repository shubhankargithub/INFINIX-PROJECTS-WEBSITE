import { getAsset, type AssetId, type ProjectAsset } from "@/lib/assets";

export type Fact = {
  label: string;
  /** null = not verified; render as "Pending confirmation" rather than inventing. */
  value: string | null;
  note?: string;
};

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  locality: string;
  city: string;
  index: string;
  heroAsset: AssetId;
  gallery: AssetId[];
  rendering?: AssetId;
  summary: string;
  intro: string[];
  source: { platform: string; label: string; href: string };
  facts: Fact[];
  /** Schematic map position (0-100), not a geographic coordinate. */
  map: { x: number; y: number };
  /** Verified coordinates only. Currently available for Palladium only. */
  coordinates?: { lat: number; lng: number };
};

export const projects: Project[] = [
  {
    slug: "infinix-square",
    name: "Infinix Square",
    shortName: "Square",
    locality: "HAL Industrial Estate",
    city: "Bengaluru",
    index: "01",
    heroAsset: "sq-01",
    gallery: ["sq-01", "sq-02", "sq-03"],
    summary:
      "A serviced-office address within the established HAL Industrial Estate corridor in east Bengaluru.",
    intro: [
      "Infinix Square sits inside HAL Industrial Estate, a long-established commercial and industrial district in the east of the city.",
      "The address is presented here as a managed, ready-to-occupy workspace. Interior imagery currently documents serviced-office accommodation rather than the building exterior.",
      "Detailed specifications, floor plates and occupancy terms are pending client confirmation and are intentionally not stated on this site.",
    ],
    source: {
      platform: "Office Hub",
      label: "150-person private office listing, HAL Industrial Estate",
      href: "https://www.office-hub.com/in/listings/150-person-private-office-b-4-b-5-b-6-hal-industrial-estate-hal-gb-quarters-vibhutipura-bengaluru-karnataka-560037-a0tQg00000cpQfOIAU",
    },
    facts: [
      { label: "Address", value: "HAL Industrial Estate, Bengaluru", note: "As listed by Office Hub" },
      { label: "City", value: "Bengaluru, Karnataka" },
      { label: "Listed use", value: "Private / serviced office", note: "150-person listing" },
      { label: "Operator", value: null },
      { label: "Floor area", value: null },
      { label: "Occupancy", value: null },
    ],
    map: { x: 63, y: 52 },
  },
  {
    slug: "infinix-pearl",
    name: "Infinix Pearl",
    shortName: "Pearl",
    locality: "Koramangala",
    city: "Bengaluru",
    index: "02",
    heroAsset: "pe-01",
    gallery: ["pe-01"],
    summary:
      "A commercial address in Koramangala, one of south-east Bengaluru's most connected office districts.",
    intro: [
      "Infinix Pearl is located in Koramangala, a established commercial neighbourhood with direct access to the city's southern employment corridors.",
      "Current imagery documents the exterior facade. The Toshiba signage visible in the photograph is part of the existing streetscape, not a statement about tenancy.",
      "Interior documentation and full-resolution exterior photography are still required before this project can be presented in full.",
    ],
    source: {
      platform: "myHQ",
      label: "Office space listing, Infinix Pearl Koramangala",
      href: "https://myhq.in/office-space-for-rent/infinix-pearl-koramangala",
    },
    facts: [
      { label: "Address", value: "Koramangala, Bengaluru", note: "Locality-level only" },
      { label: "City", value: "Bengaluru, Karnataka" },
      { label: "Listed use", value: "Office space", note: "As listed by myHQ" },
      { label: "Operator", value: null },
      { label: "Floor area", value: null },
      { label: "Occupancy", value: null },
    ],
    map: { x: 46, y: 68 },
  },
  {
    slug: "infinix-palladium",
    name: "Infinix Palladium",
    shortName: "Palladium",
    locality: "Whitefield",
    city: "Bengaluru",
    index: "03",
    heroAsset: "pa-01",
    gallery: ["pa-01", "pa-02", "pa-03", "pa-04", "pa-05", "pa-06", "pa-07"],
    rendering: "pa-08",
    summary:
      "A flexible-workspace address on Whitefield Main Road, within Bengaluru's eastern employment corridor.",
    intro: [
      "Infinix Palladium occupies a ground-floor address on Whitefield Main Road, in the Dyavasandra Industrial Area at the edge of Whitefield.",
      "The space is presented as a flexible workspace, with reception, lobby and workspace interiors documented in the current gallery.",
      "One architectural exterior rendering accompanies the interiors. It is illustrative and is not presented as a photograph of a completed building.",
    ],
    source: {
      platform: "WeWork India",
      label: "WeWork Infinix Palladium, Whitefield",
      href: "https://wework.co.in/bangalore/whitefield/infinix-palladium/",
    },
    facts: [
      {
        label: "Address",
        value:
          "Ground floor, 28/1, Whitefield Main Road, Dyavasandra Industrial Area, II Phase, Krishnarajapura Hobli, Bengaluru 560048",
        note: "As published by WeWork India",
      },
      { label: "City", value: "Bengaluru, Karnataka" },
      { label: "Listed use", value: "Flexible workspace", note: "As listed by WeWork India" },
      { label: "Operator", value: "WeWork India", note: "Per official property page" },
      { label: "Floor area", value: null },
      { label: "Occupancy", value: null },
    ],
    map: { x: 82, y: 42 },
    coordinates: { lat: 12.997955535114812, lng: 77.68973983130005 },
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getProjectAssets = (project: Project): ProjectAsset[] =>
  project.gallery.map((id) => getAsset(id));

export const getRendering = (project: Project): ProjectAsset | undefined =>
  project.rendering ? getAsset(project.rendering) : undefined;

export const getAdjacentProject = (slug: string): Project => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
