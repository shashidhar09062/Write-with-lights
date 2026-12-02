import { ORIGINAL_FILE_STATS } from "./image-stats";

export type PhotoCategory =
  | "wedding"
  | "pre-weddings"
  | "portrait"
  | "fashion"
  | "event"
  | "founder"
  | "academy";

export interface PhotoMeta {
  /** Unique identifier, identical to the original's path inside /photos. */
  identifier: string;
  /** Original file location, never modified or overwritten. */
  originalLocation: string;
  /** Public path served from /public/photos/<category>/<file>. */
  src: string;
  /** Original dimensions retained for layout; web derivatives keep the same ratio. */
  alt: string;
  /** Visual subject description (also used as the accessible image description). */
  subject: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: "landscape" | "portrait" | "square";
  fileSizeBytes: number;
  categories: PhotoCategory[];
  intendedPlacement: string[];
  selectionStatus: "included" | "excluded";
  featured?: boolean;
  hero?: boolean;
}

export interface PhotoCategoryData {
  slug: string;
  label: string;
  tagline: string;
  photos: PhotoMeta[];
}

/** Category identifier → original folder name in /photos. */
const PHOTO_DIRS: Record<PhotoCategory, string> = {
  wedding: "weddings",
  "pre-weddings": "pre-weddings",
  portrait: "portraits",
  fashion: "fashion",
  event: "events",
  founder: "founder",
  academy: "academy",
};

const p = (
  category: PhotoCategory,
  filename: string,
  alt: string,
  width: number,
  height: number,
  extra: Partial<PhotoMeta> = {},
): PhotoMeta => {
  const folder = PHOTO_DIRS[category];
  const identifier = `${folder}/${filename}`;
  // Static asset URL for the generated display WebP; originals stay in /photos.
  const src = `/photos/${identifier.replace(/\.[^.]+$/, "")}.webp`;
  const stat = ORIGINAL_FILE_STATS[identifier];
  const resolvedWidth = stat?.width ?? width;
  const resolvedHeight = stat?.height ?? height;
  const isHero = Boolean(extra.hero);
  const isFeatured = Boolean(extra.featured);
  const placement =
    extra.intendedPlacement ??
    (category === "founder"
      ? ["founder section", "about page"]
      : category === "academy"
        ? ["academy illustrations", "course pages"]
        : [
            ...(isHero ? ["cinematic hero"] : []),
            ...(isFeatured ? ["selected work", "featured collections"] : []),
            "category gallery",
            "service previews",
          ]);

  return {
    identifier,
    originalLocation: `photos/${identifier}`,
    src,
    alt,
    subject: extra.subject ?? alt,
    width: resolvedWidth,
    height: resolvedHeight,
    aspectRatio: Number((resolvedWidth / resolvedHeight).toFixed(3)),
    orientation:
      resolvedWidth > resolvedHeight
        ? "landscape"
        : resolvedHeight > resolvedWidth
          ? "portrait"
          : "square",
    fileSizeBytes: stat?.bytes ?? 0,
    categories: [category, ...(extra.categories ?? [])],
    intendedPlacement: placement,
    selectionStatus: "included",
    featured: extra.featured,
    hero: extra.hero,
  };
};

