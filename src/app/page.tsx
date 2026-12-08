"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Flame,
  Sparkles,
  Target,
  ChevronRight,
  Zap,
} from "lucide-react";
import { allEpisodes, dailyMissions, levels, wordOfTheDay } from "@/data";
import EpisodeCard from "@/components/EpisodeCard";
import { actions, levelFromXp, useProgress } from "@/lib/store";

const fade = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const p = useProgress();
  const { level, title, into, need } = levelFromXp(p.xp);
  const resumeEp = p.resume ? allEpisodes.find((e) => e.slug === p.resume!.slug) : undefined;
  const completedCount = Object.keys(p.completed).length;
  const { word, episode } = wordOfTheDay();
  const missions = dailyMissions(completedCount, p.vocab.length);
  const missionDone = [p.missionRead, p.missionVocab, p.missionQuiz];

  return (
    <div className="relative">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[92vh] overflow-hidden border-b border-hair">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="scanlines absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-holo/10 to-transparent sweep" />

        {/* vector chrome */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-60" aria-hidden>
          <line x1="6%" y1="0" x2="6%" y2="100%" stroke="#1C2942" strokeWidth="1" />
          <line x1="94%" y1="0" x2="94%" y2="100%" stroke="#1C2942" strokeWidth="1" />
          <circle cx="94%" cy="28%" r="4" fill="#4FE3FF" />
          <circle cx="6%" cy="72%" r="3" fill="#FF4FA3" />
        </svg>

        <div className="relative mx-auto flex min-h-[92vh] max-w-[1240px] flex-col justify-center px-5 py-20 md:px-8">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.22em" }}
            transition={{ duration: 1 }}
            className="hud hud-cyan"
          >
            SMP NEGERI · SMA NEGERI · ENGLISH A1 → B2
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[15ch] font-display font-bold uppercase leading-[0.92] tracking-[-0.02em] text-paper text-shadow-ink"
            style={{ fontSize: "clamp(2.7rem, 7.4vw, 6.2rem)" }}
          >
            Beyond the{" "}
            <span className="bg-gradient-to-r from-holo via-holobright to-mag bg-clip-text text-transparent">
              Classroom
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <span className="border-l-2 border-mag pl-3 font-story text-lg italic text-paper/90 md:text-2xl">
              Read. Explore. Choose Your Adventure. Learn English!
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-steel md:text-base"
          >
            A futuristic anime comic universe where every panel is a lesson in disguise.
            Tap glowing words for their Indonesian meaning, make choices that rewrite the
            scene, and earn XP while you read English for the joy of it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/junior"
              className="group flex items-center gap-3 border border-holo bg-holodim/40 px-6 py-4 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
            >
              Enter Junior High <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/senior"
              className="group flex items-center gap-3 border border-mag bg-mag/10 px-6 py-4 font-display text-sm font-semibold uppercase tracking-widest text-mag transition-all hover:bg-mag hover:text-ink"
            >
              Enter Senior High <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mt-12 grid max-w-3xl grid-cols-2 gap-px border border-hair bg-hair sm:grid-cols-4"
          >
            {[
              { k: "EPISODES", v: `${allEpisodes.length}` },
              { k: "ILLUSTRATED PANELS", v: `${allEpisodes.reduce((n, e) => n + e.steps.length, 0)}` },
              { k: "VOCABULARY", v: `${allEpisodes.reduce((n, e) => n + e.vocab.length, 0)}` },
              { k: "QUIZ QUESTIONS", v: `${allEpisodes.reduce((n, e) => n + e.quiz.length, 0)}` },
            ].map((s) => (
              <div key={s.k} className="bg-ink/85 px-4 py-3.5">
                <dt className="hud">{s.k}</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-holo">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ================= CONTINUE + XP ================= */}
      <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* continue reading */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fade}
            className="ticks relative overflow-hidden border border-hair bg-glass p-6"
          >
            <p className="hud hud-cyan">CONTINUE READING</p>
            {resumeEp ? (
              <>
                <h2 className="mt-3 font-display text-2xl font-semibold text-paper">
                  {resumeEp.title}
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm text-steel">
                  You stopped at panel {p.resume!.step + 1} of {resumeEp.steps.length}. The
                  ink is still glowing.
                </p>
                <Link
                  href={`/episode/${resumeEp.slug}`}
                  className="mt-5 inline-flex items-center gap-2 border border-holo bg-holodim/40 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
                >
                  Resume <ChevronRight size={15} />
                </Link>
              </>
            ) : (
              <>
                <h2 className="mt-3 font-display text-2xl font-semibold text-paper">
                  No transmission yet — start with Episode 01
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm text-steel">
                  {allEpisodes[0].title} — a glowing ink trail, a locked locker, and an
                  English clue nobody wrote down twice.
                </p>
                <Link
                  href={`/episode/${allEpisodes[0].slug}`}
                  className="mt-5 inline-flex items-center gap-2 border border-holo bg-holodim/40 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
                >
                  Begin first episode <ChevronRight size={15} />
                </Link>
              </>
            )}

            <div className="mt-6 grid gap-px border-t border-hair bg-hair pt-px sm:grid-cols-3">
              {[
                { k: "XP CORE", v: `${p.xp}`, icon: Zap },
                { k: "LEVEL", v: `${level} · ${title}`, icon: Target },
                { k: "STREAK", v: `${p.streak} days`, icon: Flame },
              ].map((s) => (
                <div key={s.k} className="bg-glass px-4 py-3">
                  <p className="hud flex items-center gap-1.5">
                    <s.icon size={11} /> {s.k}
                  </p>
                  <p className="mt-1 font-mono text-lg text-paper">{s.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 h-1.5 w-full bg-glass2">
              <div
                className="h-full bg-gradient-to-r from-holo to-mag transition-all"
                style={{ width: `${(into / need) * 100}%` }}
              />
            </div>
          </motion.div>

          {/* vocab of the day */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fade}
            className="ticks relative overflow-hidden border border-holo/50 bg-[radial-gradient(ellipse_at_top,rgba(79,227,255,0.14),transparent_65%)] p-6"
          >
            <p className="hud hud-cyan flex items-center gap-2">
              <Sparkles size={12} /> VOCABULARY CHALLENGE OF THE DAY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper">{word.word}</h2>
            <p className="mt-1 font-mono text-sm text-holobright">
              {word.ipa} · {word.pos}
            </p>
            <div className="mt-4 space-y-2 border-l-2 border-mag pl-3 text-sm">
              <p className="text-paper/90">{word.en}</p>
              <p className="text-paper/90">{word.id}</p>
            </div>
            <p className="mt-4 font-story italic leading-relaxed text-holobright">
              “{word.example}”
            </p>
            <p className="hud mt-3">FROM: {episode.title}</p>
            <Link
              href={`/episode/${episode.slug}`}
              className="mt-5 inline-flex items-center gap-2 border border-holo px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
            >
              Practise in story <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= PORTALS ================= */}
      <section className="mx-auto max-w-[1240px] px-5 pb-6 md:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="hud hud-cyan">TWO LEARNING PORTALS</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-paper md:text-4xl">
              Choose your level
            </h2>
          </div>
          <span className="hidden hud md:block">SMP · A1–A2 &nbsp;/&nbsp; SMA · A2–B1</span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[7fr_5fr]">
          {(["junior", "senior"] as const).map((k, i) => {
            const info = levels[k];
            const eps = allEpisodes.filter((e) => e.level === k);
            return (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative min-h-[380px] overflow-hidden border ${
                  i === 0 ? "lg:min-h-[460px]" : ""
                } border-hair`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] group-hover:scale-105"
                  style={{ backgroundImage: `url(${info.portalImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
                <div className="scanlines absolute inset-0 opacity-50" />

                <div className="relative flex h-full flex-col justify-end p-6">
                  <span
                    className={`hud w-fit border px-2 py-1 ${
                      k === "junior" ? "border-ok/70 text-ok" : "border-mag/70 text-mag"
                    }`}
                  >
                    {info.grades} · {info.cefr}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-paper md:text-4xl">
                    {info.name}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-sm text-paper/80">{info.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {info.focus.slice(0, 4).map((f) => (
                      <span key={f} className="hud border border-hair bg-ink/70 px-2 py-1 text-steel">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="hud">{eps.length} EPISODES LIVE</span>
                    <Link
                      href={`/${k}`}
                      className="flex items-center gap-2 border border-holo bg-holodim/50 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all group-hover:bg-holo group-hover:text-ink"
                    >
                      Open portal <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="hud hud-cyan">FEATURED ADVENTURES</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-paper md:text-4xl">
              Six stories, live now
            </h2>
          </div>
          <Link href="/junior" className="hud border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo">
            VIEW ALL <ArrowRight size={12} className="ml-1 inline" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allEpisodes.map((ep, i) => (
            <EpisodeCard key={ep.slug} ep={ep} index={i} />
          ))}
        </div>
      </section>

      {/* ================= MISSIONS ================= */}
      <section className="border-y border-hair bg-ink2/60">
        <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="hud hud-cyan">DAILY READING MISSIONS</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-paper">
                Small missions, real progress
              </h2>
              <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-steel">
                Missions reset every day. They are built to nudge, not to punish — miss a
                day and your streak simply starts again tomorrow.
              </p>
              <div className="mt-5 flex items-center gap-4">
                <div className="flex items-center gap-2 text-amberx">
                  <Flame size={20} />
                  <span className="font-mono text-2xl font-semibold">{p.streak}</span>
                  <span className="hud text-steel">DAY STREAK</span>
                </div>
                <div className="h-8 w-px bg-hair" />
                <div>
                  <p className="font-mono text-2xl font-semibold text-holo">{p.xp}</p>
                  <p className="hud">TOTAL XP</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {missions.map((m, i) => {
                const done = missionDone[i];
                const pct = Math.min(100, (m.progress / m.goal) * 100);
                return (
                  <div
                    key={m.id}
                    className={`flex items-center gap-4 border px-4 py-4 transition-all ${
                      done ? "border-ok/60 bg-ok/8" : "border-hair bg-glass"
                    }`}
                  >
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center border ${
                        done ? "border-ok text-ok" : "border-hair text-steel"
                      }`}
                    >
                      {done ? <BookOpen size={17} /> : <Target size={17} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-sm text-paper">{m.label}</p>
                        <span className="hud shrink-0 text-amberx">+{m.xp} XP</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-glass2">
                        <div
                          className={`h-full transition-all ${done ? "bg-ok" : "bg-holo"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <span className="hud hidden w-16 text-right sm:block">
                      {m.progress}/{m.goal}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CREDITS ================= */}
      <footer className="mx-auto max-w-[1240px] px-5 py-12 md:px-8">
        <div className="flex flex-col gap-6 border-t border-hair pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xl font-bold uppercase tracking-[0.16em] text-paper">
              Beyond<span className="text-holo"> · </span>The Classroom
            </p>
            <p className="mt-2 max-w-[52ch] text-sm text-steel">
              An immersive English learning adventure for Indonesian teenagers. Illustrated
              with original anime key art, built for phones first.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/teacher" className="hud border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo">
              TEACHER CORNER
            </Link>
            <Link href="/dashboard" className="hud border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo">
              PROGRESS DASHBOARD
            </Link>
          </div>
          <p className="hud">created by nis.azalea</p>
        </div>
      </footer>
    </div>
  );
}
