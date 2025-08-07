import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const fortuneReadings = pgTable("fortune_readings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  birthDate: date("birth_date").notNull(),
  birthTime: text("birth_time").notNull(),
  birthLocation: text("birth_location"),
  category: text("category").notNull(), // money, life, love, job, problem, all
  timespan: text("timespan").notNull(), // week, month, year
  scores: jsonb("scores").notNull(), // { iching: number, astrology: number, tarot: number, numerology: number, runes: number }
  dailyScores: jsonb("daily_scores").notNull(), // Array of { date: string, score: number, insights: string }
  insights: jsonb("insights").notNull(), // { bestDay: string, challengeDay: string, weeklyAdvice: string }
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFortuneReadingSchema = createInsertSchema(fortuneReadings).omit({
  id: true,
  createdAt: true,
});

export const fortuneRequestSchema = z.object({
  birthDate: z.string().min(1, "Birth date is required"),
  birthTime: z.string().min(1, "Birth time is required"),
  birthLocation: z.string().optional(),
  category: z.enum(["money", "life", "love", "job", "problem", "all"]),
  timespan: z.enum(["week", "month", "year"]),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertFortuneReading = z.infer<typeof insertFortuneReadingSchema>;
export type FortuneReading = typeof fortuneReadings.$inferSelect;
export type FortuneRequest = z.infer<typeof fortuneRequestSchema>;

export interface DailyScore {
  date: string;
  score: number;
  insights: string;
  rating: string;
}

export interface FortuneScores {
  iching: number;
  astrology: number;
  tarot: number;
  numerology: number;
  runes: number;
  average: number;
}

export interface FortuneInsights {
  bestDay: string;
  bestDayDescription: string;
  challengeDay: string;
  challengeDayDescription: string;
  weeklyAdvice: string;
}

export interface FortuneResult {
  scores: FortuneScores;
  dailyScores: DailyScore[];
  insights: FortuneInsights;
  category: string;
  timespan: string;
}
