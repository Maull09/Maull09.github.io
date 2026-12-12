import type { DocumentUrl } from "./document-url";
import type { LocalizedText } from "./localized-text";

export type Evidence = {
  file: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
};

export type StudySection = {
  id: string;
  title: LocalizedText;
  paragraphs: LocalizedText[];
  steps?: LocalizedText[];
  evidence?: Evidence[];
  diagram?: { nodes: LocalizedText[]; caption: LocalizedText } | { comparison: true; caption: LocalizedText };
  walkthrough?: boolean;
};

export type AIMLStudy = {
  role: LocalizedText;
  team: LocalizedText;
  focus: LocalizedText;
  achievement?: LocalizedText;
  cover: Evidence;
  video?: { file: string; poster: Evidence; caption: LocalizedText };
  sections: StudySection[];
  links?: { href: DocumentUrl; label: LocalizedText }[];
};
