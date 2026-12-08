"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Trophy, BookOpen, Zap, Target, Award } from "lucide-react";
import { allEpisodes } from "@/data";
import { actions, levelFromXp, useProgress } from "@/lib/store";

const badgeEmoji: Record<string, string> = {
  "Ink Trail Tracker": "🔦",
  "Cat Tracker": "🐾",
  "Time Traveller": "⏳",
  "Machine Interrogator": "🤖",
  "River Guardian": "🌊",
  "Tomorrow's Witness": "📡",
};

export default function DashboardPage() {
  const p = useProgress();
  const { level, title, into, need } = levelFromXp(p.xp);
  const pct = Math.round((into / need) * 100);
  const completed = Object.keys(p.completed).length;

  const accuracy =
    completed === 0
      ? 0
      : Math.round(
          Object.values(p.completed).reduce((n, r) => n + (r.score / r.total) * 100, 0) /
            completed,
        );

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8">
      <p className="hud hud-cyan">STUDENT PROGRESS DASHBOARD</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-bold uppercase tracking-tight text-paper md:text-5xl">
          Mission Control
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          {p.displayName && (
            <span className="border border-holo/60 bg-holodim/30 px-4 py-2.5 font-display text-sm font-semibold tracking-widest text-holo">
              WELCOME, {p.displayName}
            </span>
          )}
          <button
            onClick={() => actions.signOut()}
            className="hud border border-hair px-4 py-3 text-steel transition-colors hover:border-mag hover:text-mag"
          >
            GANTI AKUN
          </button>
        </div>
      </div>
      <p className="mt-3 max-w-[60ch] text-sm text-steel">
        Your reading, vocabulary, and comprehension data — stored on this device and mirrored
        to the classroom server.
      </p>

      {/* ---------- core stats ---------- */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { k: "TOTAL XP", v: `${p.xp}`, sub: title, icon: Zap, accent: "text-holo" },
          { k: "READING STREAK", v: `${p.streak}`, sub: "consecutive days", icon: Flame, accent: "text-amberx" },
          { k: "EPISODES DONE", v: `${completed}/${allEpisodes.length}`, sub: "live stories", icon: BookOpen, accent: "text-ok" },
          { k: "WORDS COLLECTED", v: `${p.vocab.length}`, sub: "in your lexicon", icon: Target, accent: "text-mag" },
        ].map((s, i) => (
          <motion.div
            key={s.k}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="ticks border border-hair bg-glass p-5"
          >
            <p className="hud flex items-center gap-2">
              <s.icon size={12} /> {s.k}
            </p>
            <p className={`mt-3 font-mono text-4xl font-semibold ${s.accent}`}>{s.v}</p>
            <p className="mt-1 text-xs text-steel">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* ---------- level core ---------- */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="ticks border border-holo/50 bg-[radial-gradient(ellipse_at_top,rgba(79,227,255,0.12),transparent_65%)] p-6">
          <p className="hud hud-cyan">XP CORE · LEVEL {level}</p>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative grid h-24 w-24 shrink-0 place-items-center">
              <svg viewBox="0 0 96 96" className="absolute inset-0 -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="#1C2942" strokeWidth="6" fill="none" />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="#4FE3FF"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 251" }}
                  animate={{ strokeDasharray: `${(pct / 100) * 251} 251` }}
                  transition={{ duration: 0.9 }}
                />
              </svg>
              <span className="font-mono text-2xl font-semibold text-holo">{level}</span>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-paper">{title}</p>
              <p className="mt-1 text-sm text-steel">
                {into} / {need} XP to the next level
              </p>
              <div className="mt-3 h-1.5 w-40 bg-glass2">
                <div className="h-full bg-gradient-to-r from-holo to-mag" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-hair pt-4">
            <div>
              <p className="hud">AVG COMPREHENSION</p>
              <p className="mt-1 font-mono text-xl text-paper">{accuracy}%</p>
            </div>
            <div>
              <p className="hud">CADET ID</p>
              <p className="mt-1 truncate font-mono text-sm text-steel">{p.studentId || "—"}</p>
            </div>
          </div>
        </div>

        {/* ---------- episode records ---------- */}
        <div className="border border-hair bg-glass p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-paper">Episode records</h2>
            <span className="hud">BEST SCORES</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {allEpisodes.map((ep) => {
              const rec = p.completed[ep.slug];
              const pctScore = rec ? Math.round((rec.score / rec.total) * 100) : 0;
              return (
                <Link
                  key={ep.slug}
                  href={`/episode/${ep.slug}`}
                  className="group flex items-center gap-4 border border-hair px-3 py-3 transition-colors hover:border-holo/60"
                >
                  <span
                    className={`hud w-16 shrink-0 ${
                      ep.level === "junior" ? "text-ok" : "text-mag"
                    }`}
                  >
                    {ep.level === "junior" ? "SMP" : "SMA"}·{ep.no}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-paper group-hover:text-holo">
                      {ep.title}
                    </span>
                    <span className="mt-1.5 block h-1 w-full bg-glass2">
                      <span
                        className={`block h-full ${rec ? "bg-ok" : "bg-hair"}`}
                        style={{ width: `${rec ? pctScore : 0}%` }}
                      />
                    </span>
                  </span>
                  <span className="w-20 shrink-0 text-right font-mono text-xs text-steel">
                    {rec ? `${rec.score}/${rec.total}` : "NOT READ"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* ---------- badges + vocab ---------- */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="border border-hair bg-glass p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-paper">
              <Trophy size={18} className="text-amberx" /> Achievement badges
            </h2>
            <span className="hud">{p.badges.length} UNLOCKED</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {allEpisodes.map((ep) => {
              const got = p.badges.includes(ep.badge);
              return (
                <div
                  key={ep.badge}
                  className={`border p-3 text-center transition-all ${
                    got ? "border-amberx/60 bg-amberx/8" : "border-hair opacity-45"
                  }`}
                >
                  <p className="text-2xl">{got ? badgeEmoji[ep.badge] ?? "🏅" : "🔒"}</p>
                  <p className="mt-1.5 text-xs font-semibold text-paper">{ep.badge}</p>
                  <p className="hud mt-1">{got ? "UNLOCKED" : "LOCKED"}</p>
                </div>
              );
            })}
          </div>
          {p.badges.length === 0 && (
            <p className="mt-4 flex items-center gap-2 text-sm text-steel">
              <Award size={15} /> Finish an episode's comprehension game to earn your first badge.
            </p>
          )}
        </div>

        <div className="border border-hair bg-glass p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-paper">My lexicon</h2>
            <span className="hud">{p.vocab.length} WORDS</span>
          </div>
          {p.vocab.length === 0 ? (
            <p className="mt-4 text-sm text-steel">
              Tap a glowing word inside any speech bubble to collect it here.
            </p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {p.vocab.map((w) => (
                <span
                  key={w}
                  className="border border-holo/50 bg-holodim/30 px-2.5 py-1.5 font-mono text-xs text-holobright"
                >
                  {w}
                </span>
              ))}
            </div>
          )}
          <div className="mt-6 border-t border-hair pt-4">
            <p className="hud">DAILY MISSIONS</p>
            <div className="mt-3 space-y-2">
              {[
                { l: "Read one full episode", done: p.missionRead },
                { l: "Collect 5 vocabulary words", done: p.missionVocab },
                { l: "Score 70%+ on a comprehension run", done: p.missionQuiz },
              ].map((m) => (
                <div key={m.l} className="flex items-center gap-3 text-sm">
                  <span
                    className={`grid h-5 w-5 place-items-center border text-[10px] ${
                      m.done ? "border-ok text-ok" : "border-hair text-steel"
                    }`}
                  >
                    {m.done ? "✓" : ""}
                  </span>
                  <span className={m.done ? "text-paper line-through decoration-steel" : "text-steel"}>
                    {m.l}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/junior"
          className="border border-holo bg-holodim/40 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo hover:bg-holo hover:text-ink"
        >
          Junior High hub
        </Link>
        <Link
          href="/senior"
          className="border border-mag bg-mag/10 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-mag hover:bg-mag hover:text-ink"
        >
          Senior High hub
        </Link>
        <Link
          href="/teacher"
          className="border border-hair px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-steel hover:border-paper hover:text-paper"
        >
          Teacher Corner
        </Link>
      </div>
    </div>
  );
}
