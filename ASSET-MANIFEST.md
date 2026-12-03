# INFINIX — Asset Manifest

Single source of truth for every media asset used by the INFINIX Projects website.
Keep this file in sync whenever an asset is added, replaced, or removed.

---

## 1. Directory Structure

```
public/
└── assets/
    ├── brand/
    │   ├── logo/
    │   ├── icons/
    │   └── backgrounds/
    ├── projects/
    │   ├── infinix-square/
    │   │   ├── exterior/
    │   │   ├── interiors/
    │   │   └── gallery/
    │   ├── infinix-pearl/
    │   │   ├── exterior/
    │   │   ├── interiors/
    │   │   └── gallery/
    │   └── infinix-palladium/
    │       ├── exterior/
    │       ├── interiors/
    │       ├── gallery/
    │       └── renders/
    ├── common/
    │   ├── architecture/
    │   ├── city/
    │   └── textures/
    └── videos/
```

---

## 2. Naming Convention

```
<project>-<category>-<subject>-<variant>.<ext>
```

- lowercase, hyphen-separated, no spaces
- `variant` = `01`, `02`, … for sequences; `-2x` / `-3x` for density
- examples: `infinix-square-exterior-01.webp`, `infinix-palladium-render-hero-2x.avif`

---

<!-- BEGIN ASSET INVENTORY -->
## 3. Collected Asset Inventory (Phase 2 — post visual review)

_Generated 2026-12-02. Visual classification reviewed by the client on 2026-12-02. Source, identity, permission, and approval are tracked separately and are **not** implied by visual review._

### 3.1 Technical record

