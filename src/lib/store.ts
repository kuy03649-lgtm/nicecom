"use client";

import { useSyncExternalStore } from "react";
import { stopSpeaking } from "./sound";

export type EpisodeRecord = { score: number; total: number; at: string };

export type ProgressState = {
  studentId: string;
  displayName: string;
  sound: boolean;
  xp: number;
  streak: number;
  lastDay: string;
  completed: Record<string, EpisodeRecord>;
  badges: string[];
  vocab: string[];
  resume: { slug: string; step: number } | null;
  missionDay: string;
  missionRead: boolean;
  missionVocab: boolean;
  missionQuiz: boolean;
};

const KEY = "btc_progress_v1";

const today = () => new Date().toISOString().slice(0, 10);

const makeId = () =>
  "cadet-" +
  Math.random().toString(36).slice(2, 8) +
  Date.now().toString(36).slice(-4);

const DEFAULT: ProgressState = {
  studentId: "",
  displayName: "",
  sound: true,
  xp: 0,
  streak: 0,
  lastDay: "",
  completed: {},
  badges: [],
  vocab: [],
  resume: null,
  missionDay: "",
  missionRead: false,
  missionVocab: false,
  missionQuiz: false,
};

let state: ProgressState = DEFAULT;
const listeners = new Set<() => void>();
let hydrated = false;

function emit() {
  listeners.forEach((l) => l());
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    scheduleSync();
  } catch {
    /* storage unavailable */
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleSync() {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    if (!state.studentId) return;
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: state.studentId,
        xp: state.xp,
        episodesCompleted: Object.keys(state.completed),
        badges: state.badges,
        vocabCollected: state.vocab,
        bestScores: Object.fromEntries(
          Object.entries(state.completed).map(([k, v]) => [k, v.score]),
        ),
      }),
    }).catch(() => {});
  }, 900);
}

function bumpStreak(prev: ProgressState): Pick<ProgressState, "streak" | "lastDay"> {
  const day = today();
  if (prev.lastDay === day) return { streak: prev.streak, lastDay: day };
  const yest = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const streak = prev.lastDay === yest ? prev.streak + 1 : 1;
  return { streak, lastDay: day };
}

function setState(patch: Partial<ProgressState>) {
  state = { ...state, ...patch };
  emit();
  persist();
}

export function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(KEY);
    let parsed: Partial<ProgressState> = {};
    if (raw) parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base: ProgressState = { ...DEFAULT, ...parsed };
    const day = today();
    if (base.missionDay !== day) {
      base.missionDay = day;
      base.missionRead = false;
      base.missionVocab = false;
      base.missionQuiz = false;
    }
    const streakPatch = bumpStreak(base);
    state = {
      ...base,
      ...streakPatch,
      studentId: base.studentId || makeId(),
      displayName: (base.displayName || "").trim(),
    };
    emit();
    persist();
  } catch {
    state = { ...DEFAULT, studentId: makeId() };
    emit();
  }
}

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export const getSnapshot = () => state;
export const getServerSnapshot = () => DEFAULT;

export function useProgress() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const actions = {
  createAccount(name: string) {
    const clean = name.trim().replace(/\s+/g, " ").slice(0, 24);
    if (clean.length < 2) return;
    setState({ displayName: clean });
  },
  signOut() {
    stopSpeaking();
    setState({ displayName: "" });
  },
  toggleSound() {
    if (state.sound) stopSpeaking();
    setState({ sound: !state.sound });
  },
  addXp(n: number) {
    setState({ xp: state.xp + n });
  },
  setResume(slug: string, step: number) {
    if (state.resume?.slug === slug && state.resume.step === step) return;
    setState({ resume: { slug, step } });
  },
  addVocab(word: string) {
    if (state.vocab.includes(word)) return;
    setState({ vocab: [...state.vocab, word] });
  },
  completeEpisode(slug: string, score: number, total: number, badge: string) {
    const prev = state.completed[slug];
    const record: EpisodeRecord = {
      score: Math.max(score, prev?.score ?? 0),
      total,
      at: new Date().toISOString(),
    };
    const badges = state.badges.includes(badge)
      ? state.badges
      : [...state.badges, badge];
    setState({
      completed: { ...state.completed, [slug]: record },
      badges,
      missionRead: true,
      missionQuiz: true,
      resume: null,
      xp: state.xp + (prev ? Math.max(0, score - prev.score) * 5 : score * 5 + 40),
    });
  },
  markVocabMission() {
    if (state.missionVocab) return;
    setState({ missionVocab: true, xp: state.xp + 10 });
  },
};

export function levelFromXp(xp: number) {
  const level = Math.floor(xp / 250) + 1;
  const into = xp % 250;
  const titles = [
    "Page Runner",
    "Clue Hunter",
    "Panel Navigator",
    "Dialogue Decoder",
    "Vocabulary Vanguard",
    "Story Architect",
    "Language Pilot",
    "Beyond Cadet",
  ];
  return {
    level,
    into,
    need: 250,
    title: titles[Math.min(titles.length - 1, level - 1)],
  };
}
