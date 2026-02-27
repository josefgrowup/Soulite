import {
  analyticsEvents, cookieConsents, contactSubmissions, todos,
  deletionProposals, auditLogs, complianceDocuments,
  type InsertAnalyticsEvent, type AnalyticsEvent,
  type InsertCookieConsent, type CookieConsent,
  type InsertContactSubmission, type ContactSubmission,
  type InsertTodo, type Todo,
  type InsertDeletionProposal, type DeletionProposal,
  type InsertAuditLog, type AuditLog,
  type InsertComplianceDocument, type ComplianceDocument,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, gte, and, count, asc, lte, isNull, isNotNull, inArray } from "drizzle-orm";

export interface IStorage {
  trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent>;
  trackEvents(events: InsertAnalyticsEvent[]): Promise<void>;
  saveConsent(consent: InsertCookieConsent): Promise<CookieConsent>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  updateContactStatus(id: number, status: string): Promise<ContactSubmission>;
  updateContactNotes(id: number, notes: string): Promise<ContactSubmission>;
  deleteContact(id: number): Promise<void>;
  getBasicStats(): Promise<any>;
  getAdvancedStats(): Promise<any>;
  getAllAnalyticsData(): Promise<any>;
  getTodos(): Promise<Todo[]>;
  createTodo(todo: InsertTodo): Promise<Todo>;
  updateTodo(id: number, data: Partial<InsertTodo>): Promise<Todo>;
  deleteTodo(id: number): Promise<void>;
  createAuditLog(entry: InsertAuditLog): Promise<AuditLog>;
  getAuditLogs(limit?: number): Promise<AuditLog[]>;
  getDeletionProposals(): Promise<(DeletionProposal & { contactName?: string; contactEmail?: string })[]>;
  createDeletionProposal(proposal: InsertDeletionProposal): Promise<DeletionProposal>;
  updateDeletionProposal(id: number, data: Partial<DeletionProposal>): Promise<DeletionProposal>;
  getComplianceDocuments(): Promise<ComplianceDocument[]>;
  createComplianceDocument(doc: InsertComplianceDocument): Promise<ComplianceDocument>;
  deleteComplianceDocument(id: number): Promise<void>;
  markContactCompleted(id: number): Promise<ContactSubmission>;
  softDeleteContact(id: number): Promise<ContactSubmission>;
  hardDeleteContact(id: number): Promise<void>;
  exemptContact(id: number, reason: string): Promise<ContactSubmission>;
  getCandidatesForDeletionReview(): Promise<ContactSubmission[]>;
  getContactsForSoftDelete(): Promise<ContactSubmission[]>;
  getContactsForHardDelete(): Promise<ContactSubmission[]>;
}

export class DatabaseStorage implements IStorage {
  async trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent> {
    const [result] = await db.insert(analyticsEvents).values(event).returning();
    return result;
  }

  async trackEvents(events: InsertAnalyticsEvent[]): Promise<void> {
    if (events.length === 0) return;
    await db.insert(analyticsEvents).values(events);
  }

  async saveConsent(consent: InsertCookieConsent): Promise<CookieConsent> {
    const [result] = await db.insert(cookieConsents).values(consent).returning();
    return result;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [result] = await db.insert(contactSubmissions).values(submission).returning();
    return result;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return db.select().from(contactSubmissions)
      .where(isNull(contactSubmissions.deletedAt))
      .orderBy(desc(contactSubmissions.createdAt));
  }

  async getBasicStats(): Promise<any> {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() - 7);
    const monthStart = new Date(todayStart);
    monthStart.setDate(monthStart.getDate() - 30);

    const [viewsToday] = await db.select({ count: count() }).from(analyticsEvents)
      .where(and(eq(analyticsEvents.eventType, "page_view"), gte(analyticsEvents.createdAt, todayStart)));
    const [viewsWeek] = await db.select({ count: count() }).from(analyticsEvents)
      .where(and(eq(analyticsEvents.eventType, "page_view"), gte(analyticsEvents.createdAt, weekStart)));
    const [viewsMonth] = await db.select({ count: count() }).from(analyticsEvents)
      .where(and(eq(analyticsEvents.eventType, "page_view"), gte(analyticsEvents.createdAt, monthStart)));

    const [visitorsToday] = await db.select({ count: sql<number>`count(distinct ${analyticsEvents.sessionId})` }).from(analyticsEvents)
      .where(gte(analyticsEvents.createdAt, todayStart));
    const [visitorsWeek] = await db.select({ count: sql<number>`count(distinct ${analyticsEvents.sessionId})` }).from(analyticsEvents)
      .where(gte(analyticsEvents.createdAt, weekStart));
    const [visitorsMonth] = await db.select({ count: sql<number>`count(distinct ${analyticsEvents.sessionId})` }).from(analyticsEvents)
      .where(gte(analyticsEvents.createdAt, monthStart));

