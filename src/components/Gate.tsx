"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Play,
  RefreshCw,
  Volume2,
} from "lucide-react";
import { actions, hydrate, levelFromXp, useProgress } from "@/lib/store";
import { Logo } from "./Hud";
import { speak } from "@/lib/sound";

const menu = [
  {
    href: "/junior",
    label: "JUNIOR HIGH",
    desc: "A1–A2 · grades 7–9",
    icon: Rocket,
    accent: "border-ok/60 text-ok hover:bg-ok hover:text-ink",
  },
  {
    href: "/senior",
    label: "SENIOR HIGH",
    desc: "A2–B1 · grades 10–12",
    icon: GraduationCap,
    accent: "border-mag/60 text-mag hover:bg-mag hover:text-ink",
  },
  {
    href: "/dashboard",
    label: "DASHBOARD",
    desc: "XP, badges, streak",
    icon: LayoutDashboard,
    accent: "border-holo/60 text-holo hover:bg-holo hover:text-ink",
  },
  {
    href: "/teacher",
    label: "TEACHER CORNER",
    desc: "Objectives & answer keys",
    icon: BookOpen,
    accent: "border-amberx/60 text-amberx hover:bg-amberx hover:text-ink",
  },
];

export default function Gate() {
  const p = useProgress();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    hydrate();
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  const show = ready && !entered;
  const stage: "create" | "welcome" = p.displayName ? "welcome" : "create";
  const { level, title } = levelFromXp(p.xp);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 2) {
      setError("Nama akun minimal 2 karakter.");
      return;
    }
    setError("");
    actions.createAccount(clean);
    if (p.sound) speak(`Welcome, ${clean}.`, { rate: 0.9 });
  };

  const open = (href: string) => {
    setEntered(true);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="gate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-[80] overflow-y-auto"
        >
          {/* surface */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/hero.jpg)" }}
          />
          <div className="absolute inset-0 bg-ink/88" />
          <div className="scanlines absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-holo/15 to-transparent sweep" />

          <div className="relative flex min-h-full items-center justify-center px-4 py-10">
            <AnimatePresence mode="wait">
              {stage === "create" ? (
                /* ---------------- CREATE ACCOUNT ---------------- */
                <motion.div
                  key="create"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.5 }}
                  className="ticks w-full max-w-lg border border-holo/50 bg-glass/95 p-6 shadow-[0_0_80px_-30px_rgba(79,227,255,0.8)] backdrop-blur md:p-8"
                >
                  <div className="flex items-center gap-3">
                    <Logo size={40} />
                    <div>
                      <p className="hud hud-cyan">IDENTITY CORE · CREATE ACCOUNT</p>
                      <h1 className="font-display text-xl font-bold uppercase tracking-[0.1em] text-paper">
                        Beyond the Classroom
                      </h1>
                    </div>
                  </div>

                  <div className="hair-x my-5" />

                  <p className="font-story text-lg italic leading-relaxed text-paper/85">
                    Buat akun dulu sebelum memilih menu. Nama kamu akan tampil di setiap
                    halaman yang terbuka.
                  </p>

                  <form onSubmit={submit} className="mt-6">
                    <label htmlFor="acc-name" className="hud block">
                      NAMA AKUN
                    </label>
                    <input
                      id="acc-name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      autoFocus
                      maxLength={24}
                      placeholder="contoh: Nadia Putri"
                      className="mt-2 w-full border border-hair bg-ink px-4 py-3.5 font-display text-lg text-paper outline-none transition-colors placeholder:text-steel2 focus:border-holo"
                    />
                    {error && <p className="mt-2 hud text-bad">{error}</p>}

                    <button
                      type="submit"
                      className="mt-5 flex w-full items-center justify-center gap-2 border border-holo bg-holodim/45 px-6 py-4 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
                    >
                      Buat akun &amp; lanjut <Play size={16} />
                    </button>
                  </form>

                  <div className="mt-5 space-y-1.5 border-t border-hair pt-4">
                    <p className="hud flex items-center gap-2">
                      <Volume2 size={12} className="text-holo" /> SUARA AKTIF — dialog &amp; kosakata dibacakan jelas
                    </p>
                    <p className="hud">
                      XP, BADGE &amp; VOCAB DISIMPAN DI PERANGKAT INI + SERVER KELAS
                    </p>
                  </div>
                </motion.div>
              ) : (
                /* ---------------- WELCOME + MENU ---------------- */
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="ticks w-full max-w-3xl border border-holo/50 bg-glass/95 p-6 shadow-[0_0_90px_-30px_rgba(79,227,255,0.85)] backdrop-blur md:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="hud hud-cyan">IDENTITY VERIFIED · SESSION OPEN</p>
                    <span className="hud">
                      LV {level} · {title} · {p.xp} XP
                    </span>
                  </div>

                  <p className="mt-6 font-display text-lg uppercase tracking-[0.3em] text-steel">
                    Welcome,
                  </p>
                  <motion.h2
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.6 }}
                    className="mt-1 break-words font-display font-bold uppercase leading-[0.95] tracking-tight text-transparent"
                    style={{
                      fontSize: "clamp(2.4rem, 8vw, 4.6rem)",
                      backgroundImage:
                        "linear-gradient(100deg, #4FE3FF 0%, #9DF2FF 45%, #FF4FA3 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                    }}
                  >
                    {p.displayName}
                  </motion.h2>

                  <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-steel">
                    Pilih menu di bawah — halaman akan terbuka dari sini. Kamu juga bisa
                    membuka menu kiri (desktop) atau menu ☰ di atas (mobile) kapan saja.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {menu.map((m, i) => (
                      <motion.button
                        key={m.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + i * 0.07 }}
                        onClick={() => open(m.href)}
                        className={`group flex items-center gap-3 border px-4 py-4 text-left transition-all ${m.accent}`}
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center border border-current">
                          <m.icon size={18} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-bold tracking-widest">
                            {m.label}
                          </span>
                          <span className="hud text-steel group-hover:text-current">
                            {m.desc}
                          </span>
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-hair pt-4">
                    <button
                      onClick={() => open("/episode/the-mystery-of-the-lost-notebook")}
                      className="flex items-center gap-2 border border-holo bg-holodim/40 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo transition-all hover:bg-holo hover:text-ink"
                    >
                      <Play size={15} /> Baca episode 01
                    </button>
                    <button
                      onClick={() => actions.signOut()}
                      className="hud flex items-center gap-1.5 border border-hair px-4 py-3 text-steel hover:border-mag hover:text-mag"
                    >
                      <RefreshCw size={12} /> GANTI AKUN
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
