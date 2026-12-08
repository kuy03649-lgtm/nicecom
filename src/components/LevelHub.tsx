"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeftRight, Layers, Lock, Sparkles } from "lucide-react";
import type { Episode, LevelInfo } from "@/data/types";
import EpisodeCard from "./EpisodeCard";

export default function LevelHub({
  info,
  episodes,
  sibling,
  siblingLabel,
}: {
  info: LevelInfo;
  episodes: Episode[];
  sibling: string;
  siblingLabel: string;
}) {
  const isJunior = info.key === "junior";
  const accent = isJunior ? "ok" : "mag";

  return (
    <div>
      {/* ---------- portal header ---------- */}
      <section className="relative overflow-hidden border-b border-hair">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${info.portalImage})` }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-r ${
            isJunior ? "from-ink via-ink/90 to-ink/30" : "from-ink via-ink/88 to-ink/35"
          }`}
        />
        <div className="scanlines absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <Link
            href="/"
            className="hud flex w-fit items-center gap-1.5 border border-hair bg-ink/70 px-3 py-2 text-steel hover:border-holo hover:text-holo"
          >
            <ArrowLeftRight size={13} /> HOME
          </Link>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-6 hud ${isJunior ? "text-ok" : "text-mag"}`}
          >
            {info.grades} · CEFR {info.cefr}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-3 max-w-[16ch] font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-paper md:text-6xl"
          >
            {info.name}
          </motion.h1>

          <p className="mt-4 max-w-[58ch] font-story text-lg italic text-paper/85 md:text-xl">
            {info.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-1.5">
            {info.focus.map((f) => (
              <span
                key={f}
                className="hud border border-hair bg-ink/75 px-2.5 py-1.5 text-steel"
              >
                {f}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/episode/${episodes[0].slug}`}
              className="flex items-center gap-2 border border-holo bg-holodim/50 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
            >
              <Sparkles size={15} /> Start episode 01
            </Link>
            <Link
              href={sibling}
              className="flex items-center gap-2 border border-hair bg-ink/70 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-steel transition-all hover:border-mag hover:text-mag"
            >
              <ArrowLeftRight size={15} /> Switch to {siblingLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- episodes ---------- */}
      <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="hud hud-cyan">LIVE EPISODES</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-paper">
              Read, choose, and unlock
            </h2>
          </div>
          <span className="hud flex items-center gap-2">
            <Layers size={13} /> {episodes.reduce((n, e) => n + e.steps.length, 0)} STEPS TOTAL
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((ep, i) => (
            <EpisodeCard key={ep.slug} ep={ep} index={i} />
          ))}
          {info.upcoming.map((t, i) => (
            <EpisodeCard key={t} locked lockTitle={t} index={i + episodes.length} />
          ))}
        </div>
      </section>

      {/* ---------- learning focus strip ---------- */}
      <section className="border-t border-hair bg-ink2/60">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-12 md:grid-cols-3 md:px-8">
          {[
            {
              t: "LANGUAGE FOCUS",
              d: info.focus.join(" · "),
            },
            {
              t: "HOW IT WORKS",
              d: "Read the panels, tap highlighted words for Indonesian meanings, make story choices, then unlock the vocabulary game and comprehension run.",
            },
            {
              t: "TEACHER SUPPORT",
              d: "Every episode ships with learning objectives, answer keys, and pre/while/post-reading activities aligned to Kurikulum Merdeka.",
              link: "/teacher",
            },
          ].map((b) => (
            <div key={b.t} className="border-l-2 border-holo pl-4">
              <p className="hud hud-cyan">{b.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">{b.d}</p>
              {b.link && (
                <Link
                  href={b.link}
                  className={`mt-3 inline-block hud border px-3 py-2 ${
                    accent === "ok" ? "border-ok/60 text-ok" : "border-mag/60 text-mag"
                  }`}
                >
                  OPEN TEACHER CORNER
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 pb-12 md:px-8">
        <p className="hud flex items-center gap-2 text-steel2">
          <Lock size={12} /> {info.upcoming.length} further transmissions are queued for the
          next release wave.
        </p>
      </div>
    </div>
  );
}
