"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Lock } from "lucide-react";
import type { Episode } from "@/data/types";
import { useProgress } from "@/lib/store";

export default function EpisodeCard({
  ep,
  index = 0,
  locked = false,
  lockTitle,
}: {
  ep?: Episode;
  index?: number;
  locked?: boolean;
  lockTitle?: string;
}) {
  const p = useProgress();

  if (locked || !ep) {
    return (
      <div className="group relative flex min-h-[230px] flex-col justify-end overflow-hidden border border-hair bg-glass p-5 opacity-75">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 grayscale"
          style={{ backgroundImage: "url(/images/portal-junior.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <div className="relative">
          <span className="hud flex items-center gap-1.5 text-steel">
            <Lock size={12} /> UPCOMING TRANSMISSION
          </span>
          <h3 className="mt-2 font-display text-xl font-semibold text-steel">
            {lockTitle ?? "Locked episode"}
          </h3>
          <p className="mt-2 text-sm text-steel2">Unlocks in the next release wave.</p>
        </div>
      </div>
    );
  }

  const rec = p.completed[ep.slug];
  const isJunior = ep.level === "junior";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative overflow-hidden border border-hair bg-glass transition-colors hover:border-holo/60"
    >
      <Link href={`/episode/${ep.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${ep.image})`, backgroundPosition: "center" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <span
              className={`hud border px-2 py-1 ${
                isJunior ? "border-ok/70 bg-ink/80 text-ok" : "border-mag/70 bg-ink/80 text-mag"
              }`}
            >
              {isJunior ? "JUNIOR" : "SENIOR"} · {ep.difficulty}
            </span>
          </div>
          {rec && (
            <span className="hud absolute right-3 top-3 flex items-center gap-1 border border-ok/70 bg-ink/85 px-2 py-1 text-ok">
              <CheckCircle2 size={12} /> {rec.score}/{rec.total}
            </span>
          )}
          <span className="hud absolute bottom-3 right-3 flex items-center gap-1.5 bg-ink/85 px-2 py-1 text-steel">
            <Clock size={12} /> {ep.minutes} MIN · {ep.steps.length} PANELS
          </span>
        </div>

        <div className="p-5">
          <p className="hud hud-cyan">
            EPISODE {String(ep.no).padStart(2, "0")} · {ep.subtitle.split("·")[1]?.trim() ?? ""}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold leading-tight text-paper transition-colors group-hover:text-holo">
            {ep.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-steel">{ep.intro}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {ep.focus.slice(0, 3).map((f) => (
              <span key={f} className="hud border border-hair px-2 py-1 text-steel2">
                {f}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-hair pt-3">
            <span className="hud">
              {ep.vocab.length} WORDS · {ep.quiz.length} QUESTIONS
            </span>
            <span className="flex items-center gap-1 font-display text-sm font-semibold text-holo">
              {rec ? "Re-read" : "Start episode"}
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