| File (site-ready) | Project | Category | Source URL | Original dimensions | Original format | Output |
| --- | --- | --- | --- | --- | --- | --- |
| `infinix-palladium-interior-reception-lobby-01.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/1-4b55ca56/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-02.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/2-f6d349bd/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-03.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/3-66327aa0/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-04.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/4-b0f11eb5/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-05.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/5-217fbd2a/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-06.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/6-a2ddc151/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-interior-wework-facility-07.webp` | Infinix Palladium | Interior photograph | [source](https://d15ity06jx8bil.cloudfront.net/media/7-17a5f83e/v1/943.webp) | 943x494 | WEBP | 943x494 WebP+AVIF |
| `infinix-palladium-rendering-exterior-01.webp` | Infinix Palladium | Architectural rendering | [source](https://www.winmarkprojects.com/assets/images/blog/infiniximage.jpg) | 1305x675 | JPEG | 1305x675 WebP+AVIF |
| `infinix-pearl-exterior-koramangala-facade-01.webp` | Infinix Pearl | Exterior photograph | [source](https://res.cloudinary.com/myhq/image/upload/q_auto/w_1920/f_auto/workspaces/infinix-pearl-koramangala/commercial-leasing/yx7bss.jpg) | 1920x1162 | WEBP | 1920x1162 WebP+AVIF |
| `infinix-square-workspace-serviced-office-classic-01.webp` *(gallery → this file)* | Infinix Square | Office/workspace photograph | [source](https://ik.imagekit.io/officehub/tr:w-1600,h-720,fo-auto/https://officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-(Classic)-Karnataka-Bengaluru-B-4-B-5--2024-02-19-2.webp) | 1600x720 | WEBP | 1600x720 WebP+AVIF |
| `infinix-square-workspace-serviced-office-classic-02.webp` *(gallery → this file)* | Infinix Square | Office/workspace photograph | [source](https://ik.imagekit.io/officehub/tr:w-700,h-360,fo-auto/https://officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-(Classic)-Karnataka-Bengaluru-B-4-B-5--2024-02-19-4.webp) | 700x360 | WEBP | 700x360 WebP+AVIF |
| `infinix-square-workspace-serviced-office-classic-03.webp` *(gallery → this file)* | Infinix Square | Office/workspace photograph | [source](https://ik.imagekit.io/officehub/tr:w-700,h-360,fo-auto/https://officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-(Classic)-Karnataka-Bengaluru-B-4-B-5--2024-02-19-5.webp) | 700x360 | WEBP | 700x360 WebP+AVIF |

**Archived originals:** `_source/originals/<project>/<id>-<name>.<ext>` — never overwritten or modified. SHA-256 hashes in `_source/download-log.json`.

**Infinix Palladium**

| File | 1. Source verification | 2. Visual classification | 3. Property identity | 4. Commercial usage | 5. Publication approval |
| --- | --- | --- | --- | --- | --- |
| `infinix-palladium-interior-reception-lobby-01.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior — reception / lobby — visually reviewed 2026-12-02. Corrected after client review: interior reception/lobby, not an exterior. Previously mislabelled as a possible hero exterior. | Probable — primary image of the official WeWork Infinix Palladium page. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-02.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-03.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-04.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-05.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-06.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-interior-wework-facility-07.webp` | Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`. | ✅ Interior / workspace facility — visually reviewed 2026-12-02. | Probable — WeWork Infinix Palladium gallery image. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-palladium-rendering-exterior-01.webp` | Reachable — HTTP 200. Served from winmarkprojects.com; only alt text is `Images`. | ✅ Architectural exterior rendering — visually reviewed 2026-12-02. Kept in renders/, separate from photographs. | Unconfirmed — Winmark page does not state that this visual depicts Infinix Palladium or its exact elevation. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |

**Infinix Pearl**

| File | 1. Source verification | 2. Visual classification | 3. Property identity | 4. Commercial usage | 5. Publication approval |
| --- | --- | --- | --- | --- | --- |
| `infinix-pearl-exterior-koramangala-facade-01.webp` | Reachable — HTTP 200. Served from myHQ's Cloudinary CDN; path is property-scoped (`workspaces/infinix-pearl-koramangala/commercial-leasing`). | ✅ Exterior facade with Toshiba signage — visually reviewed 2026-12-02. Full-resolution and exact-facade identity verification outstanding. | Probable — property-scoped myHQ path and Toshiba signage support the match, but exact facade and full-resolution provenance still require confirmation. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |

**Infinix Square**

| File | 1. Source verification | 2. Visual classification | 3. Property identity | 4. Commercial usage | 5. Publication approval |
| --- | --- | --- | --- | --- | --- |
| `infinix-square-workspace-serviced-office-classic-01.webp` | Reachable — HTTP 200 (after decoding the ImageKit transform; supplied encoded form returned 404). Served from Office Hub's ImageKit/S3 CDN. | ✅ Serviced-office interior — visually reviewed 2026-12-02. Retained in interiors/ and the gallery set; not an exterior photograph. | Unconfirmed — Office Hub lists a 150-person private/serviced office at HAL Industrial Estate; images are not tied to a specific unit, floor, or address. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-square-workspace-serviced-office-classic-02.webp` | Reachable — HTTP 200 (after decoding the ImageKit transform; supplied encoded form returned 404). Served from Office Hub's ImageKit/S3 CDN. | ✅ Serviced-office interior — visually reviewed 2026-12-02. | Unconfirmed — same listing/series as sq-01; no unit-level identification. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |
| `infinix-square-workspace-serviced-office-classic-03.webp` | Reachable — HTTP 200 (after decoding the ImageKit transform; supplied encoded form returned 404). Served from Office Hub's ImageKit/S3 CDN. | ✅ Serviced-office interior — visually reviewed 2026-12-02. | Unconfirmed — same listing/series as sq-01; no unit-level identification. | ⚠ Not granted — written permission required | 🛑 HOLD — not approved for publication |

### 3.2 Status field definitions

| # | Field | Meaning |
| --- | --- | --- |
| 1 | Source verification | The URL resolved and the image is served by the named platform/CDN. Confirms provenance of the file, **not** ownership. |
| 2 | Visual classification | What the image depicts, confirmed by client visual review on 2026-12-02. |
| 3 | Property identity | Whether the image is confirmed to show the named property. `Probable` = supporting evidence only; `Unconfirmed` = no unit/facade-level proof. |
| 4 | Commercial usage permission | Whether a licence or written permission exists for commercial publication. Currently **none** for all assets. |
| 5 | Publication approval | Final gate. All assets are **HOLD** until fields 3 and 4 are resolved and signed off. |

### 3.3 URL repairs (not new sources)

| ID | URL as supplied | Result |
| --- | --- | --- |
| `sq-01` | https://ik.imagekit.io/officehub/tr%3Aw-1600%2Ch-720%2Cfo-auto/https%3A/officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-%28Classic%29-Karnataka-Bengaluru-B-4-B-5--2024-02-19-2.webp | 404 in supplied encoded form; decoded variant used |
| `sq-02` | https://ik.imagekit.io/officehub/tr%3Aw-700%2Ch-360%2Cfo-auto/https%3A/officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-%28Classic%29-Karnataka-Bengaluru-B-4-B-5--2024-02-19-4.webp | 404 in supplied encoded form; decoded variant used |
| `sq-03` | https://ik.imagekit.io/officehub/tr%3Aw-700%2Ch-360%2Cfo-auto/https%3A/officehub.s3.amazonaws.com/Assets/images/55904/Serviced-Office-%28Classic%29-Karnataka-Bengaluru-B-4-B-5--2024-02-19-5.webp | 404 in supplied encoded form; decoded variant used |

### 3.4 Source pages not fetchable by automation

| Project | Page | URL | Result |
| --- | --- | --- | --- |
| Infinix Square | Office Hub listing | https://www.office-hub.com/in/listings/150-person-private-office-b-4-b-5-b-6-hal-industrial-estate-hal-gb-quarters-vibhutipura-bengaluru-karnataka-560037-a0tQg00000cpQfOIAU | HTTP 429 |
| Infinix Pearl | myHQ listing | https://myhq.in/office-space-for-rent/infinix-pearl-koramangala | HTTP 403 |

### 3.5 Counts

| Project | Assets | Exterior photo | Interior photo | Office/workspace | Rendering |
| --- | --- | --- | --- | --- | --- |
| Infinix Square | 3 | 0 | 0 | 3 | 0 |
| Infinix Pearl | 1 | 1 | 0 | 0 | 0 |
| Infinix Palladium | 8 | 0 | 7 | 0 | 1 |

### 3.6 Gallery mapping (virtual — no duplicate files)

The `gallery/` folder is reserved for future assets and currently holds no image files. The Infinix Square gallery is expressed as references to the canonical files in `interiors/`; the website's image config should point at these paths.

| Gallery slot | Canonical file (no copy) | Formats |
| --- | --- | --- |
| Square gallery 01 | `public/assets/projects/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-01.webp` | WebP + AVIF (same basename) |
| Square gallery 02 | `public/assets/projects/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-02.webp` | WebP + AVIF (same basename) |
| Square gallery 03 | `public/assets/projects/infinix-square/interiors/infinix-square-workspace-serviced-office-classic-03.webp` | WebP + AVIF (same basename) |

### 3.7 Licensing

All 12 assets remain **UNCONFIRMED** for commercial use. Visual review does not transfer rights. None of the supplied sources carried a licence, credit line, or reuse grant.

- **Infinix Square:** UNCONFIRMED. Office Hub ImageKit/S3 CDN. No licence, credit, or reuse grant located. Written permission from Office Hub / the workspace operator required before commercial publication.
- **Infinix Pearl:** UNCONFIRMED. myHQ Cloudinary CDN. No licence or reuse grant located. Written permission from myHQ required before commercial publication.
- **Infinix Palladium:** UNCONFIRMED. Depends on the asset: WeWork India CloudFront (pa-01–07) or winmarkprojects.com (pa-08). No licence or reuse grant located; standard copyright applies.

### 3.8 Outstanding actions

1. Obtain written commercial-use permission from Office Hub, myHQ, WeWork India, and Winmark Projects.
2. Confirm exact property identity for Infinix Square (unit/floor) and Palladium assets (official page is strong but not unit-level).
3. Verify Pearl at full resolution and confirm the facade/signage match.
4. Confirm whether the Winmark visual is an actual Infinix Palladium rendering and obtain the attribution/rights.
5. Commission missing photography (see Phase 2 report): Square exterior + reception, Pearl interiors + second angle, Palladium exterior + signage.

<!-- END ASSET INVENTORY -->

## 4. Brand Assets

| Path | Description | Formats | Status |
| --- | --- | --- | --- |
| `brand/logo/` | Primary logo, monochrome lockup, favicon | SVG, PNG | ⬜ Pending |
| `brand/icons/` | UI and feature icons | SVG | ⬜ Pending |
| `brand/backgrounds/` | Section and hero backdrops | WebP, AVIF | ⬜ Pending |

---

## 5. Project Assets

### 5.1 Infinix Square

| Folder | Contents | Count | Status |
| --- | --- | --- | --- |
| `projects/infinix-square/exterior/` | Building exteriors | — | ⬜ Pending |
| `projects/infinix-square/interiors/` | Interior spaces | — | ⬜ Pending |
| `projects/infinix-square/gallery/` | Curated gallery set | — | ⬜ Pending |

### 5.2 Infinix Pearl

| Folder | Contents | Count | Status |
| --- | --- | --- | --- |
| `projects/infinix-pearl/exterior/` | Building exteriors | — | ⬜ Pending |
| `projects/infinix-pearl/interiors/` | Interior spaces | — | ⬜ Pending |
| `projects/infinix-pearl/gallery/` | Curated gallery set | — | ⬜ Pending |

### 5.3 Infinix Palladium

| Folder | Contents | Count | Status |
| --- | --- | --- | --- |
| `projects/infinix-palladium/exterior/` | Building exteriors | — | ⬜ Pending |
| `projects/infinix-palladium/interiors/` | Interior spaces | — | ⬜ Pending |
| `projects/infinix-palladium/gallery/` | Curated gallery set | — | ⬜ Pending |
| `projects/infinix-palladium/renders/` | Architectural renders | — | ⬜ Pending |

---

## 6. Shared Assets

| Folder | Contents | Status |
| --- | --- | --- |
| `common/architecture/` | Reusable architectural imagery | ⬜ Pending |
| `common/city/` | City / skyline imagery | ⬜ Pending |
| `common/textures/` | Seamless surface textures | ⬜ Pending |
| `videos/` | Hero loops and project films | ⬜ Pending |

---

## 7. Technical Specifications

| Asset type | Recommended format | Max size | Notes |
| --- | --- | --- | --- |
| Photos / renders | AVIF (fallback WebP) | 400 KB | 1x + 2x, max 2560px wide |
| Gallery images | WebP | 300 KB | Lazy-load below the fold |
| Logo | SVG | 20 KB | Also ship PNG fallback |
| Icons | SVG sprite | 50 KB total | Use `currentColor` |
| Backgrounds | AVIF | 500 KB | Art-directed mobile variant |
| Video | MP4 (H.264) + WebM | 8 MB | Muted, looped, `playsinline` |

---

## 8. Status Legend

| Symbol | Meaning |
| --- | --- |
| ⬜ Pending | Slot reserved, asset not yet supplied |
| 🟨 In review | Asset uploaded, awaiting sign-off |
| 🟩 Approved | Final asset in place and optimized |
| 🟥 Replace | Asset flagged for replacement |

---

_Last updated: 2026-12-02_