    const topPages = await db.select({
      page: analyticsEvents.page,
      count: count(),
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "page_view"))
      .groupBy(analyticsEvents.page)
      .orderBy(desc(count()))
      .limit(10);

    const devices = await db.select({
      deviceType: analyticsEvents.deviceType,
      count: count(),
    }).from(analyticsEvents)
      .where(sql`${analyticsEvents.deviceType} is not null`)
      .groupBy(analyticsEvents.deviceType)
      .orderBy(desc(count()));

    const interactions = await db.select({
      eventType: analyticsEvents.eventType,
      count: count(),
    }).from(analyticsEvents)
      .where(sql`${analyticsEvents.eventType} in ('click', 'form', 'video_view')`)
      .groupBy(analyticsEvents.eventType);

    const trend = await db.select({
      date: sql<string>`to_char(${analyticsEvents.createdAt}, 'YYYY-MM-DD')`,
      views: count(),
      visitors: sql<number>`count(distinct ${analyticsEvents.sessionId})`,
    }).from(analyticsEvents)
      .where(and(eq(analyticsEvents.eventType, "page_view"), gte(analyticsEvents.createdAt, monthStart)))
      .groupBy(sql`to_char(${analyticsEvents.createdAt}, 'YYYY-MM-DD')`)
      .orderBy(sql`to_char(${analyticsEvents.createdAt}, 'YYYY-MM-DD')`);

