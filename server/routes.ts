import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertTodoSchema, LEAD_STATUSES } from "@shared/schema";
import OpenAI from "openai";
import nodemailer from "nodemailer";
import { pseudonymizeForKI } from "./ki-pseudonymization";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const mailTransporter = nodemailer.createTransport({
  host: "smtp.ionos.de",
  port: 587,
  secure: false,
  auth: {
    user: "info@soulite-consulting.de",
    pass: process.env.EMAIL_PASSWORD,
  },
});

function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session && (req.session as any).isAdmin) {
    return next();
  }
  return res.status(401).json({ error: "Nicht autorisiert" });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    const adminUser = process.env.ADMIN_USERNAME;
    const adminPass = process.env.ADMIN_PASSWORD;

    if (!adminUser || !adminPass) {
      return res.status(500).json({ error: "Admin-Zugangsdaten nicht konfiguriert" });
    }

    if (username === adminUser && password === adminPass) {
      (req.session as any).isAdmin = true;
      return res.json({ ok: true });
    }

    return res.status(401).json({ error: "Ungültige Zugangsdaten" });
  });

  app.post("/api/admin/logout", (req, res) => {
    if (req.session) {
      (req.session as any).isAdmin = false;
      req.session.destroy(() => {
        res.json({ ok: true });
      });
    } else {
      res.json({ ok: true });
    }
  });

  app.get("/api/admin/me", (req, res) => {
    if (req.session && (req.session as any).isAdmin) {
      return res.json({ authenticated: true, username: process.env.ADMIN_USERNAME });
    }
    return res.status(401).json({ authenticated: false });
  });

  app.post("/api/analytics/track", async (req, res) => {
    try {
      const { events } = req.body;
      if (Array.isArray(events) && events.length > 0) {
        const mapped = events.map((e: any) => ({
          sessionId: e.sessionId || "unknown",
          eventType: e.eventType || "unknown",
          page: e.page || null,
          data: e.data || null,
          deviceType: e.deviceType || null,
          browser: e.browser || null,
          viewport: e.viewport || null,
          referrer: e.referrer || null,
        }));
        await storage.trackEvents(mapped);
      } else if (req.body.eventType) {
        await storage.trackEvent({
          sessionId: req.body.sessionId || "unknown",
          eventType: req.body.eventType,
          page: req.body.page || null,
          data: req.body.data || null,
          deviceType: req.body.deviceType || null,
          browser: req.body.browser || null,
          viewport: req.body.viewport || null,
          referrer: req.body.referrer || null,
        });
      }
      res.json({ ok: true });
    } catch (error) {
      console.error("Analytics track error:", error);
      res.status(500).json({ error: "Failed to track event" });
    }
  });

  app.post("/api/analytics/consent", async (req, res) => {
    try {
      const { sessionId, analytics, marketing } = req.body;
      await storage.saveConsent({
        sessionId: sessionId || "unknown",
        analytics: analytics || 0,
        marketing: marketing || 0,
      });
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to save consent" });
    }
  });

  app.get("/api/analytics/stats", isAdmin, async (_req, res) => {
    try {
      const stats = await storage.getBasicStats();
      res.json(stats);
    } catch (error) {
      console.error("Stats error:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  app.get("/api/analytics/advanced", isAdmin, async (_req, res) => {
    try {
      const stats = await storage.getAdvancedStats();
      res.json(stats);
    } catch (error) {
      console.error("Advanced stats error:", error);
      res.status(500).json({ error: "Failed to fetch advanced stats" });
    }
  });

  app.post("/api/analytics/ai-analysis", isAdmin, async (_req, res) => {
    try {
      const allData = await storage.getAllAnalyticsData();
      const prompt = `Du bist ein Experte für Website-Analytics und Conversion-Optimierung. Analysiere die folgenden Website-Daten und gib konkrete, umsetzbare Optimierungsvorschläge auf Deutsch:

Basis-Statistiken:
- Views heute: ${allData.basic.views?.today || 0}, Woche: ${allData.basic.views?.week || 0}, Monat: ${allData.basic.views?.month || 0}
- Besucher heute: ${allData.basic.visitors?.today || 0}, Woche: ${allData.basic.visitors?.week || 0}, Monat: ${allData.basic.visitors?.month || 0}
- Top-Seiten: ${JSON.stringify(allData.basic.topPages || [])}
- Geräte: ${JSON.stringify(allData.basic.devices || [])}

Erweiterte Daten:
- Scroll-Events: ${allData.advanced.scroll?.length || 0} Datenpunkte
- Sektions-Views: ${JSON.stringify(allData.advanced.sectionViews || [])}
- Rage-Clicks: ${JSON.stringify(allData.advanced.rageClicks || [])}
- Formular-Events: ${JSON.stringify(allData.advanced.formEvents || [])}
- Funnel-Daten: ${JSON.stringify(allData.advanced.funnelEvents || [])}

Bitte gib:
1. Eine Zusammenfassung der wichtigsten Erkenntnisse
2. 3-5 konkrete Optimierungsvorschläge mit Priorität
3. Auffälligkeiten oder Probleme (z.B. hohe Bounce-Rate, Rage-Clicks)
4. Empfehlungen für die nächsten Schritte`;

      const cleanedPrompt = await pseudonymizeForKI(prompt, { recordType: "analytics" });

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: cleanedPrompt }],
        max_completion_tokens: 8192,
      });

      const analysis = response.choices[0]?.message?.content || "Keine Analyse verfügbar.";
      res.json({ analysis });
    } catch (error) {
      console.error("AI analysis error:", error);
      res.status(500).json({ error: "Failed to generate AI analysis" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSubmissionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Ungültige Daten", details: parsed.error.issues });
      }
      const data = parsed.data;
      await storage.createContactSubmission(data);

      try {
        await mailTransporter.sendMail({
          from: `"Soulite Consulting Solutions" <info@soulite-consulting.de>`,
          to: "info@soulite-consulting.de",
          replyTo: data.email,
          subject: `Neue Kontaktanfrage von ${data.name}`,
          html: `
            <h2>Neue Kontaktanfrage über die Website</h2>
            <table style="border-collapse:collapse;width:100%;max-width:600px;">
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.name}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">E-Mail</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.email}</td></tr>
              ${data.company ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Firma</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.company}</td></tr>` : ""}
              ${data.website ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Website</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.website}</td></tr>` : ""}
              ${data.phone ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Telefon</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.phone}</td></tr>` : ""}
              ${data.usage ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Nutzung</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.usage}</td></tr>` : ""}
              ${data.message ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Nachricht</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.message}</td></tr>` : ""}
            </table>
          `,
        });

        await mailTransporter.sendMail({
          from: `"Soulite Consulting Solutions" <info@soulite-consulting.de>`,
          to: data.email,
          subject: "Vielen Dank für Ihre Anfrage – Soulite Consulting Solutions",
          html: `<!DOCTYPE html>
<html lang="de">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          
          <tr>
            <td style="background:linear-gradient(135deg,#0c2d6b 0%,#1354c9 100%);padding:40px 40px 32px;text-align:center;">
              <h1 style="color:#ffffff;font-size:24px;margin:0 0 8px;font-weight:700;letter-spacing:-0.3px;">Soulite Consulting Solutions</h1>
              <p style="color:rgba(255,255,255,0.7);font-size:13px;margin:0;">Performance-Partnerschaft für E-Commerce Brands</p>
            </td>
          </tr>

          <tr>
            <td style="padding:40px;">
              <h2 style="color:#1a1a2e;font-size:20px;margin:0 0 16px;font-weight:600;">Hallo ${data.name},</h2>
              
              <p style="color:#4a4a68;font-size:15px;line-height:1.7;margin:0 0 20px;">
                vielen Dank für Ihre Kontaktanfrage! Wir freuen uns sehr über Ihr Interesse an einer Zusammenarbeit mit Soulite Consulting Solutions.
              </p>
              
              <p style="color:#4a4a68;font-size:15px;line-height:1.7;margin:0 0 24px;">
                Ihre Nachricht ist bei uns eingegangen und wird von unserem Team geprüft. Wir melden uns innerhalb von <strong style="color:#1354c9;">24 Stunden</strong> persönlich bei Ihnen zurück.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8f9fc;border-radius:12px;border:1px solid #e8eaf0;margin-bottom:24px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="color:#8a8aa3;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px;font-weight:600;">Ihre Angaben</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:6px 0;color:#8a8aa3;font-size:13px;width:100px;">Name</td>
                        <td style="padding:6px 0;color:#1a1a2e;font-size:13px;font-weight:500;">${data.name}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#8a8aa3;font-size:13px;">E-Mail</td>
                        <td style="padding:6px 0;color:#1a1a2e;font-size:13px;font-weight:500;">${data.email}</td>
                      </tr>
                      ${data.company ? `<tr><td style="padding:6px 0;color:#8a8aa3;font-size:13px;">Firma</td><td style="padding:6px 0;color:#1a1a2e;font-size:13px;font-weight:500;">${data.company}</td></tr>` : ""}
                      ${data.phone ? `<tr><td style="padding:6px 0;color:#8a8aa3;font-size:13px;">Telefon</td><td style="padding:6px 0;color:#1a1a2e;font-size:13px;font-weight:500;">${data.phone}</td></tr>` : ""}
                      ${data.website ? `<tr><td style="padding:6px 0;color:#8a8aa3;font-size:13px;">Website</td><td style="padding:6px 0;color:#1a1a2e;font-size:13px;font-weight:500;">${data.website}</td></tr>` : ""}
                    </table>
                    ${data.message ? `
                    <div style="margin-top:16px;padding-top:16px;border-top:1px solid #e8eaf0;">
                      <p style="color:#8a8aa3;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin:0 0 8px;font-weight:600;">Ihre Nachricht</p>
                      <p style="color:#4a4a68;font-size:13px;line-height:1.6;margin:0;white-space:pre-wrap;">${data.message}</p>
                    </div>` : ""}
                  </td>
                </tr>
              </table>

              <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#0c2d6b 0%,#1354c9 100%);border-radius:12px;">
                <tr>
                  <td style="padding:24px;text-align:center;">
                    <p style="color:rgba(255,255,255,0.9);font-size:14px;line-height:1.6;margin:0 0 4px;">
                      <strong>Was passiert als Nächstes?</strong>
                    </p>
                    <p style="color:rgba(255,255,255,0.7);font-size:13px;line-height:1.6;margin:0;">
                      Unser Team analysiert Ihre Anfrage und meldet sich persönlich bei Ihnen – per E-Mail oder Telefon.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="color:#4a4a68;font-size:15px;line-height:1.7;margin:24px 0 0;">
                Mit besten Grüßen,<br>
                <strong style="color:#1a1a2e;">Ihr Soulite Consulting Team</strong>
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color:#f8f9fc;padding:24px 40px;border-top:1px solid #e8eaf0;text-align:center;">
              <p style="color:#8a8aa3;font-size:11px;margin:0 0 4px;">Soulite Consulting Solutions</p>
              <p style="color:#8a8aa3;font-size:11px;margin:0 0 4px;">
                <a href="mailto:info@soulite-consulting.de" style="color:#1354c9;text-decoration:none;">info@soulite-consulting.de</a>
              </p>
              <p style="color:#b0b0c0;font-size:10px;margin:8px 0 0;">
                Diese E-Mail wurde automatisch generiert. Bitte antworten Sie nicht direkt auf diese Nachricht.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
        });
      } catch (mailError) {
        console.error("Email notification failed:", mailError);
      }

      res.json({ ok: true });
    } catch (error) {
      console.error("Contact submission error:", error);
      res.status(500).json({ error: "Failed to save contact" });
    }
  });

  app.get("/api/admin/contacts", isAdmin, async (_req, res) => {
    try {
      const contacts = await storage.getContactSubmissions();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  app.patch("/api/admin/contacts/:id/status", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      if (!LEAD_STATUSES.includes(status)) {
        return res.status(400).json({ error: "Ungültiger Status" });
      }
      const updated = await storage.updateContactStatus(id, status);
      res.json(updated);
    } catch (error) {
      console.error("Update contact status error:", error);
      res.status(500).json({ error: "Failed to update status" });
    }
  });

  app.patch("/api/admin/contacts/:id/notes", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { notes } = req.body;
      const updated = await storage.updateContactNotes(id, notes || "");
      res.json(updated);
    } catch (error) {
      console.error("Update notes error:", error);
      res.status(500).json({ error: "Failed to update notes" });
    }
  });

  app.delete("/api/admin/contacts/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.createAuditLog({
        action: "contact_deleted",
        recordType: "contact",
        recordId: id,
        performedBy: "admin",
        metadata: {},
      });
      await storage.deleteContact(id);
      res.json({ ok: true });
    } catch (error) {
      console.error("Delete contact error:", error);
      res.status(500).json({ error: "Failed to delete contact" });
    }
  });

  app.get("/api/admin/todos", isAdmin, async (_req, res) => {
    try {
      const items = await storage.getTodos();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch todos" });
    }
  });

  app.post("/api/admin/todos", isAdmin, async (req, res) => {
    try {
      const parsed = insertTodoSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Ungültige Daten", details: parsed.error.issues });
      }
      const todo = await storage.createTodo(parsed.data);
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: "Failed to create todo" });
    }
  });

  app.patch("/api/admin/todos/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updated = await storage.updateTodo(id, req.body);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update todo" });
    }
  });

  app.delete("/api/admin/todos/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteTodo(id);
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete todo" });
    }
  });

  // === Compliance Routes ===

  app.get("/api/admin/audit-logs", isAdmin, async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 200;
      const logs = await storage.getAuditLogs(limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch audit logs" });
    }
  });

  app.get("/api/admin/deletion-proposals", isAdmin, async (_req, res) => {
    try {
      const proposals = await storage.getDeletionProposals();
      res.json(proposals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch deletion proposals" });
    }
  });

  app.post("/api/admin/deletion-proposals/:id/confirm", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const proposal = await storage.updateDeletionProposal(id, { status: "confirmed", reviewedBy: "admin" });
      await storage.softDeleteContact(proposal.contactId);
      await storage.createAuditLog({
        action: "deletion_confirmed",
        recordType: "contact",
        recordId: proposal.contactId,
        performedBy: "admin",
        metadata: { proposalId: id },
      });
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to confirm deletion" });
    }
  });

  app.post("/api/admin/deletion-proposals/:id/postpone", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { days, note } = req.body;
      const extDays = parseInt(days) || 30;
      const newDeadline = new Date();
      newDeadline.setDate(newDeadline.getDate() + extDays);
      const proposal = await storage.updateDeletionProposal(id, {
        status: "postponed",
        reviewedBy: "admin",
        note: note || `Verlängert um ${extDays} Tage`,
        reviewDeadline: newDeadline,
      });

      const { db } = await import("./db");
      const { contactSubmissions } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      await db.update(contactSubmissions).set({
        deletionStatus: "completed",
        deletionReviewAt: null,
        deletionReviewDeadline: null,
      }).where(eq(contactSubmissions.id, proposal.contactId));

      await storage.createAuditLog({
        action: "deletion_postponed",
        recordType: "contact",
        recordId: proposal.contactId,
        performedBy: "admin",
        metadata: { proposalId: id, days: extDays, note },
      });
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to postpone deletion" });
    }
  });

  app.post("/api/admin/deletion-proposals/:id/exempt", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { reason } = req.body;
      if (!reason) return res.status(400).json({ error: "Begründung erforderlich" });
      const proposal = await storage.updateDeletionProposal(id, {
        status: "exempt",
        reviewedBy: "admin",
        note: reason,
      });
      await storage.exemptContact(proposal.contactId, reason);
      await storage.createAuditLog({
        action: "deletion_exempted",
        recordType: "contact",
        recordId: proposal.contactId,
        performedBy: "admin",
        metadata: { proposalId: id, reason },
      });
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to exempt from deletion" });
    }
  });

  app.get("/api/admin/compliance-documents", isAdmin, async (_req, res) => {
    try {
      const docs = await storage.getComplianceDocuments();
      res.json(docs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch compliance documents" });
    }
  });

  app.post("/api/admin/compliance-documents", isAdmin, async (req, res) => {
    try {
      const { title, type, description, url, version } = req.body;
      if (!title || !type) return res.status(400).json({ error: "Titel und Typ erforderlich" });
      const doc = await storage.createComplianceDocument({ title, type, description, url, version, uploadedBy: "admin" });
      await storage.createAuditLog({
        action: "compliance_document_created",
        recordType: "compliance_document",
        recordId: doc.id,
        performedBy: "admin",
        metadata: { title, type },
      });
      res.json(doc);
    } catch (error) {
      res.status(500).json({ error: "Failed to create compliance document" });
    }
  });

  app.delete("/api/admin/compliance-documents/:id", isAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.createAuditLog({
        action: "compliance_document_deleted",
        recordType: "compliance_document",
        recordId: id,
        performedBy: "admin",
        metadata: {},
      });
      await storage.deleteComplianceDocument(id);
      res.json({ ok: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete compliance document" });
    }
  });

  return httpServer;
}