export const photos: Record<string, PhotoMeta> = {
  // Founder
  "founder/WhatsApp Image 2026-11-21 at 6.05.33 PM.jpeg": p(
    "founder",
    "WhatsApp Image 2026-11-21 at 6.05.33 PM.jpeg",
    "Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, at the coast at sunset",
    1073,
    1407,
  ),
  "founder/WhatsApp Image 2026-11-21 at 6.05.34 PM.jpeg": p(
    "founder",
    "WhatsApp Image 2026-11-21 at 6.05.34 PM.jpeg",
    "Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, on the beach at sunset",
    1080,
    1171,
  ),
  "founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg": p(
    "founder",
    "WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg",
    "Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, walking through a misty field with a camera",
    708,
    1258,
    { featured: true },
  ),
  "founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (1).jpeg": p(
    "founder",
    "WhatsApp Image 2026-11-21 at 6.05.34 PM (1).jpeg",
    "Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, holding a camera",
    963,
    1316,
  ),
  "founder/WhatsApp Image 2026-11-21 at 6.05.35 PM.jpeg": p(
    "founder",
    "WhatsApp Image 2026-11-21 at 6.05.35 PM.jpeg",
    "Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, photographed with a camera",
    1080,
    1213,
  ),

  // Photography — weddings
  "weddings/IMG_2679.JPG.jpeg": p(
    "wedding",
    "IMG_2679.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    4672,
    7008,
  ),
  "weddings/IMG_2682.JPG.jpeg": p(
    "wedding",
    "IMG_2682.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    7008,
    4672,
  ),
  "weddings/IMG_2684.JPG.jpeg": p(
    "wedding",
    "IMG_2684.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    4672,
    7008,
  ),
  "weddings/IMG_3001.JPG.jpeg": p(
    "wedding",
    "IMG_3001.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    2352,
    3528,
  ),
  "weddings/IMG_3176.JPG.jpeg": p(
    "wedding",
    "IMG_3176.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    4233,
    6349,
  ),
  "weddings/IMG_3177.JPG.jpeg": p(
    "wedding",
    "IMG_3177.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
    { featured: true },
  ),
  "weddings/IMG_3178.JPG.jpeg": p(
    "wedding",
    "IMG_3178.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5547,
    8321,
  ),
  "weddings/IMG_3181.JPG.jpeg": p(
    "wedding",
    "IMG_3181.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    2369,
    4524,
  ),
  "weddings/IMG_3183.JPG.jpeg": p(
    "wedding",
    "IMG_3183.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "weddings/IMG_3184.JPG.jpeg": p(
    "wedding",
    "IMG_3184.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5521,
    8282,
  ),
  "weddings/IMG_3186.JPG.jpeg": p(
    "wedding",
    "IMG_3186.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "weddings/IMG_3188.JPG.jpeg": p(
    "wedding",
    "IMG_3188.JPG.jpeg",
    "Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5648,
    8472,
  ),

  // Photography — pre-weddings
  "pre-weddings/IMG_1739.JPG.jpeg": p(
    "pre-weddings",
    "IMG_1739.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "pre-weddings/IMG_1740.JPG.jpeg": p(
    "pre-weddings",
    "IMG_1740.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5648,
    8472,
  ),
  "pre-weddings/IMG_2193.JPG.jpeg": p(
    "pre-weddings",
    "IMG_2193.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "pre-weddings/IMG_2994.JPG.jpeg": p(
    "pre-weddings",
    "IMG_2994.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "pre-weddings/IMG_2996.JPG.jpeg": p(
    "pre-weddings",
    "IMG_2996.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
    { featured: true },
  ),
  "pre-weddings/IMG_2998.JPG.jpeg": p(
    "pre-weddings",
    "IMG_2998.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
    { hero: true, featured: true },
  ),
  "pre-weddings/IMG_3002.JPG.jpeg": p(
    "pre-weddings",
    "IMG_3002.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5733,
    8600,
  ),
  "pre-weddings/IMG_3003.JPG.jpeg": p(
    "pre-weddings",
    "IMG_3003.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "pre-weddings/IMG_3005.JPG.jpeg": p(
    "pre-weddings",
    "IMG_3005.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    1688,
    2532,
  ),
  "pre-weddings/IMG_3007.JPG.jpeg": p(
    "pre-weddings",
    "IMG_3007.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    3039,
    4558,
  ),
  "pre-weddings/IMG_3009.JPG.jpeg": p(
    "pre-weddings",
    "IMG_3009.JPG.jpeg",
    "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    3112,
    4668,
  ),

  // Photography — portraits
  "portraits/0049F3D2-3C25-4AA8-92E9-B12F50773B58.JPG.jpeg": p(
    "portrait",
    "0049F3D2-3C25-4AA8-92E9-B12F50773B58.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "portraits/04775EE5-6430-4AD2-B0BD-194A489BACA3.JPG.jpeg": p(
    "portrait",
    "04775EE5-6430-4AD2-B0BD-194A489BACA3.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    4160,
    3120,
  ),
  "portraits/0663608A-FE82-41FA-A319-0AFA10F7BB86.JPG.jpeg": p(
    "portrait",
    "0663608A-FE82-41FA-A319-0AFA10F7BB86.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    7055,
    4703,
  ),
  "portraits/0C291B95-747E-4501-B962-2B763FE810B8.JPG.jpeg": p(
    "portrait",
    "0C291B95-747E-4501-B962-2B763FE810B8.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "portraits/3F43709D-DAC1-4CA6-8F90-E8DCE25031D2.JPG.jpeg": p(
    "portrait",
    "3F43709D-DAC1-4CA6-8F90-E8DCE25031D2.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "portraits/5B73A2FE-5E96-4DF1-98C5-8611B40088EB.PNG": p(
    "portrait",
    "5B73A2FE-5E96-4DF1-98C5-8611B40088EB.PNG",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    1080,
    1350,
  ),
  "portraits/82289514-760D-4B52-9BD4-863FD1233C02.JPG.jpeg": p(
    "portrait",
    "82289514-760D-4B52-9BD4-863FD1233C02.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "portraits/A77B907B-AAE4-48FD-ACCF-5B1D94385117.JPG.jpeg": p(
    "portrait",
    "A77B907B-AAE4-48FD-ACCF-5B1D94385117.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    2492,
    3738,
  ),
  "portraits/BD4A684E-ABA1-411E-B22C-8A12EEF23EB2.JPG.jpeg": p(
    "portrait",
    "BD4A684E-ABA1-411E-B22C-8A12EEF23EB2.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    4265,
    6398,
  ),
  "portraits/D2CB4E04-979C-48D9-A33B-FAB19E75E22F.JPG.jpeg": p(
    "portrait",
    "D2CB4E04-979C-48D9-A33B-FAB19E75E22F.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    4893,
    7340,
  ),
  "portraits/DFE35983-C8F7-4A20-825E-E0C5EAC5CA1C.JPG.jpeg": p(
    "portrait",
    "DFE35983-C8F7-4A20-825E-E0C5EAC5CA1C.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5663,
    8495,
  ),
  "portraits/EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.jpeg": p(
    "portrait",
    "EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
    { featured: true },
  ),
  "portraits/IMG_0534.JPG.jpeg": p(
    "portrait",
    "IMG_0534.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    4968,
    7452,
  ),
  "portraits/IMG_0535.JPG.jpeg": p(
    "portrait",
    "IMG_0535.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "portraits/IMG_0552.JPEG": p(
    "portrait",
    "IMG_0552.JPEG",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    3375,
    6000,
  ),
  "portraits/IMG_2236.JPG.jpeg": p(
    "portrait",
    "IMG_2236.JPG.jpeg",
    "Cinematic individual portrait captured in dramatic light by WRITE WITH LIGHT Photography",
    2022,
    1059,
  ),

  // Photography — fashion
  "fashion/IMG_0069.JPG.jpeg": p(
    "fashion",
    "IMG_0069.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    4087,
    6131,
  ),
  "fashion/IMG_0070.JPG.jpeg": p(
    "fashion",
    "IMG_0070.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_0074.JPG.jpeg": p(
    "fashion",
    "IMG_0074.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5437,
    8156,
  ),
  "fashion/IMG_0075.JPG.jpeg": p(
    "fashion",
    "IMG_0075.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2518.JPG.jpeg": p(
    "fashion",
    "IMG_2518.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5373,
    8060,
  ),
  "fashion/IMG_2537.JPG.jpeg": p(
    "fashion",
    "IMG_2537.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2539.JPG.jpeg": p(
    "fashion",
    "IMG_2539.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5487,
    8231,
  ),
  "fashion/IMG_2610.JPG.jpeg": p(
    "fashion",
    "IMG_2610.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5645,
    8468,
  ),
  "fashion/IMG_2616.JPG.jpeg": p(
    "fashion",
    "IMG_2616.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2618.JPG.jpeg": p(
    "fashion",
    "IMG_2618.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2623.JPG.jpeg": p(
    "fashion",
    "IMG_2623.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2624.JPG.jpeg": p(
    "fashion",
    "IMG_2624.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5760,
    8640,
  ),
  "fashion/IMG_2628.JPG.jpeg": p(
    "fashion",
    "IMG_2628.JPG.jpeg",
    "Cinematic fashion editorial photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    5514,
    8271,
  ),

  // Photography — events
  "events/IMG_2689.JPG.jpeg": p(
    "event",
    "IMG_2689.JPG.jpeg",
    "Cinematic event photograph captured in dramatic light by WRITE WITH LIGHT Photography",
    8640,
    5760,
  ),

  // Academy — AI-generated illustrative visuals
  "academy/Cinematic Studio Portrait Workshop-2.png": p(
    "academy",
    "Cinematic Studio Portrait Workshop-2.png",
    "Academy illustration: cinematic studio portrait workshop",
    1536,
    1024,
  ),
  "academy/Golden Hour Photography Workshop-3.png": p(
    "academy",
    "Golden Hour Photography Workshop-3.png",
    "Academy illustration: golden hour photography workshop",
    1672,
    941,
  ),
  "academy/Photography Workshop in a Warm Studio-1.png": p(
    "academy",
    "Photography Workshop in a Warm Studio-1.png",
    "Academy illustration: photography workshop in a warm studio",
    1536,
    1024,
  ),
};

export function getPhoto(key: string): PhotoMeta | undefined {
  return photos[key];
}

export function photoSrc(filename: string): string {
  // Accepts "<category>/<filename>" style keys or bare filenames.
  const key = Object.keys(photos).find(
    (candidate) => candidate.endsWith(`/${filename}`) || candidate === filename,
  );
  const photo = key ? photos[key] : undefined;
  return photo ? photo.src : `/photos/${filename.replace(/\.[^.]+$/, "")}.webp`;
}

export interface PhotoCategoryDataMap {
  wedding: PhotoCategoryData;
  "pre-weddings": PhotoCategoryData;
  portrait: PhotoCategoryData;
  fashion: PhotoCategoryData;
  event: PhotoCategoryData;
  founder: PhotoCategoryData;
  academy: PhotoCategoryData;
}

export const photoCategories: PhotoCategoryDataMap = {
  wedding: {
    slug: "weddings",
    label: "Weddings",
    tagline: "Complete wedding coverage — ceremonies, portraits and celebrations.",
    photos: [
      photos["weddings/IMG_2679.JPG.jpeg"],
      photos["weddings/IMG_2682.JPG.jpeg"],
      photos["weddings/IMG_2684.JPG.jpeg"],
      photos["weddings/IMG_3001.JPG.jpeg"],
      photos["weddings/IMG_3176.JPG.jpeg"],
      photos["weddings/IMG_3177.JPG.jpeg"],
      photos["weddings/IMG_3178.JPG.jpeg"],
      photos["weddings/IMG_3181.JPG.jpeg"],
      photos["weddings/IMG_3183.JPG.jpeg"],
      photos["weddings/IMG_3184.JPG.jpeg"],
      photos["weddings/IMG_3186.JPG.jpeg"],
      photos["weddings/IMG_3188.JPG.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  "pre-weddings": {
    slug: "pre-weddings",
    label: "Pre-Weddings",
    tagline: "Quiet moments before the vows — studio and destination pre-wedding sessions.",
    photos: [
      photos["pre-weddings/IMG_1739.JPG.jpeg"],
      photos["pre-weddings/IMG_1740.JPG.jpeg"],
      photos["pre-weddings/IMG_2193.JPG.jpeg"],
      photos["pre-weddings/IMG_2994.JPG.jpeg"],
      photos["pre-weddings/IMG_2996.JPG.jpeg"],
      photos["pre-weddings/IMG_2998.JPG.jpeg"],
      photos["pre-weddings/IMG_3002.JPG.jpeg"],
      photos["pre-weddings/IMG_3003.JPG.jpeg"],
      photos["pre-weddings/IMG_3005.JPG.jpeg"],
      photos["pre-weddings/IMG_3007.JPG.jpeg"],
      photos["pre-weddings/IMG_3009.JPG.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  portrait: {
    slug: "portraits",
    label: "Portraits",
    tagline: "Bridal, groom, individual and couple portraits crafted in cinematic light.",
    photos: [
      photos["portraits/0049F3D2-3C25-4AA8-92E9-B12F50773B58.JPG.jpeg"],
      photos["portraits/04775EE5-6430-4AD2-B0BD-194A489BACA3.JPG.jpeg"],
      photos["portraits/0663608A-FE82-41FA-A319-0AFA10F7BB86.JPG.jpeg"],
      photos["portraits/0C291B95-747E-4501-B962-2B763FE810B8.JPG.jpeg"],
      photos["portraits/3F43709D-DAC1-4CA6-8F90-E8DCE25031D2.JPG.jpeg"],
      photos["portraits/5B73A2FE-5E96-4DF1-98C5-8611B40088EB.PNG"],
      photos["portraits/82289514-760D-4B52-9BD4-863FD1233C02.JPG.jpeg"],
      photos["portraits/A77B907B-AAE4-48FD-ACCF-5B1D94385117.JPG.jpeg"],
      photos["portraits/BD4A684E-ABA1-411E-B22C-8A12EEF23EB2.JPG.jpeg"],
      photos["portraits/D2CB4E04-979C-48D9-A33B-FAB19E75E22F.JPG.jpeg"],
      photos["portraits/DFE35983-C8F7-4A20-825E-E0C5EAC5CA1C.JPG.jpeg"],
      photos["portraits/EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.jpeg"],
      photos["portraits/IMG_0534.JPG.jpeg"],
      photos["portraits/IMG_0535.JPG.jpeg"],
      photos["portraits/IMG_0552.JPEG"],
      photos["portraits/IMG_2236.JPG.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  fashion: {
    slug: "fashion",
    label: "Fashion",
    tagline: "Editorial fashion photography with strong light, texture and composition.",
    photos: [
      photos["fashion/IMG_0069.JPG.jpeg"],
      photos["fashion/IMG_0070.JPG.jpeg"],
      photos["fashion/IMG_0074.JPG.jpeg"],
      photos["fashion/IMG_0075.JPG.jpeg"],
      photos["fashion/IMG_2518.JPG.jpeg"],
      photos["fashion/IMG_2537.JPG.jpeg"],
      photos["fashion/IMG_2539.JPG.jpeg"],
      photos["fashion/IMG_2610.JPG.jpeg"],
      photos["fashion/IMG_2616.JPG.jpeg"],
      photos["fashion/IMG_2618.JPG.jpeg"],
      photos["fashion/IMG_2623.JPG.jpeg"],
      photos["fashion/IMG_2624.JPG.jpeg"],
      photos["fashion/IMG_2628.JPG.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  event: {
    slug: "events",
    label: "Events",
    tagline: "Candids and celebration moments captured with available light.",
    photos: [
      photos["events/IMG_2689.JPG.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  founder: {
    slug: "founder",
    label: "Founder",
    tagline: "The photographer behind the camera and the teacher behind the academy.",
    photos: [
      photos["founder/WhatsApp Image 2026-11-21 at 6.05.33 PM.jpeg"],
      photos["founder/WhatsApp Image 2026-11-21 at 6.05.34 PM.jpeg"],
      photos["founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg"],
      photos["founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (1).jpeg"],
      photos["founder/WhatsApp Image 2026-11-21 at 6.05.35 PM.jpeg"],
    ].filter(Boolean) as PhotoMeta[],
  },
  academy: {
    slug: "academy",
    label: "Academy",
    tagline: "AI-generated illustrations for photography education.",
    photos: [
      photos["academy/Cinematic Studio Portrait Workshop-2.png"],
      photos["academy/Golden Hour Photography Workshop-3.png"],
      photos["academy/Photography Workshop in a Warm Studio-1.png"],
    ].filter(Boolean) as PhotoMeta[],
  },
};

/** Originals deliberately not mapped to a public gallery, with the reason for exclusion. */
export interface ExcludedOriginal {
  originalLocation: string;
  reason: string;
}

export const EXCLUDED_ORIGINALS: ExcludedOriginal[] = [
  {
    originalLocation: "photos/weddings/IMG_2684.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/weddings/IMG_2684.JPG.jpeg.",
  },
  {
    originalLocation: "photos/weddings/IMG_2689.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/events/IMG_2689.JPG.jpeg.",
  },
  {
    originalLocation: "photos/weddings/IMG_3176.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/weddings/IMG_3176.JPG.jpeg.",
  },
  {
    originalLocation: "photos/pre-weddings/IMG_2193.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/pre-weddings/IMG_2193.JPG.jpeg.",
  },
  {
    originalLocation: "photos/pre-weddings/IMG_3001.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/weddings/IMG_3001.JPG.jpeg.",
  },
  {
    originalLocation: "photos/pre-weddings/IMG_3007.JPG (1).jpeg",
    reason: "Byte-identical WhatsApp export duplicate of photos/pre-weddings/IMG_3007.JPG.jpeg.",
  },
  {
    originalLocation: "photos/weddings/IMG_2689.JPG.jpeg",
    reason: "Byte-identical to the supplied events photograph; retained once in Events only to avoid a cross-category repeat.",
  },
];

export function getCategoryBySlug(slug: string): PhotoCategoryData | undefined {
  const map: Record<string, PhotoCategoryData> = {
    weddings: photoCategories.wedding,
    "pre-weddings": photoCategories["pre-weddings"],
    portraits: photoCategories.portrait,
    fashion: photoCategories.fashion,
    events: photoCategories.event,
    founder: photoCategories.founder,
    academy: photoCategories.academy,
  };
  return map[slug];
}

export function getPhotosForCategory(slug: string): PhotoMeta[] {
  const category = getCategoryBySlug(slug);
  return category ? category.photos : [];
}
