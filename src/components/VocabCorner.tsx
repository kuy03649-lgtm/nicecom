"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Puzzle, Volume2 } from "lucide-react";
import type { Episode, VocabWord } from "@/data/types";
import { actions, useProgress } from "@/lib/store";

const tierChip: Record<string, string> = {
  beginner: "border-ok/60 text-ok",
  intermediate: "border-holo/60 text-holo",
  challenge: "border-mag/60 text-mag",
};

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function VocabCorner({
  episode,
  onDone,
  onBack,
}: {
  episode: Episode;
  onDone: () => void;
  onBack: () => void;
}) {
  const words = episode.vocab.slice(0, 10);
  const progress = useProgress();
  const [seed] = useState(() => episode.no * 37 + 11);
  const left = useMemo(() => shuffle(words, seed), [words, seed]);
  const right = useMemo(() => shuffle(words, seed + 5), [words, seed]);
  const [pickedWord, setPickedWord] = useState<VocabWord | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [open, setOpen] = useState<VocabWord | null>(null);

  const speak = (w: VocabWord) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(w.word);
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const pickMeaning = (w: VocabWord) => {
    if (matched.includes(w.word)) return;
    if (!pickedWord) return;
    if (pickedWord.word === w.word) {
      const next = [...matched, w.word];
      setMatched(next);
      setPickedWord(null);
      actions.addVocab(w.word);
      actions.addXp(4);
      if (next.length === words.length) actions.markVocabMission();
    } else {
      setWrong(w.word);
      setTimeout(() => setWrong(null), 450);
      setPickedWord(null);
    }
  };

  const complete = matched.length === words.length;

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-6 md:px-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={onBack}
          className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
        >
          <ArrowLeft size={13} /> BACK TO PANELS
        </button>
        <p className="hud hud-cyan">POST-EPISODE · VOCABULARY CORNER</p>
        <span className="ml-auto font-mono text-xs text-holo">
          {matched.length}/{words.length} PAIRED
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* matching game */}
        <section className="ticks border border-hair bg-glass p-5">
          <div className="flex items-center gap-2">
            <Puzzle size={17} className="text-mag" />
            <h2 className="font-display text-xl font-semibold text-paper">
              Matching Game — pair the word with its Indonesian meaning
            </h2>
          </div>
          <p className="mt-2 text-sm text-steel">
            Tap an English word, then tap its meaning. Each correct pair gives +4 XP.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <p className="hud">ENGLISH</p>
              {left.map((w) => {
                const done = matched.includes(w.word);
                const active = pickedWord?.word === w.word;
                return (
                  <button
                    key={w.word}
                    onClick={() => {
                      if (done) return;
                      setPickedWord(w);
                      speak(w);
                    }}
                    disabled={done}
                    className={`border px-3 py-2.5 text-left text-[15px] transition-all ${
                      done
                        ? "border-ok/60 bg-ok/10 text-ok line-through"
                        : active
                          ? "border-holo bg-holodim/50 text-holo"
                          : "border-hair text-paper hover:border-holo/70"
                    }`}
                  >
                    {w.word}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-2">
              <p className="hud">ARTI INDONESIA</p>
              {right.map((w) => {
                const done = matched.includes(w.word);
                const isWrong = wrong === w.word;
                return (
                  <button
                    key={w.word}
                    onClick={() => pickMeaning(w)}
                    disabled={done}
                    className={`border px-3 py-2.5 text-left text-[15px] transition-all ${
                      done
                        ? "border-ok/60 bg-ok/10 text-ok"
                        : isWrong
                          ? "shake border-bad bg-bad/10 text-paper"
                          : "border-hair text-paper hover:border-mag/70"
                    }`}
                  >
                    {w.id}
                  </button>
                );
              })}
            </div>
          </div>

          {complete && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 border-l-2 border-ok bg-ok/10 p-3 text-sm text-paper"
            >
              Perfect pairing. All {words.length} words are now in your collection.
            </motion.p>
          )}
        </section>

        {/* word list */}
        <section className="border border-hair bg-glass p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-paper">
              Essential Vocabulary
            </h2>
            <span className="hud">{words.length} WORDS</span>
          </div>
          <div className="mt-4 max-h-[520px] space-y-2 overflow-y-auto pr-1">
            {words.map((w) => (
              <div key={w.word} className="border border-hair bg-ink/60 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setOpen(open?.word === w.word ? null : w);
                      speak(w);
                    }}
                    className="font-display text-lg font-semibold text-paper underline decoration-holo/50 underline-offset-4 hover:text-holo"
                  >
                    {w.word}
                  </button>
                  <span className="font-mono text-xs text-holobright">{w.ipa}</span>
                  <span className="hud text-steel">{w.pos}</span>
                  <span className={`hud ml-auto border px-1.5 py-1 ${tierChip[w.tier]}`}>
                    {w.tier}
                  </span>
                  <button
                    onClick={() => speak(w)}
                    aria-label={`Pronounce ${w.word}`}
                    className="border border-hair p-1.5 text-steel hover:border-holo hover:text-holo"
                  >
                    <Volume2 size={13} />
                  </button>
                </div>
                {open?.word === w.word && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 space-y-1.5 border-t border-hair pt-2 text-sm"
                  >
                    <p className="text-paper/90">
                      <span className="hud mr-2">EN</span>
                      {w.en}
                    </p>
                    <p className="text-paper/90">
                      <span className="hud mr-2">ID</span>
                      {w.id}
                    </p>
                    <p className="font-story italic text-holobright">
                      “{w.example}”
                    </p>
                    {w.syn && (
                      <p className="text-steel">
                        <span className="hud mr-2">SYN</span>
                        {w.syn}
                      </p>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hair pt-5">
        <div className="flex items-center gap-2 text-steel">
          <Check size={15} className="text-ok" />
          <span className="text-sm">
            Collected in this session:{" "}
            <span className="font-mono text-holo">
              {progress.vocab.filter((v) => words.some((w) => w.word === v)).length}/{words.length}
            </span>
          </span>
        </div>
        <button
          onClick={onDone}
          className="ml-auto flex items-center gap-2 border border-mag bg-mag/20 px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-paper transition-all hover:bg-mag hover:text-ink"
        >
          Unlock Reading Challenge <ArrowLeft size={15} className="rotate-180" />
        </button>
      </div>
    </div>
  );
}
