import type { Metadata } from "next";
import Link from "next/link";
import { allEpisodes, levels } from "@/data";
import EpisodeCard from "@/components/EpisodeCard";
import LevelHub from "@/components/LevelHub";

export const metadata: Metadata = {
  title: "Junior High School (A1–A2) — BEYOND THE CLASSROOM",
};

export default function JuniorPage() {
  const info = levels.junior;
  const eps = allEpisodes.filter((e) => e.level === "junior");
  return <LevelHub info={info} episodes={eps} sibling="/senior" siblingLabel="Senior High portal" />;
}
