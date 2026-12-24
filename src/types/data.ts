import { StaticImageData } from "next/image";

export type CompanyData = {
  name: string;
  /** Square mark used on the career timeline. */
  mark: StaticImageData;
};

export type ScreenType = "mobile" | "desktop";

export type Screen = {
  image: StaticImageData;
  caption: string;
  /** Crops the empty page margins of full-width desktop captures. */
  trimMargins?: boolean;
};

/** Where a device sits on a cover. Positions live in Cover.tsx. */
export type CoverSlot =
  | "phoneTiltLeft"
  | "phoneTiltCenter"
  | "phoneTiltRight"
  | "phoneDuoFront"
  | "phoneDuoBack"
  | "phoneRowLeft"
  | "phoneRowCenter"
  | "phoneRowRight"
  | "phoneBeside"
  | "windowBeside"
  | "windowBleedRight"
  | "windowBleedRightLarge"
  | "windowBleedLeft"
  | "windowWhole"
  | "windowStackBack"
  | "windowStackFront";

export type CoverLayer = {
  image: StaticImageData;
  slot: CoverSlot;
  trimMargins?: boolean;
  /** Adds a blank status bar when the capture starts at the app header. */
  statusBar?: boolean;
};

export type ProjectCover = {
  /** Tailwind background class. */
  background: string;
  /** Drawn in order, so the last layer is on top. */
  layers: CoverLayer[];
};

export type ProjectData = {
  /** Used as the anchor on the company page. */
  id: string;
  name: string;
  tagline: string;
  description?: React.ReactNode;
  cover: ProjectCover;
  /** With both types present, step N must match in each list. */
  screens: Partial<Record<ScreenType, Screen[]>>;
};

export type ExperienceData = {
  id: string;
  jobTitle: string;
  company: CompanyData;
  city: string;
  startDate: string;
  endDate?: string;
  highlights: React.ReactNode[];
  projects?: ProjectData[];
};
