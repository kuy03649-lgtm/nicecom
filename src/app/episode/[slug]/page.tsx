import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allEpisodes, getEpisode } from "@/data";
import ComicReader from "@/components/ComicReader";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allEpisodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ep = getEpisode(slug);
  return {
    title: ep ? `${ep.title} — BEYOND THE CLASSROOM` : "Episode — BEYOND THE CLASSROOM",
    description: ep?.intro,
  };
}

export default async function EpisodePage({ params }: Params) {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) notFound();

  return (
    <div>
      {/* ---------- episode title plate ---------- */}
      <header className="relative overflow-hidden border-b border-hair">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ep.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="scanlines absolute inset-0 opacity-50" />

        <div className="relative mx-auto max-w-[1180px] px-4 py-12 md:px-6 md:py-16">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={ep.level === "junior" ? "/junior" : "/senior"}
              className="hud border border-hair bg-ink/75 px-3 py-2 text-steel hover:border-holo hover:text-holo"
            >
              ← {ep.level === "junior" ? "JUNIOR HIGH" : "SENIOR HIGH"}
            </Link>
            <span
              className={`hud border px-2 py-1.5 ${
                ep.level === "junior" ? "border-ok/70 text-ok" : "border-mag/70 text-mag"
              }`}
            >
              {ep.difficulty}
            </span>
            <span className="hud">{ep.subtitle}</span>
          </div>

          <h1
            className="mt-5 max-w-[18ch] font-display font-bold uppercase leading-[0.95] tracking-[-0.01em] text-paper text-shadow-ink"
            style={{ fontSize: "clamp(2.1rem, 5.2vw, 4.2rem)" }}
          >
            {ep.title}
          </h1>

          <p className="mt-5 max-w-[64ch] font-story text-lg italic leading-relaxed text-paper/90 md:text-xl">
            {ep.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {ep.focus.map((f) => (
              <span key={f} className="hud border border-hair bg-ink/80 px-2.5 py-1.5 text-steel">
                {f}
              </span>
            ))}
          </div>

          {/* cast strip */}
          <div className="mt-8 flex flex-wrap gap-3">
            {ep.characters.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 border border-hair bg-ink/80 px-3 py-2.5"
              >
                <span className="grid h-9 w-9 place-items-center border border-holo/50 bg-holodim/40 font-display text-sm font-bold text-holo">
                  {c.name
                    .split(" ")
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-paper">{c.name}</span>
                  <span className="hud">{c.role}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ---------- the reader ---------- */}
      <ComicReader episode={ep} />

      <div className="mx-auto max-w-[1180px] px-4 pb-16 md:px-6">
        <div className="border-t border-hair pt-6">
          <p className="hud hud-cyan">EPISODE COMPLETE FLOW</p>
          <ol className="mt-3 flex flex-wrap gap-2">
            {[
              "Read panels",
              "Make story choices",
              "Solve mid-story challenges",
              "Vocabulary corner",
              "Comprehension game",
              "Claim XP & badge",
            ].map((s, i) => (
              <li key={s} className="hud flex items-center gap-2 border border-hair px-3 py-2">
                <span className="text-holo">{String(i + 1).padStart(2, "0")}</span> {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