    return {
      views: { today: viewsToday?.count || 0, week: viewsWeek?.count || 0, month: viewsMonth?.count || 0 },
      visitors: { today: visitorsToday?.count || 0, week: visitorsWeek?.count || 0, month: visitorsMonth?.count || 0 },
      topPages,
      devices,
      interactions,
      trend,
    };
  }

  async getAdvancedStats(): Promise<any> {
    const scrollEvents = await db.select({
      data: analyticsEvents.data,
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "scroll"))
      .orderBy(desc(analyticsEvents.createdAt))
      .limit(500);

    const sectionViews = await db.select({
      data: analyticsEvents.data,
      count: count(),
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "section_view"))
      .groupBy(analyticsEvents.data)
      .orderBy(desc(count()));

    const sectionDwell = await db.select({
      data: analyticsEvents.data,
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "section_dwell"))
      .orderBy(desc(analyticsEvents.createdAt))
      .limit(500);

    const formEvents = await db.select({
      data: analyticsEvents.data,
      eventType: analyticsEvents.eventType,
      count: count(),
    }).from(analyticsEvents)
      .where(sql`${analyticsEvents.eventType} like 'form%' or ${analyticsEvents.eventType} = 'form'`)
      .groupBy(analyticsEvents.data, analyticsEvents.eventType);

    const funnelEvents = await db.select({
      data: analyticsEvents.data,
      count: count(),
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "funnel"))
      .groupBy(analyticsEvents.data);

    const rageClicks = await db.select({
      data: analyticsEvents.data,
      count: count(),
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "rage_click"))
      .groupBy(analyticsEvents.data)
      .orderBy(desc(count()))
      .limit(20);

    const sessionEvents = await db.select({
      data: analyticsEvents.data,
    }).from(analyticsEvents)
      .where(eq(analyticsEvents.eventType, "session_end"))
      .orderBy(desc(analyticsEvents.createdAt))
      .limit(500);

    const videoEvents = await db.select({
      eventType: analyticsEvents.eventType,
      data: analyticsEvents.data,
      count: count(),
    }).from(analyticsEvents)
      .where(sql`${analyticsEvents.eventType} like 'video%'`)
      .groupBy(analyticsEvents.eventType, analyticsEvents.data);

    return {
      scroll: scrollEvents,
      sectionViews,
      sectionDwell,
      formEvents,
      funnelEvents,
      rageClicks,
      sessionEvents,
      videoEvents,
    };
  }

  async getAllAnalyticsData(): Promise<any> {
    const basic = await this.getBasicStats();
    const advanced = await this.getAdvancedStats();
    return { basic, advanced };
  }

  async updateContactStatus(id: number, status: string): Promise<ContactSubmission> {
    const updates: Record<string, any> = { status };
    if (status === "erfolgreich" || status === "abgelehnt") {
      updates.completedAt = new Date();
      updates.deletionStatus = "completed";
    }
    const [result] = await db.update(contactSubmissions)
      .set(updates)
      .where(eq(contactSubmissions.id, id))
      .returning();
    return result;
  }

  async updateContactNotes(id: number, notes: string): Promise<ContactSubmission> {
    const [result] = await db.update(contactSubmissions)
      .set({ notes })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return result;
  }

  async deleteContact(id: number): Promise<void> {
    await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
  }

  async getTodos(): Promise<Todo[]> {
    return db.select().from(todos).orderBy(asc(todos.sortOrder), desc(todos.createdAt));
  }

  async createTodo(todo: InsertTodo): Promise<Todo> {
    const [result] = await db.insert(todos).values(todo).returning();
    return result;
  }

  async updateTodo(id: number, data: Partial<InsertTodo>): Promise<Todo> {
    const [result] = await db.update(todos)
      .set(data)
      .where(eq(todos.id, id))
      .returning();
    return result;
  }

  async deleteTodo(id: number): Promise<void> {
    await db.delete(todos).where(eq(todos.id, id));
  }

  async createAuditLog(entry: InsertAuditLog): Promise<AuditLog> {
    const [result] = await db.insert(auditLogs).values(entry).returning();
    return result;
  }

  async getAuditLogs(limit = 200): Promise<AuditLog[]> {
    return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limit);
  }

  async getDeletionProposals(): Promise<(DeletionProposal & { contactName?: string; contactEmail?: string })[]> {
    const proposals = await db.select().from(deletionProposals).orderBy(desc(deletionProposals.createdAt));
    const enriched = [];
    for (const p of proposals) {
      const [contact] = await db.select({ name: contactSubmissions.name, email: contactSubmissions.email })
        .from(contactSubmissions).where(eq(contactSubmissions.id, p.contactId)).limit(1);
      enriched.push({ ...p, contactName: contact?.name, contactEmail: contact?.email });
    }
    return enriched;
  }

  async createDeletionProposal(proposal: InsertDeletionProposal): Promise<DeletionProposal> {
    const [result] = await db.insert(deletionProposals).values(proposal).returning();
    return result;
  }

  async updateDeletionProposal(id: number, data: Partial<DeletionProposal>): Promise<DeletionProposal> {
    const [result] = await db.update(deletionProposals)
      .set(data)
      .where(eq(deletionProposals.id, id))
      .returning();
    return result;
  }

  async getComplianceDocuments(): Promise<ComplianceDocument[]> {
    return db.select().from(complianceDocuments).orderBy(desc(complianceDocuments.createdAt));
  }

  async createComplianceDocument(doc: InsertComplianceDocument): Promise<ComplianceDocument> {
    const [result] = await db.insert(complianceDocuments).values(doc).returning();
    return result;
  }

  async deleteComplianceDocument(id: number): Promise<void> {
    await db.delete(complianceDocuments).where(eq(complianceDocuments.id, id));
  }

  async markContactCompleted(id: number): Promise<ContactSubmission> {
    const [result] = await db.update(contactSubmissions)
      .set({ completedAt: new Date(), deletionStatus: "completed" })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return result;
  }

  async softDeleteContact(id: number): Promise<ContactSubmission> {
    const [result] = await db.update(contactSubmissions)
      .set({ deletedAt: new Date(), deletionStatus: "deleted" })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return result;
  }

  async hardDeleteContact(id: number): Promise<void> {
    await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
  }

  async exemptContact(id: number, reason: string): Promise<ContactSubmission> {
    const [result] = await db.update(contactSubmissions)
      .set({
        deletionStatus: "exempt",
        deletionExemptionReason: reason,
        deletionReviewAt: null,
        deletionReviewDeadline: null,
      })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return result;
  }

  async getCandidatesForDeletionReview(): Promise<ContactSubmission[]> {
    const elevenMonthsAgo = new Date();
    elevenMonthsAgo.setMonth(elevenMonthsAgo.getMonth() - 11);
    return db.select().from(contactSubmissions)
      .where(and(
        eq(contactSubmissions.deletionStatus, "completed"),
        isNotNull(contactSubmissions.completedAt),
        lte(contactSubmissions.completedAt, elevenMonthsAgo),
        isNull(contactSubmissions.deletionReviewAt),
        isNull(contactSubmissions.deletionExemptionReason),
      ));
  }

  async getContactsForSoftDelete(): Promise<ContactSubmission[]> {
    const fourteenDaysAgo = new Date();
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);
    return db.select().from(contactSubmissions)
      .where(and(
        inArray(contactSubmissions.deletionStatus, ["deletion_review", "pending_deletion"]),
        isNull(contactSubmissions.deletedAt),
        isNotNull(contactSubmissions.deletionReviewAt),
        lte(contactSubmissions.deletionReviewAt, fourteenDaysAgo),
      ));
  }

  async getContactsForHardDelete(): Promise<ContactSubmission[]> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return db.select().from(contactSubmissions)
      .where(and(
        eq(contactSubmissions.deletionStatus, "deleted"),
        isNotNull(contactSubmissions.deletedAt),
        lte(contactSubmissions.deletedAt, thirtyDaysAgo),
        isNull(contactSubmissions.deletionExemptionReason),
      ));
  }
}

export const storage = new DatabaseStorage();
