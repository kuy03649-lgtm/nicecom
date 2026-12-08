import type { Metadata } from "next";
import Link from "next/link";
import { allEpisodes, levels } from "@/data";

export const metadata: Metadata = {
  title: "Teacher Corner — BEYOND THE CLASSROOM",
  description:
    "Learning objectives, Kurikulum Merdeka alignment, vocabulary lists, answer keys and pre/while/post-reading activities for every episode.",
};

const tierLabel: Record<string, string> = {
  beginner: "B",
  intermediate: "I",
  challenge: "C",
};

export default function TeacherPage() {
  return (
    <div>
      {/* ---------- header ---------- */}
      <header className="relative overflow-hidden border-b border-hair">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/teacher.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="scanlines absolute inset-0 opacity-50" />

        <div className="relative mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
          <p className="hud hud-cyan">TEACHER CORNER · INSTRUMENT PANEL</p>
          <h1
            className="mt-4 max-w-[16ch] font-display font-bold uppercase leading-[0.95] tracking-tight text-paper"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Teach with the comic universe
          </h1>
          <p className="mt-5 max-w-[62ch] font-story text-lg italic text-paper/90 md:text-xl">
            Everything behind the panels: objectives, language focus, vocabulary lists,
            comprehension answer keys, and ready-to-run pre-, while-, and post-reading
            activities.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#objectives"
              className="border border-holo bg-holodim/40 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-holo hover:bg-holo hover:text-ink"
            >
              Learning objectives
            </a>
            <a
              href="#keys"
              className="border border-hair bg-ink/70 px-5 py-3 font-display text-sm font-semibold uppercase tracking-widest text-steel hover:border-mag hover:text-mag"
            >
              Answer keys
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-14 md:px-8">
        {/* ---------- curriculum alignment ---------- */}
        <section id="objectives" className="scroll-mt-20">
          <p className="hud hud-cyan">KURIKULUM MERDEKA · CAPAIAN PEMBELAJARAN</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-paper">
            Alignment with English learning outcomes
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="border border-ok/50 bg-glass p-5">
              <p className="hud text-ok">SMP · FASE D &amp; E (GRADES 7–9)</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-paper/90">
                <li>
                  <span className="hud mr-2 text-holo">MENYIMAK</span> Learners understand the
                  main idea and some supporting details of short spoken texts such as
                  announcements, simple dialogues and short narratives.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">MEMBACA</span> Learners read short
                  simple texts — recounts, descriptions, short stories — and identify main
                  ideas, specific information and the writer&apos;s intent.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">BERBICARA</span> Learners interact using
                  simple present, simple past and present continuous to ask for and give
                  information about everyday events.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">MENULIS</span> Learners write short
                  connected texts (3–5 paragraphs) in the form of a recount or description
                  using linking words.
                </li>
              </ul>
              <p className="mt-4 border-t border-hair pt-3 text-xs text-steel">
                Episodes target A1–A2: familiar school settings, everyday vocabulary, and
                8–12 target words per story.
              </p>
            </div>

            <div className="border border-mag/50 bg-glass p-5">
              <p className="hud text-mag">SMA · FASE F (GRADES 10–12)</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-paper/90">
                <li>
                  <span className="hud mr-2 text-holo">MENYIMAK</span> Learners understand
                  longer spoken texts — interviews, discussions, speeches — including implied
                  meaning and the speaker&apos;s stance.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">MEMBACA</span> Learners read analytical
                  expositions, discussion texts, reports and narrative/reflective texts, then
                  evaluate arguments, evidence and language use.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">BERBICARA</span> Learners express and
                  defend opinions, argue a position, and discuss cause-and-effect relationships
                  in formal and informal settings.
                </li>
                <li>
                  <span className="hud mr-2 text-holo">MENULIS</span> Learners produce essays
                  (analytical exposition, discussion) of 300–500 words with clear thesis,
                  arguments, hedging and a conclusion.
                </li>
              </ul>
              <p className="mt-4 border-t border-hair pt-3 text-xs text-steel">
                Episodes target A2–B1 with B2-level vocabulary challenges (corpus, sentient,
                defamation, integrity).
              </p>
            </div>
          </div>
        </section>

        {/* ---------- teaching flow ---------- */}
        <section className="mt-14">
          <p className="hud hud-cyan">TEACHING INSTRUCTIONS · 3 × 45 MINUTES</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-paper">
            Pre-, while-, and post-reading
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                t: "PRE-READING",
                time: "10 MIN",
                items: [
                  "Display the episode cover only. Students write three predictions from the title and art.",
                  "Pre-teach 4 target words using the Lexicon cards (word, IPA, Indonesian meaning).",
                  "Set a purpose: “Read to find out which choice Nadia/Kirana should make.”",
                ],
              },
              {
                t: "WHILE-READING",
                time: "20 MIN",
                items: [
                  "Students read in pairs on phones; one reads the dialogue aloud using the audio toggle.",
                  "Pause at each DECISION POINT — vote as a class before clicking a branch.",
                  "Students log unknown words with the Collect Word button; require the example sentence.",
                ],
              },
              {
                t: "POST-READING",
                time: "15 MIN",
                items: [
                  "Run the Vocabulary Corner matching game as a 4-minute relay between pairs.",
                  "Complete the 13-question comprehension game individually; discuss every explanation.",
                  "Extend: write 80–100 words continuing the episode, or a third conditional imagining a different ending.",
                ],
              },
            ].map((b) => (
              <div key={b.t} className="border border-hair bg-glass p-5">
                <div className="flex items-center justify-between">
                  <p className="hud hud-cyan">{b.t}</p>
                  <span className="hud text-amberx">{b.time}</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-paper/85">
                  {b.items.map((i) => (
                    <li key={i} className="border-l-2 border-holo pl-3">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- per episode ---------- */}
        <section className="mt-14">
          <p className="hud hud-cyan">EPISODE PLANS · OBJECTIVES, VOCABULARY, ANSWER KEYS</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-paper">
            Six complete episode dossiers
          </h2>

          <div className="mt-6 space-y-6">
            {allEpisodes.map((ep) => (
              <article key={ep.slug} className="border border-hair bg-glass">
                <div className="flex flex-wrap items-center gap-3 border-b border-hair px-5 py-4">
                  <span
                    className={`hud border px-2 py-1 ${
                      ep.level === "junior" ? "border-ok/60 text-ok" : "border-mag/60 text-mag"
                    }`}
                  >
                    {ep.level === "junior" ? "SMP · A1–A2" : "SMA · A2–B1"}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-paper">{ep.title}</h3>
                  <Link
                    href={`/episode/${ep.slug}`}
                    className="hud ml-auto border border-hair px-3 py-2 text-steel hover:border-holo hover:text-holo"
                  >
                    OPEN EPISODE ↗
                  </Link>
                </div>

                <div className="grid gap-6 p-5 lg:grid-cols-3">
                  {/* objectives + focus */}
                  <div>
                    <p className="hud">LEARNING OBJECTIVES</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-paper/85">
                      <li>› Understand the main idea of a {ep.level === "junior" ? "short narrative" : "narrative / discussion text"}.</li>
                      <li>› Use {ep.focus[0]?.toLowerCase()} and {ep.focus[1]?.toLowerCase()} appropriately.</li>
                      <li>› Identify and use {ep.vocab.length} target words in context.</li>
                      <li>› Respond to comprehension and inference questions ({ep.quiz.length} items).</li>
                    </ul>
                    <p className="mt-4 hud">LANGUAGE FOCUS</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {ep.focus.map((f) => (
                        <span key={f} className="hud border border-hair px-2 py-1 text-steel">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* vocabulary */}
                  <div>
                    <p className="hud">VOCABULARY LIST · B = BEGINNER, I = INTERMEDIATE, C = CHALLENGE</p>
                    <ul className="mt-2 space-y-1 text-sm">
                      {ep.vocab.map((w) => (
                        <li key={w.word} className="flex gap-2 border-b border-hair/70 pb-1">
                          <span className="w-4 shrink-0 font-mono text-xs text-holo">
                            {tierLabel[w.tier]}
                          </span>
                          <span className="text-paper">
                            {w.word} <span className="text-steel">— {w.id}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* answer key */}
                  <div id="keys" className="scroll-mt-20">
                    <p className="hud">READING COMPREHENSION ANSWER KEY</p>
                    <ol className="mt-2 space-y-1 text-[13px]">
                      {ep.quiz.map((q, i) => (
                        <li key={i} className="flex gap-2 border-b border-hair/70 pb-1">
                          <span className="w-6 shrink-0 font-mono text-holo">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-paper">
                            <span className="font-mono text-ok">
                              {String.fromCharCode(65 + q.answer)}
                            </span>
                            <span className="text-steel"> — {q.options[q.answer]}</span>
                          </span>
                          <span className="hud ml-auto shrink-0">{q.kind}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- level recommendations ---------- */}
        <section className="mt-14 grid gap-4 md:grid-cols-2">
          {(["junior", "senior"] as const).map((k) => {
            const info = levels[k];
            return (
              <div key={k} className="border border-hair bg-glass p-5">
                <p className={`hud ${k === "junior" ? "text-ok" : "text-mag"}`}>
                  GRADE-LEVEL RECOMMENDATION · {info.grades}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-paper">
                  {info.name} — {info.cefr}
                </h3>
                <p className="mt-2 text-sm text-steel">{info.tagline}</p>
                <p className="mt-4 hud">SUGGESTED SCHEDULE</p>
                <p className="mt-2 text-sm text-paper/85">
                  {k === "junior"
                    ? "Two episodes per three-week cycle: read together in class once, then independently on devices for the second."
                    : "One episode per two weeks: first reading for gist, second for argument mapping, then a 300-word written response."}
                </p>
                <p className="mt-4 hud">ASSESSMENT</p>
                <p className="mt-2 text-sm text-paper/85">
                  {k === "junior"
                    ? "Use the 13-item comprehension game as formative assessment (KM-04 style feedback); target 70% before the post-reading task."
                    : "Treat the inference questions as critical-reading items; extend with an oral discussion scored on opinion, evidence and cohesion."}
                </p>
              </div>
            );
          })}
        </section>

        <p className="mt-12 border-t border-hair pt-6 text-center text-xs text-steel">
          BEYOND THE CLASSROOM — created by nis.azalea · Original anime illustrations ·
          Materials may be used freely in SMP Negeri and SMA Negeri classrooms.
        </p>
      </div>
    </div>
  );
}
