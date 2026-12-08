"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Users,
  X,
  Sparkles,
  Check,
} from "lucide-react";
import type { Bubble, Character, Episode, VocabWord } from "@/data/types";
import { actions, useProgress } from "@/lib/store";
import { speak as speakText, stopSpeaking } from "@/lib/sound";
import VocabCorner from "./VocabCorner";
import Quiz from "./Quiz";

/* ---------------- vocabulary lookup ---------------- */

function normalise(s: string) {
  return s.toLowerCase().trim().replace(/[^\w\s/-]/g, "");
}

function findVocab(ep: Episode, marked: string): VocabWord | undefined {
  const m = normalise(marked);
  const hit = ep.vocab.find((v) => {
    const parts = v.word.split("/").map((p) => normalise(p));
    return parts.some(
      (p) => p === m || (m.startsWith(p) && m.length - p.length <= 3) || (p.startsWith(m) && p.length - m.length <= 4),
    );
  });
  return hit;
}

function RichText({
  text,
  ep,
  onWord,
}: {
  text: string;
  ep: Episode;
  onWord: (w: VocabWord) => void;
}) {
  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[\[([^\]]+)\]\]$/);
        if (!m) return <span key={i}>{part}</span>;
        const found = findVocab(ep, m[1]);
        if (!found) return <span key={i}>{m[1]}</span>;
        return (
          <button
            key={i}
            type="button"
            className="vocab-word"
            onClick={() => onWord(found)}
            title={`Vocabulary: ${found.word}`}
          >
            {m[1]}
          </button>
        );
      })}
    </>
  );
}

/* ---------------- speech bubble ---------------- */

function BubbleView({
  bubble,
  ep,
  onWord,
  onSpeaker,
}: {
  bubble: Bubble;
  ep: Episode;
  onWord: (w: VocabWord) => void;
  onSpeaker?: (c: Character) => void;
}) {
  const char = bubble.who ? ep.characters.find((c) => c.id === bubble.who) : undefined;
  const isNarr = bubble.kind === "narration";
  const isHolo = bubble.kind === "holo" || char?.id === "aria";

  const body = (
    <div
      className={
        isNarr
          ? "narration max-w-[46ch]"
          : isHolo
            ? "holo-bubble max-w-[42ch]"
            : `bubble max-w-[40ch] text-[15px] leading-snug md:text-[16px] ${
                bubble.side === "right" ? "bubble-right" : "bubble-left"
              }`
      }
    >
      <RichText text={bubble.text} ep={ep} onWord={onWord} />
    </div>
  );

  const clean = bubble.text.replace(/\[\[|\]\]/g, "");
  const playBtn = (
    <button
      type="button"
      onClick={() => speakText(clean, { rate: 0.9 })}
      title="Dengarkan kalimat ini"
      aria-label={`Putar suara: ${clean.slice(0, 40)}`}
      className="grid h-6 w-6 shrink-0 place-items-center border border-holo/50 bg-ink/85 text-holo transition-colors hover:bg-holo hover:text-ink"
    >
      <Volume2 size={12} />
    </button>
  );

  if (isNarr)
    return (
      <div className="flex items-start gap-2">
        {body}
        <span className="mt-1">{playBtn}</span>
      </div>
    );

  return (
    <div className={`flex flex-col gap-1 ${bubble.side === "right" ? "items-end" : "items-start"}`}>
      <div className="flex w-full items-center gap-2">
        {char && (
          <button
            type="button"
            onClick={() => onSpeaker?.(char)}
            className="hud hud-cyan border border-holo/40 bg-ink/80 px-2 py-1 hover:bg-holodim"
          >
            {char.name}
          </button>
        )}
        <span className={bubble.side === "right" ? "ml-auto" : ""}>{playBtn}</span>
      </div>
      {body}
    </div>
  );
}

/* ---------------- lexicon card ---------------- */

