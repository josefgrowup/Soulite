import { pgTable, serial, text, timestamp, varchar, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const DELETION_STATUSES = [
  "active",
  "completed",
  "deletion_review",
  "pending_deletion",
  "deleted",
  "exempt",
] as const;

export type DeletionStatus = typeof DELETION_STATUSES[number];

export const PROPOSAL_STATUSES = [
  "open",
  "confirmed",
  "postponed",
  "exempt",
  "auto_advanced",
] as const;

export type ProposalStatus = typeof PROPOSAL_STATUSES[number];

export const deletionProposals = pgTable("deletion_proposals", {
  id: serial("id").primaryKey(),
  contactId: integer("contact_id").notNull(),
  suggestedOn: timestamp("suggested_on").default(sql`CURRENT_TIMESTAMP`).notNull(),
  reviewDeadline: timestamp("review_deadline").notNull(),
  notified: boolean("notified").default(false).notNull(),
  autoAdvance: boolean("auto_advance").default(false).notNull(),
  status: varchar("status", { length: 30 }).default("open").notNull(),
  reviewedBy: varchar("reviewed_by", { length: 100 }),
  note: text("note"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertDeletionProposalSchema = createInsertSchema(deletionProposals).omit({
  id: true,
  createdAt: true,
});

export type DeletionProposal = typeof deletionProposals.$inferSelect;
export type InsertDeletionProposal = z.infer<typeof insertDeletionProposalSchema>;

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  recordType: varchar("record_type", { length: 50 }).notNull(),
  recordId: integer("record_id"),
  action: varchar("action", { length: 100 }).notNull(),
  performedBy: varchar("performed_by", { length: 100 }).default("system").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;

export const complianceDocuments = pgTable("compliance_documents", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  description: text("description"),
  url: text("url"),
  version: varchar("version", { length: 20 }),
  uploadedBy: varchar("uploaded_by", { length: 100 }).default("admin").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertComplianceDocumentSchema = createInsertSchema(complianceDocuments).omit({
  id: true,
  createdAt: true,
});

export type ComplianceDocument = typeof complianceDocuments.$inferSelect;
export type InsertComplianceDocument = z.infer<typeof insertComplianceDocumentSchema>;
