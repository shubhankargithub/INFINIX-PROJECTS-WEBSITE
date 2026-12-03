export type AssetCategory =
  | "Exterior photograph"
  | "Interior photograph"
  | "Office/workspace photograph"
  | "Architectural rendering";

export const RIGHTS_STATUS = "HOLD" as const;

export type ProjectAsset = {
  id: string;
  /** Canonical site-ready file. No duplicates exist on disk. */
  src: string;
  avif: string;
  width: number;
  height: number;
  category: AssetCategory;
  alt: string;
  isRendering: boolean;
  /** Why the asset is not cleared for publication. */
  rights: typeof RIGHTS_STATUS;
  reviewNote: string;
};

const P = "/assets/projects";

export const projectAssets = {
  "sq-01": {
    id: "sq-01",
    src: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-01.webp`,
    avif: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-01.avif`,
    width: 1600,
    height: 720,
    category: "Office/workspace photograph",
    alt: "Serviced-office workspace interior at Infinix Square, HAL Industrial Estate, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Serviced-office interior confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "sq-02": {
    id: "sq-02",
    src: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-02.webp`,
    avif: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-02.avif`,
    width: 700,
    height: 360,
    category: "Office/workspace photograph",
    alt: "Serviced-office interior detail at Infinix Square, HAL Industrial Estate, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Serviced-office interior confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "sq-03": {
    id: "sq-03",
    src: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-03.webp`,
    avif: `${P}/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-03.avif`,
    width: 700,
    height: 360,
    category: "Office/workspace photograph",
    alt: "Serviced-office interior at Infinix Square, HAL Industrial Estate, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Serviced-office interior confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pe-01": {
    id: "pe-01",
    src: `${P}/infinix-pearl/exterior/infinix-pearl-exterior-koramangala-facade-01.webp`,
    avif: `${P}/infinix-pearl/exterior/infinix-pearl-exterior-koramangala-facade-01.avif`,
    width: 1920,
    height: 1162,
    category: "Exterior photograph",
    alt: "Exterior facade with Toshiba signage at Infinix Pearl, Koramangala, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Exterior facade confirmed by visual review. Full-resolution and exact-facade identity pending.",
  },
  "pa-01": {
    id: "pa-01",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-reception-lobby-01.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-reception-lobby-01.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Reception and lobby interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Reception/lobby confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-02": {
    id: "pa-02",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-02.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-02.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-03": {
    id: "pa-03",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-03.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-03.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-04": {
    id: "pa-04",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-04.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-04.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-05": {
    id: "pa-05",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-05.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-05.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-06": {
    id: "pa-06",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-06.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-06.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-07": {
    id: "pa-07",
    src: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-07.webp`,
    avif: `${P}/infinix-palladium/interiors/infinix-palladium-interior-wework-facility-07.avif`,
    width: 943,
    height: 494,
    category: "Interior photograph",
    alt: "Workspace interior at Infinix Palladium, Whitefield, Bengaluru.",
    isRendering: false,
    rights: RIGHTS_STATUS,
    reviewNote: "Interior/workspace confirmed by visual review. Property identity and rights unconfirmed.",
  },
  "pa-08": {
    id: "pa-08",
    src: `${P}/infinix-palladium/renders/infinix-palladium-rendering-exterior-01.webp`,
    avif: `${P}/infinix-palladium/renders/infinix-palladium-rendering-exterior-01.avif`,
    width: 1305,
    height: 675,
    category: "Architectural rendering",
    alt: "Architectural exterior rendering associated with Infinix Palladium. Illustrative, not a photograph of a completed building.",
    isRendering: true,
    rights: RIGHTS_STATUS,
    reviewNote: "Rendering confirmed by visual review; exact project association and rights unconfirmed.",
  },
} as const satisfies Record<string, ProjectAsset>;

export type AssetId = keyof typeof projectAssets;

export const getAsset = (id: AssetId): ProjectAsset => projectAssets[id];