function LexiconCard({
  word,
  onClose,
}: {
  word: VocabWord;
  onClose: () => void;
}) {
  const p = useProgress();
  useEffect(() => {
    if (p.sound) speakText(word.word, { rate: 0.85 });
    return () => stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.word]);

  const tierStyle =
    word.tier === "beginner"
      ? "border-ok/60 text-ok"
      : word.tier === "challenge"
        ? "border-mag/60 text-mag"
        : "border-holo/60 text-holo";
  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ rotateX: -35, opacity: 0, y: 30 }}
        animate={{ rotateX: 0, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="ticks relative max-h-[88vh] w-full max-w-lg overflow-y-auto border border-holo/50 bg-glass p-5 shadow-[0_0_60px_-20px_rgba(79,227,255,0.7)]"
        style={{ perspective: 900 }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="hud hud-cyan">LEXICON · HOLO CARD</p>
            <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-paper">
              {word.word}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm text-holobright">
                {word.ipa} <span className="text-steel">· {word.pos}</span>
              </span>
              <button
                type="button"
                onClick={() => speakText(word.word, { rate: 0.85 })}
                className="flex items-center gap-1.5 border border-holo/60 bg-holodim/40 px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-holo hover:bg-holo hover:text-ink"
                title="Dengarkan pelafalan"
              >
                <Volume2 size={12} /> Ucapkan
              </button>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close vocabulary card"
            className="grid h-9 w-9 shrink-0 place-items-center border border-hair text-steel hover:border-holo hover:text-holo"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-[15px] leading-relaxed">
          <div className="border-l-2 border-holo pl-3">
            <p className="hud mb-1">ENGLISH</p>
            <p className="text-paper">{word.en}</p>
          </div>
          <div className="border-l-2 border-mag pl-3">
            <p className="hud mb-1">ARTI BAHASA INDONESIA</p>
            <p className="text-paper">{word.id}</p>
          </div>
          <div className="border-l-2 border-amberx pl-3">
            <p className="hud mb-1 flex items-center justify-between gap-3">
              <span>EXAMPLE</span>
              <button
                type="button"
                onClick={() => speakText(word.example, { rate: 0.9 })}
                className="flex items-center gap-1.5 border border-holo/50 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-holo hover:bg-holo hover:text-ink"
                title="Bacakan contoh kalimat"
              >
                <Volume2 size={11} /> Play
              </button>
            </p>
            <p className="font-story italic text-paper/90">“{word.example}”</p>
          </div>
          {word.syn && (
            <div className="border-l-2 border-steel pl-3">
              <p className="hud mb-1">SYNONYM</p>
              <p className="text-steel">{word.syn}</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-hair pt-3">
          <span className={`hud border px-2 py-1 ${tierStyle}`}>{word.tier} vocabulary</span>
          <button
            onClick={() => {
              actions.addVocab(word.word);
              onClose();
            }}
            className="flex items-center gap-2 border border-holo bg-holodim/50 px-3 py-2 font-mono text-xs uppercase tracking-widest text-holo hover:bg-holo hover:text-ink"
          >
            <Sparkles size={14} /> Collect word
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- cast card ---------------- */

function CastCard({ char, onClose }: { char: Character; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="ticks max-h-[88vh] w-full max-w-lg overflow-y-auto border border-hair bg-glass p-5"
      >
        <div className="flex items-start gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center border border-holo/60 bg-holodim/40 font-display text-2xl font-bold text-holo">
            {char.name
              .split(" ")
              .map((s) => s[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="hud hud-cyan">CHARACTER FILE</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-paper">{char.name}</h3>
            <p className="text-sm text-steel">{char.role}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close character card"
            className="grid h-9 w-9 place-items-center border border-hair text-steel hover:border-holo hover:text-holo"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {char.traits.map((t) => (
            <span key={t} className="hud border border-hair px-2 py-1 text-paper/80">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-paper/90">{char.bio}</p>
        <div className="mt-4 border-t border-hair pt-3">
          <p className="hud mb-2">USEFUL ENGLISH EXPRESSIONS</p>
          <ul className="space-y-1.5">
            {char.expressions.map((e) => (
              <li key={e} className="font-story italic text-holobright">
                “{e}”
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- main reader ---------------- */

type Stage = "story" | "vocab" | "quiz" | "done";

const bgFor = (layout: string) => {
  switch (layout) {
    case "tl":
      return { backgroundSize: "200% 200%", backgroundPosition: "0% 0%" };
    case "tr":
      return { backgroundSize: "200% 200%", backgroundPosition: "100% 0%" };
    case "bl":
      return { backgroundSize: "200% 200%", backgroundPosition: "0% 100%" };
    case "br":
      return { backgroundSize: "200% 200%", backgroundPosition: "100% 100%" };
    default:
      return { backgroundSize: "cover", backgroundPosition: "center" };
  }
};

export default function ComicReader({ episode }: { episode: Episode }) {
  const [idx, setIdx] = useState(0);
  const [branch, setBranch] = useState<string | null>(null);
  const [choices, setChoices] = useState<Record<number, string>>({});
  const [challenge, setChallenge] = useState<Record<number, number>>({});
  const [word, setWord] = useState<VocabWord | null>(null);
  const [cast, setCast] = useState<Character | null>(null);
  const [full, setFull] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const p = useProgress();
  const [stage, setStage] = useState<Stage>("story");
  const [finalScore, setFinalScore] = useState({ score: 0, total: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const step = episode.steps[idx];
  const total = episode.steps.length;

  const panelBubbles = useMemo(() => {
    if (step?.kind !== "panel") return null;
    const b = branch ? step.branchBubbles?.[branch] : undefined;
    return b?.bubbles ?? step.bubbles;
  }, [step, branch]);

  const panelCaption = useMemo(() => {
    if (step?.kind !== "panel") return undefined;
    const b = branch ? step.branchBubbles?.[branch] : undefined;
    return b?.caption ?? step.caption;
  }, [step, branch]);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= total) return;
      setGlitch(true);
      setTimeout(() => setGlitch(false), 500);
      setIdx(next);
      actions.setResume(episode.slug, next);
    },
    [total, episode.slug],
  );

  useEffect(() => {
    actions.setResume(episode.slug, idx);
  }, [episode.slug, idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (word || cast) return;
      if (e.key === "ArrowRight") go(idx + 1);
      if (e.key === "ArrowLeft") go(idx - 1);
      if (e.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, idx, word, cast]);

  /* read-aloud: clear English voice for every panel / prompt */
  useEffect(() => {
    if (!p.sound || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const texts =
      step?.kind === "panel"
        ? (panelBubbles ?? []).map((b) => b.text.replace(/\[\[|\]\]/g, ""))
        : step?.kind === "choice"
          ? [step.prompt]
          : step?.kind === "challenge"
            ? [step.prompt]
            : [];
    if (!texts.length) return;
    const u = new SpeechSynthesisUtterance(texts.join(". "));
    u.lang = "en-US";
    u.rate = 0.93;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    return () => window.speechSynthesis.cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.sound, idx, panelBubbles, step]);

  /* stage transitions */
  useEffect(() => {
    if (stage !== "story") stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);

  const narrations = useMemo(
    () => (panelBubbles ?? []).filter((b) => b.kind === "narration"),
    [panelBubbles],
  );
  const dialogues = useMemo(
    () => (panelBubbles ?? []).filter((b) => b.kind !== "narration"),
    [panelBubbles],
  );
  const hasNarr = narrations.length > 0;

  const answeredChallenge = step?.kind === "challenge" ? challenge[idx] !== undefined : false;
  const chosenKey = step?.kind === "choice" ? choices[idx] : undefined;
  const canAdvance =
    step?.kind === "challenge" ? answeredChallenge : step?.kind === "choice" ? !!chosenKey : true;

  const finishStory = () => setStage("vocab");

  /* ---------------- story stage ---------------- */
  const story = (
    <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
      {/* reader chrome */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link
          href={episode.level === "junior" ? "/junior" : "/senior"}
          className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
        >
          <ChevronLeft size={13} /> {episode.level === "junior" ? "JUNIOR HUB" : "SENIOR HUB"}
        </Link>
        <div className="hud hidden md:block">
          PANEL <span className="text-holo">{String(idx + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => actions.toggleSound()}
            className={`hud flex items-center gap-1.5 border px-3 py-2 ${
              p.sound
                ? "border-holo bg-holodim/40 text-holo"
                : "border-hair text-steel hover:text-paper"
            }`}
            title={p.sound ? "Suara aktif — klik untuk mematikan" : "Suara mati — klik untuk menyalakan"}
            aria-pressed={p.sound}
          >
            {p.sound ? <Volume2 size={13} /> : <VolumeX size={13} />}{" "}
            {p.sound ? "AUDIO ON" : "AUDIO OFF"}
          </button>
          <button
            onClick={() => setCast(episode.characters[0])}
            className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
          >
            <Users size={13} /> CAST
          </button>
          <button
            onClick={() => setFull((f) => !f)}
            className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
          >
            {full ? <Minimize2 size={13} /> : <Maximize2 size={13} />} {full ? "EXIT" : "FULL"}
          </button>
        </div>
      </div>

      {/* progress rail */}
      <div className="mb-5 flex items-center gap-3">
        <div className="h-[3px] flex-1 bg-glass2">
          <motion.div
            className="h-full bg-gradient-to-r from-holo to-mag"
            animate={{ width: `${((idx + 1) / total) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <span className="font-mono text-[11px] text-steel">
          {Math.round(((idx + 1) / total) * 100)}%
        </span>
      </div>

      {/* stage */}
      <div className={`relative ${glitch ? "glitching" : ""}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* ---------- PANEL ---------- */}
            {step?.kind === "panel" && (
              <div className="plate scanlines grain">
                {step.layout !== "holo" ? (
                  <>
                    <div
                      role="img"
                      aria-label={`${episode.title} — comic panel ${idx + 1} of ${total}. ${
                        panelCaption ?? ""
                      }`.trim()}
                      className="relative aspect-[3/2] w-full bg-ink2"
                      style={{
                        backgroundImage: `url(${episode.image})`,
                        ...bgFor(step.layout),
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/45" />
                      {panelCaption && !hasNarr && (
                        <p className="narration absolute left-3 top-3 max-w-[34ch] text-[13px] md:left-5 md:top-5 md:text-[15px]">
                          {panelCaption}
                        </p>
                      )}
                      <span className="hud absolute bottom-3 right-4 text-steel/80">
                        {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>

                      {/* bubbles overlaid on md+: narration top, dialogue bottom */}
                      <div className="absolute inset-0 hidden flex-col justify-between p-5 md:flex">
                        <div className="flex max-w-[70%] flex-col items-start gap-2">
                          {narrations.map((b, i) => (
                            <BubbleView key={`n${i}`} bubble={b} ep={episode} onWord={setWord} onSpeaker={setCast} />
                          ))}
                        </div>
                        <div className="flex flex-col gap-3">
                          {dialogues.map((b, i) => (
                            <div key={`d${i}`} className={b.side === "right" ? "self-end" : "self-start"}>
                              <BubbleView bubble={b} ep={episode} onWord={setWord} onSpeaker={setCast} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* bubbles in flow on mobile */}
                    <div className="flex flex-col gap-3 border-t border-hair bg-glass p-4 md:hidden">
                      {panelCaption && hasNarr && (
                        <p className="hud text-amberx">{panelCaption}</p>
                      )}
                      {panelBubbles?.map((b, i) => (
                        <BubbleView key={i} bubble={b} ep={episode} onWord={setWord} onSpeaker={setCast} />
                      ))}
                    </div>
                  </>
                ) : (
                  /* ---------- HOLO PANEL ---------- */
                  <div className="relative min-h-[420px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,rgba(79,227,255,0.18),transparent_60%)] p-5 md:min-h-[520px]">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-40"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(79,227,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(79,227,255,0.14) 1px, transparent 1px)",
                        backgroundSize: "42px 42px",
                      }}
                    />
                    <div className="relative flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="hud hud-cyan border border-holo/50 px-2 py-1">
                          HOLO-INTERFACE
                        </span>
                        <span className="hud flick">{episode.title}</span>
                      </div>

                      {step.readout && (
                        <div className="grid gap-2 sm:grid-cols-3">
                          {step.readout.map((r) => (
                            <div
                              key={r.label}
                              className="border border-holo/40 bg-ink/70 px-3 py-2.5"
                            >
                              <p className="hud">{r.label}</p>
                              <p className="mt-1 font-mono text-lg text-holobright">{r.value}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-2 flex flex-col gap-4">
                        {panelBubbles?.map((b, i) => (
                          <BubbleView key={i} bubble={b} ep={episode} onWord={setWord} onSpeaker={setCast} />
                        ))}
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-holo/20 to-transparent sweep" />
                  </div>
                )}
              </div>
            )}

            {/* ---------- CHOICE ---------- */}
            {step?.kind === "choice" && (
              <div className="ticks border border-mag/50 bg-glass p-5 md:p-8">
                <p className="hud text-mag">DECISION POINT · CHOOSE YOUR ADVENTURE</p>
                <h3 className="mt-3 max-w-[46ch] font-display text-2xl font-semibold leading-snug text-paper md:text-3xl">
                  {step.prompt}
                </h3>
                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {step.options.map((o) => {
                    const active = chosenKey === o.key;
                    return (
                      <button
                        key={o.key}
                        onClick={() => {
                          const alreadyChosen = chosenKey !== undefined;
                          setChoices((c) => ({ ...c, [idx]: o.key }));
                          setBranch(o.key);
                          if (!alreadyChosen) actions.addXp(o.xp);
                        }}
                        className={`group relative border p-4 text-left transition-all ${
                          active
                            ? "border-mag bg-mag/15"
                            : chosenKey
                              ? "border-hair opacity-55 hover:opacity-100"
                              : "border-hair hover:border-mag/70 hover:bg-mag/5"
                        }`}
                      >
                        <span className="hud text-mag">{o.label}</span>
                        <p className="mt-2 text-[15px] leading-snug text-paper/90">{o.text}</p>
                        {active && (
                          <span className="absolute right-3 top-3 text-mag">
                            <Check size={18} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {chosenKey && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 border-l-2 border-mag bg-ink/70 p-4"
                    >
                      <p className="hud mb-1.5">OUTCOME · +{step.options.find((o) => o.key === chosenKey)?.xp} XP</p>
                      <p className="font-story text-[17px] italic leading-relaxed text-paper">
                        {step.options.find((o) => o.key === chosenKey)?.feedback}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* ---------- CHALLENGE ---------- */}
            {step?.kind === "challenge" && (
              <div className="ticks border border-holo/50 bg-glass p-5 md:p-8">
                <p className="hud hud-cyan">
                  INTERACTIVE CHALLENGE · {step.type.toUpperCase()}
                </p>
                <h3 className="mt-3 max-w-[52ch] font-display text-xl font-semibold leading-snug text-paper md:text-2xl">
                  {step.prompt}
                </h3>
                <div className="mt-5 grid gap-2.5">
                  {step.options.map((o, i) => {
                    const picked = challenge[idx] === i;
                    const done = answeredChallenge;
                    const correct = i === step.answer;
                    return (
                      <button
                        key={i}
                        onClick={() => {
                          if (done) return;
                          setChallenge((c) => ({ ...c, [idx]: i }));
                          if (correct) actions.addXp(12);
                        }}
                        disabled={done}
                        className={`flex items-center gap-3 border px-4 py-3 text-left text-[15px] transition-all ${
                          done && correct
                            ? "border-ok bg-ok/10 text-paper"
                            : done && picked
                              ? "border-bad bg-bad/10 text-paper"
                              : done
                                ? "border-hair opacity-50"
                                : picked
                                  ? "border-holo bg-holodim/40 text-paper"
                                  : "border-hair text-paper/90 hover:border-holo/70 hover:bg-holodim/20"
                        }`}
                      >
                        <span className="hud w-5 shrink-0">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{o}</span>
                        {done && correct && <Check size={16} className="text-ok" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {answeredChallenge && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-5 border-l-2 p-4 ${
                        challenge[idx] === step.answer ? "border-ok bg-ok/8" : "border-bad bg-bad/8"
                      }`}
                    >
                      <p className={`hud mb-1.5 ${challenge[idx] === step.answer ? "text-ok" : "text-bad"}`}>
                        {challenge[idx] === step.answer ? "CORRECT · +12 XP" : "NOT QUITE"}
                      </p>
                      <p className="text-[15px] leading-relaxed text-paper/90">{step.explain}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* navigation + filmstrip */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={() => go(idx - 1)}
          disabled={idx === 0}
          className="hud flex items-center gap-1.5 border border-hair px-4 py-2.5 text-steel transition-colors hover:border-holo hover:text-holo disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft size={14} /> PREV
        </button>

        <div className="order-3 flex w-full flex-wrap gap-1.5 md:order-none md:w-auto">
          {episode.steps.map((s, i) => {
            const visited = i <= idx;
            const isActive = i === idx;
            const label =
              s.kind === "panel" ? (s.layout === "holo" ? "◈" : "▣") : s.kind === "choice" ? "◆" : "?";
            return (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to step ${i + 1}`}
                className={`grid h-8 w-8 place-items-center border font-mono text-xs transition-all ${
                  isActive
                    ? "border-holo bg-holo text-ink"
                    : visited
                      ? "border-holodim bg-holodim/40 text-holo"
                      : "border-hair text-steel hover:border-holo/60"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {idx === total - 1 ? (
          <button
            onClick={finishStory}
            className="ml-auto flex items-center gap-2 border border-mag bg-mag/20 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-widest text-paper transition-all hover:bg-mag hover:text-ink"
          >
            <Sparkles size={15} /> Unlock Vocabulary Corner
          </button>
        ) : (
          <button
            onClick={() => go(idx + 1)}
            disabled={!canAdvance}
            className="ml-auto flex items-center gap-2 border border-holo bg-holodim/40 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink disabled:cursor-not-allowed disabled:border-hair disabled:bg-transparent disabled:text-steel disabled:opacity-50"
          >
            {step?.kind === "choice" && !chosenKey
              ? "Choose first"
              : step?.kind === "challenge" && !answeredChallenge
                ? "Answer first"
                : "Next"}{" "}
            <ChevronRight size={15} />
          </button>
        )}
      </div>

      {step?.kind === "choice" && !chosenKey && (
        <p className="hud mt-3 text-mag">↳ Your choice changes the next scene.</p>
      )}
    </div>
  );

  const shell = (
    <div className={full ? "fixed inset-0 z-50 overflow-y-auto bg-ink p-4 md:p-6" : "py-6"}>
      {full && (
        <div className="mx-auto mb-3 flex max-w-[1180px] items-center justify-between">
          <span className="hud hud-cyan">FULLSCREEN READING MODE</span>
          <button
            onClick={() => setFull(false)}
            className="hud flex items-center gap-1.5 border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
          >
            <Minimize2 size={13} /> EXIT
          </button>
        </div>
      )}
      {story}
    </div>
  );

  return (
    <div ref={stageRef}>
      {stage === "story" && shell}

      {stage === "vocab" && (
        <VocabCorner
          episode={episode}
          onDone={() => setStage("quiz")}
          onBack={() => setStage("story")}
        />
      )}

      {stage === "quiz" && (
        <Quiz
          episode={episode}
          onBack={() => setStage("vocab")}
          onFinish={(score, totalQ) => {
            setFinalScore({ score, total: totalQ });
            actions.completeEpisode(episode.slug, score, totalQ, episode.badge);
            setStage("done");
          }}
        />
      )}

      {stage === "done" && (
        <div className="mx-auto max-w-2xl px-4 py-14 text-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 14 }}
            className="ticks mx-auto max-w-lg border border-holo/60 bg-glass p-8"
          >
            <p className="hud hud-cyan">EPISODE COMPLETE</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-paper">{episode.title}</h2>
            <div className="my-6 flex items-center justify-center gap-6">
              <div>
                <p className="font-mono text-5xl font-semibold text-holo">
                  {finalScore.score}
                  <span className="text-steel2">/{finalScore.total}</span>
                </p>
                <p className="hud mt-1">COMPREHENSION SCORE</p>
              </div>
              <div className="h-14 w-px bg-hair" />
              <div>
                <p className="font-mono text-5xl font-semibold text-amberx">+{finalScore.score * 5 + 40}</p>
                <p className="hud mt-1">XP EARNED</p>
              </div>
            </div>
            <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full border-2 border-amberx/70 bg-amberx/10">
              <div className="text-center">
                <p className="text-2xl">🏅</p>
                <p className="hud mt-0.5 text-amberx">BADGE</p>
              </div>
            </div>
            <p className="font-story italic text-paper/85">
              Badge unlocked: <span className="text-amberx not-italic">{episode.badge}</span>
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href={episode.level === "junior" ? "/junior" : "/senior"}
                className="hud border border-hair px-4 py-3 text-steel hover:border-holo hover:text-holo"
              >
                BACK TO EPISODES
              </Link>
              <Link
                href="/dashboard"
                className="hud border border-holo bg-holodim/40 px-4 py-3 text-holo hover:bg-holo hover:text-ink"
              >
                VIEW DASHBOARD
              </Link>
              <button
                onClick={() => {
                  setStage("story");
                  setIdx(0);
                  setBranch(null);
                  setChoices({});
                  setChallenge({});
                }}
                className="hud border border-hair px-4 py-3 text-steel hover:border-mag hover:text-mag"
              >
                RE-READ EPISODE
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <AnimatePresence>
        {word && <LexiconCard word={word} onClose={() => setWord(null)} />}
        {cast && <CastCard char={cast} onClose={() => setCast(null)} />}
      </AnimatePresence>
    </div>
  );
}
