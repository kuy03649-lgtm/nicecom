import type { Episode, LevelInfo, VocabWord } from "./types";
import { juniorEpisodes } from "./junior";
import { seniorEpisodes } from "./senior";

export const allEpisodes: Episode[] = [...juniorEpisodes, ...seniorEpisodes];

export function getEpisode(slug: string): Episode | undefined {
  return allEpisodes.find((e) => e.slug === slug);
}

export const levels: Record<string, LevelInfo> = {
  junior: {
    key: "junior",
    name: "Junior High School",
    grades: "GRADES 7–9 · SMP NEGERI",
    cefr: "A1 – A2",
    tagline: "Short mysteries, friendly dialogue, and words you can use tomorrow.",
    portalImage: "/images/portal-junior.jpg",
    focus: [
      "Simple Present",
      "Simple Past",
      "Present Continuous",
      "Basic Wh- questions",
      "Descriptions",
      "Everyday expressions",
      "Short narratives",
    ],
    upcoming: [
      "A New Student in Class",
      "The Secret of the School Library",
      "The Amazing Science Fair",
      "My First English Adventure",
      "The Green School Challenge",
    ],
  },
  senior: {
    key: "senior",
    name: "Senior High School",
    grades: "GRADES 10–12 · SMA NEGERI",
    cefr: "A2 – B1 (B2 stretch)",
    tagline: "Arguments, consequences, and stories that refuse to give easy answers.",
    portalImage: "/images/portal-senior.jpg",
    focus: [
      "Analytical exposition",
      "Narrative & recount",
      "Discussion texts",
      "Opinions & arguments",
      "Cause and effect",
      "Conditionals (2nd & 3rd)",
      "Critical reading",
    ],
    upcoming: [
      "The Secret Behind the Digital World",
      "The Mystery of the Virtual City",
      "The Power of Social Media",
      "A Journey to Discover Your Future",
      "The Hidden Truth of Technology",
    ],
  },
};

export const allVocab: VocabWord[] = allEpisodes.flatMap((e) => e.vocab);

/** Deterministic word of the day so every student gets the same challenge. */
export function wordOfTheDay(): { word: VocabWord; episode: Episode } {
  const dayIndex = Math.floor(Date.now() / 864e5);
  const pool = allEpisodes.map((e) => ({ e, i: dayIndex % e.vocab.length }));
  const pick = pool[dayIndex % pool.length];
  return { word: pick.e.vocab[pick.i], episode: pick.e };
}

export const dailyMissions = (completedCount: number, vocabCount: number) => [
  {
    id: "read",
    label: "Read one full episode",
    progress: Math.min(1, completedCount),
    goal: 1,
    xp: 40,
  },
  {
    id: "vocab",
    label: "Collect 5 vocabulary words",
    progress: Math.min(5, vocabCount),
    goal: 5,
    xp: 30,
  },
  {
    id: "quiz",
    label: "Score 70%+ on any comprehension run",
    progress: 0,
    goal: 1,
    xp: 50,
  },
];
