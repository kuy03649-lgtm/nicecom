export type Tier = "beginner" | "intermediate" | "challenge";
export type LevelKey = "junior" | "senior";

export interface VocabWord {
  word: string;
  ipa: string;
  pos: string;
  /** English definition */
  en: string;
  /** Indonesian meaning */
  id: string;
  example: string;
  syn?: string;
  tier: Tier;
}

export interface Bubble {
  kind: "speech" | "narration" | "thought" | "holo";
  /** character id, or speaker label for narration/holo */
  who?: string;
  side?: "left" | "right";
  /** wrap clickable words as [[word]] */
  text: string;
}

export type PanelLayout = "full" | "tl" | "tr" | "bl" | "br" | "holo";

export interface PanelStep {
  kind: "panel";
  layout: PanelLayout;
  caption?: string;
  bubbles: Bubble[];
  /** key = option key chosen on the previous choice step */
  branchBubbles?: Record<string, { caption?: string; bubbles: Bubble[] }>;
  /** small holo readout shown on holo-layout panels */
  readout?: { label: string; value: string }[];
}

export interface ChoiceOption {
  key: string;
  label: string;
  text: string;
  feedback: string;
  xp: number;
}

export interface ChoiceStep {
  kind: "choice";
  prompt: string;
  options: ChoiceOption[];
}

export interface ChallengeStep {
  kind: "challenge";
  type: "guess" | "complete" | "predict" | "clue";
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export type Step = PanelStep | ChoiceStep | ChallengeStep;

export interface Character {
  id: string;
  name: string;
  role: string;
  traits: string[];
  bio: string;
  expressions: string[];
}

export type QuestionKind = "mcq" | "tf" | "vocab" | "infer";

export interface Question {
  kind: QuestionKind;
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Episode {
  slug: string;
  level: LevelKey;
  no: number;
  title: string;
  subtitle: string;
  intro: string;
  image: string;
  focus: string[];
  minutes: number;
  difficulty: string;
  badge: string;
  characters: Character[];
  steps: Step[];
  vocab: VocabWord[];
  quiz: Question[];
}

export interface LevelInfo {
  key: LevelKey;
  name: string;
  grades: string;
  cefr: string;
  tagline: string;
  portalImage: string;
  focus: string[];
  upcoming: string[];
}
