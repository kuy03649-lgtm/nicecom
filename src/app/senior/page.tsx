import type { Metadata } from "next";
import { allEpisodes, levels } from "@/data";
import LevelHub from "@/components/LevelHub";

export const metadata: Metadata = {
  title: "Senior High School (A2–B1) — BEYOND THE CLASSROOM",
};

export default function SeniorPage() {
  const info = levels.senior;
  const eps = allEpisodes.filter((e) => e.level === "senior");
  return <LevelHub info={info} episodes={eps} sibling="/junior" siblingLabel="Junior High portal" />;
}
