import {
  pgTable,
  serial,
  text,
  integer,
  jsonb,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/** Server-side mirror of a student's reading progress. */
export const studentProgress = pgTable(
  "student_progress",
  {
    id: serial("id").primaryKey(),
    studentId: text("student_id").notNull(),
    displayName: text("display_name").notNull().default("Cadet"),
    xp: integer("xp").notNull().default(0),
    episodesCompleted: jsonb("episodes_completed").$type<string[]>().notNull().default([]),
    badges: jsonb("badges").$type<string[]>().notNull().default([]),
    vocabCollected: jsonb("vocab_collected").$type<string[]>().notNull().default([]),
    bestScores: jsonb("best_scores").$type<Record<string, number>>().notNull().default({}),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [uniqueIndex("student_progress_uidx").on(table.studentId)],
);
