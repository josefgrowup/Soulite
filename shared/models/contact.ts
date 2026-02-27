import { pgTable, serial, text, timestamp, varchar, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const LEAD_STATUSES = [
  "neu",
  "kontaktiert",
  "nicht_erreicht",
  "wiedervorlage",
  "abgelehnt",
  "erfolgreich",
] as const;

export type LeadStatus = typeof LEAD_STATUSES[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  neu: "Neu",
  kontaktiert: "Kontaktiert",
  nicht_erreicht: "Nicht erreicht",
  wiedervorlage: "Wiedervorlage",
  abgelehnt: "Abgelehnt",
  erfolgreich: "Erfolgreich",
};

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }),
  website: text("website"),
  phone: varchar("phone", { length: 50 }).notNull(),
  usage: varchar("usage", { length: 255 }),
  message: text("message"),
  notes: text("notes"),
  status: varchar("status", { length: 50 }).default("neu").notNull(),
  deletionStatus: varchar("deletion_status", { length: 30 }).default("active"),
  completedAt: timestamp("completed_at"),
  deletionReviewAt: timestamp("deletion_review_at"),
  deletionReviewDeadline: timestamp("deletion_review_deadline"),
  deletedAt: timestamp("deleted_at"),
  deletionExemptionReason: text("deletion_exemption_reason"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
  status: true,
  notes: true,
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;

export const todos = pgTable("todos", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  completed: boolean("completed").default(false).notNull(),
  priority: varchar("priority", { length: 20 }).default("normal").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertTodoSchema = createInsertSchema(todos).omit({
  id: true,
  createdAt: true,
});

export type Todo = typeof todos.$inferSelect;
export type InsertTodo = z.infer<typeof insertTodoSchema>;
