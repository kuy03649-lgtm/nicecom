"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Home,
  Rocket,
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Flame,
  Volume2,
  VolumeX,
} from "lucide-react";
import { actions, hydrate, levelFromXp, useProgress } from "@/lib/store";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/junior", label: "Junior High", icon: Rocket },
  { href: "/senior", label: "Senior High", icon: GraduationCap },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher", label: "Teacher Corner", icon: BookOpen },
];

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M24 3.5 42.5 14v20L24 44.5 5.5 34V14L24 3.5Z"
        stroke="#4FE3FF"
        strokeWidth="1.6"
        fill="rgba(79,227,255,0.06)"
      />
      <path
        d="M24 15.5c-3.2-2.4-6.6-3-10-2.6v16.2c3.4-.4 6.8.2 10 2.6 3.2-2.4 6.6-3 10-2.6V12.9c-3.4-.4-6.8.2-10 2.6Z"
        stroke="#EAF2FF"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="rgba(234,242,255,0.05)"
      />
      <path d="M24 15.5v16.2" stroke="#FF4FA3" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="20.5" stroke="#4FE3FF" strokeWidth="0.7" strokeDasharray="3 6" opacity="0.7" />
    </svg>
  );
}

const initials = (n: string) =>
  n
    .split(" ")
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Hud() {
  const pathname = usePathname();
  const p = useProgress();
  const [open, setOpen] = useState(false);
  const { level, into, need, title } = levelFromXp(p.xp);

  useEffect(() => {
    hydrate();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const pct = Math.round((into / need) * 100);
  const soundBtn = (
    <button
      onClick={() => actions.toggleSound()}
      aria-label={p.sound ? "Matikan suara" : "Nyalakan suara"}
      title={p.sound ? "Suara aktif — klik untuk mematikan" : "Suara mati — klik untuk menyalakan"}
      className={`grid h-9 w-9 place-items-center border transition-colors ${
        p.sound ? "border-holo/60 bg-holodim/40 text-holo" : "border-hair text-steel hover:text-paper"
      }`}
    >
      {p.sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );

  return (
    <>
      {/* ---------- Desktop mission rail ---------- */}
      <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-[78px] flex-col items-center justify-between border-r border-hair bg-ink2/90 py-5 backdrop-blur">
        <div className="flex flex-col items-center gap-4">
          <Link href="/" aria-label="Beyond the Classroom home" className="pulsering rounded-full">
            <Logo size={38} />
          </Link>

          {p.displayName ? (
            <Link
              href="/dashboard"
              title={`Welcome, ${p.displayName} — buka dashboard`}
              className="grid h-10 w-10 place-items-center border border-holo/60 bg-holodim/40 font-display text-sm font-bold text-holo transition-colors hover:bg-holo hover:text-ink"
            >
              {initials(p.displayName)}
            </Link>
          ) : (
            <span className="hud text-center leading-[1.4]">
              NO
              <br />
              USER
            </span>
          )}

          <div className="h-px w-8 bg-hair" />
          <nav className="flex flex-col items-center gap-1.5">
            {links.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  title={label}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`group relative grid h-11 w-11 place-items-center rounded-md border transition-all ${
                    active
                      ? "border-holo/60 bg-holodim/40 text-holo"
                      : "border-transparent text-steel hover:border-hair hover:bg-glass hover:text-paper"
                  }`}
                >
                  <Icon size={19} strokeWidth={1.7} />
                  <span className="hud pointer-events-none absolute left-[52px] z-50 hidden whitespace-nowrap border border-hair bg-glass px-2 py-1.5 text-paper group-hover:block">
                    {label}
                  </span>
                  {active && (
                    <span className="absolute -left-[1px] top-1/2 h-6 w-[2px] -translate-y-1/2 bg-holo" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3">
          {soundBtn}
          <div className="relative grid h-14 w-14 place-items-center">
            <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
              <circle cx="28" cy="28" r="24" stroke="#1C2942" strokeWidth="3" fill="none" />
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="#4FE3FF"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${(pct / 100) * 150.8} 150.8`}
              />
            </svg>
            <span className="font-mono text-[13px] font-semibold text-holo">{level}</span>
          </div>
          <span className="hud text-center leading-[1.5]">
            {into}
            <br />
            <span className="text-steel2">/{need}</span>
          </span>
          <div className="flex items-center gap-1 text-amberx" title={`${p.streak}-day reading streak`}>
            <Flame size={13} />
            <span className="font-mono text-xs font-semibold">{p.streak}</span>
          </div>
        </div>
      </aside>

      {/* ---------- Mobile top bar ---------- */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between gap-2 border-b border-hair bg-ink/95 px-4 py-2.5 backdrop-blur">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Logo size={28} />
          <span className="truncate font-display text-[13px] font-bold tracking-[0.14em] text-paper">
            BEYOND<span className="text-holo">·</span>THE CLASSROOM
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          {p.displayName && (
            <span className="hud hidden max-w-[110px] truncate border border-holo/50 px-2 py-1 text-holo sm:block">
              {p.displayName}
            </span>
          )}
          <span className="flex items-center gap-1 font-mono text-xs text-amberx">
            <Flame size={13} /> {p.streak}
          </span>
          <span className="rounded-full border border-holo/50 bg-holodim/40 px-2.5 py-1 font-mono text-[11px] text-holo">
            LV {level}
          </span>
          {soundBtn}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center border border-hair text-paper"
          >
            <span className="flex flex-col gap-[4px]">
              <i className="block h-[1.5px] w-4 bg-paper" />
              <i className="block h-[1.5px] w-4 bg-paper" />
              <i className="block h-[1.5px] w-4 bg-paper" />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[53px] z-40 border-b border-hair bg-ink2/98 backdrop-blur">
          <nav className="flex flex-col p-3">
            {p.displayName && (
              <p className="mb-2 border border-holo/50 bg-holodim/25 px-3 py-2.5 font-display text-sm font-semibold tracking-wide text-holo">
                WELCOME, {p.displayName}
              </p>
            )}
            {links.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 border-l-2 px-3 py-3 text-sm tracking-wide ${
                    active ? "border-holo bg-holodim/30 text-holo" : "border-transparent text-steel"
                  }`}
                >
                  <Icon size={17} /> {label}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-hair px-3 pt-3">
              <p className="hud">XP CORE · {title}</p>
              <div className="mt-2 h-1.5 w-full bg-glass2">
                <div className="h-full bg-holo transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* ---------- Mobile bottom XP dock ---------- */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex items-center justify-between gap-3 border-t border-hair bg-ink2/95 px-4 py-2 backdrop-blur">
        <span className="hud truncate">{p.displayName ? `WELCOME, ${p.displayName}` : title}</span>
        <div className="h-1 w-20 shrink-0 bg-glass2 sm:w-32">
          <div className="h-full bg-holo" style={{ width: `${pct}%` }} />
        </div>
        <span className="shrink-0 font-mono text-[11px] text-holo">{p.xp} XP</span>
        <Link
          href="/dashboard"
          className="hud shrink-0 border border-hair px-2 py-1 text-steel hover:border-holo hover:text-holo"
        >
          CORE
        </Link>
      </div>
    </>
  );
}
