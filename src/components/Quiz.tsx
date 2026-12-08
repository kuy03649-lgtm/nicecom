"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, X, Brain, Trophy } from "lucide-react";
import type { Episode, Question } from "@/data/types";
import { actions } from "@/lib/store";

const kindLabel: Record<string, string> = {
  mcq: "MULTIPLE CHOICE",
  tf: "TRUE OR FALSE",
  vocab: "VOCABULARY IN CONTEXT",
  infer: "INFERENCE / CRITICAL THINKING",
};

function scoreUp(target: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 900);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return n;
}

export default function Quiz({
  episode,
  onFinish,
  onBack,
}: {
  episode: Episode;
  onFinish: (score: number, total: number) => void;
  onBack: () => void;
}) {
  const questions: Question[] = episode.quiz;
  const total = questions.length;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];
  const isLast = idx === total - 1;
  const lastCorrect = submitted && picked === q.answer;

  const submit = () => {
    if (picked === null || submitted) return;
    setSubmitted(true);
    if (picked === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setSubmitted(false);
  };

  if (finished) {
    return <Result score={correctCount} total={total} episode={episode} onFinish={onFinish} />;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 md:px-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={onBack}
          className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
        >
          <ArrowLeft size={13} /> VOCABULARY CORNER
        </button>
        <p className="hud hud-cyan">READING COMPREHENSION GAME</p>
        <span className="ml-auto font-mono text-xs text-holo">
          {idx + 1} / {total}
        </span>
      </div>

      <div className="mb-5 flex gap-1">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 transition-colors ${
              i < idx ? "bg-holo" : i === idx ? "bg-holo/60" : "bg-glass2"
            }`}
          />
        ))}
      </div>

      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="ticks border border-hair bg-glass p-5 md:p-7"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="hud border border-hair px-2 py-1 text-holo">
            {kindLabel[q.kind]}
          </span>
          <span className="hud">SCORE {correctCount}</span>
        </div>

        <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-paper md:text-2xl">
          {q.q}
        </h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((o, i) => {
            const chosen = picked === i;
            const reveal = submitted;
            const correct = i === q.answer;
            return (
              <button
                key={i}
                onClick={() => !submitted && setPicked(i)}
                disabled={submitted}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-[15px] transition-all ${
                  reveal && correct
                    ? "border-ok bg-ok/12 text-paper"
                    : reveal && chosen
                      ? "border-bad bg-bad/12 text-paper"
                      : reveal
                        ? "border-hair opacity-45"
                        : chosen
                          ? "border-holo bg-holodim/45 text-paper"
                          : "border-hair text-paper/90 hover:border-holo/70 hover:bg-holodim/20"
                }`}
              >
                <span className="hud w-5 shrink-0">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{o}</span>
                {reveal && correct && <Check size={16} className="text-ok" />}
                {reveal && chosen && !correct && <X size={16} className="text-bad" />}
              </button>
            );
          })}
        </div>

        {!submitted && (
          <div className="mt-6 flex items-center gap-3">
            <p className="hud">ANSWERS ARE HIDDEN UNTIL YOU SUBMIT</p>
            <button
              onClick={submit}
              disabled={picked === null}
              className="ml-auto border border-holo bg-holodim/40 px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink disabled:cursor-not-allowed disabled:border-hair disabled:bg-transparent disabled:text-steel disabled:opacity-50"
            >
              Submit answer
            </button>
          </div>
        )}

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 border-l-2 p-4 ${
              lastCorrect ? "border-ok bg-ok/10" : "border-bad bg-bad/10"
            }`}
          >
            <p className={`hud mb-1.5 ${lastCorrect ? "text-ok" : "text-bad"}`}>
              {lastCorrect ? "CORRECT" : "INCORRECT — HERE'S WHY"}
            </p>
            <p className="text-[15px] leading-relaxed text-paper/90">{q.explain}</p>
            <button
              onClick={next}
              className="mt-4 border border-mag bg-mag/20 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-widest text-paper transition-all hover:bg-mag hover:text-ink"
            >
              {isLast ? "See my result" : "Next question"}
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function Result({
  score,
  total,
  episode,
  onFinish,
}: {
  score: number;
  total: number;
  episode: Episode;
  onFinish: (score: number, total: number) => void;
}) {
  const pct = Math.round((score / total) * 100);
  const animated = scoreUp(score);
  const [done, setDone] = useState(false);

  const verdict =
    pct >= 85
      ? "Outstanding — you read like a critic."
      : pct >= 70
        ? "Solid work. The story is yours now."
        : pct >= 50
          ? "Good start — reread one panel and try again."
          : "Every reader begins here. The panels are waiting.";

  const badge =
    pct >= 85 ? "Panel Perfectionist" : pct >= 70 ? episode.badge : "Persistent Reader";

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 md:px-6">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 190, damping: 17 }}
        className="ticks border border-holo/60 bg-glass p-6 text-center md:p-8"
      >
        <p className="hud hud-cyan">READING COMPREHENSION · RESULT</p>
        <div className="relative mx-auto my-6 grid h-40 w-40 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
            <circle cx="60" cy="60" r="52" stroke="#1C2942" strokeWidth="8" fill="none" />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              stroke="#4FE3FF"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: "0 327" }}
              animate={{ strokeDasharray: `${(pct / 100) * 327} 327` }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          </svg>
          <div>
            <p className="font-mono text-4xl font-semibold text-holo">
              {pct}
              <span className="text-lg text-steel2">%</span>
            </p>
            <p className="hud mt-1">
              {animated} / {total} CORRECT
            </p>
          </div>
        </div>

        <p className="font-story text-xl italic text-paper">{verdict}</p>

        <div className="mx-auto mt-6 grid h-20 w-20 place-items-center rounded-full border-2 border-amberx/70 bg-amberx/10">
          <Trophy size={30} className="text-amberx" />
        </div>
        <p className="mt-2 font-display font-semibold text-amberx">{badge}</p>
        <p className="hud mt-1">ACHIEVEMENT UNLOCKED</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { k: "XP EARNED", v: `+${score * 5 + 40}` },
            { k: "QUESTIONS", v: `${total}` },
            { k: "EPISODE", v: `#${String(episode.no).padStart(2, "0")}` },
          ].map((s) => (
            <div key={s.k} className="border border-hair bg-ink/60 px-3 py-3">
              <p className="hud">{s.k}</p>
              <p className="mt-1 font-mono text-lg text-paper">{s.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onFinish(score, total)}
            className="flex items-center gap-2 border border-holo bg-holodim/40 px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
          >
            <Brain size={15} /> Claim rewards
          </button>
          {!done && (
            <button
              onClick={() => {
                setDone(true);
                onFinish(score, total);
              }}
              className="hud border border-hair px-5 py-3 text-steel hover:border-mag hover:text-mag"
            >
              SAVE & EXIT
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
