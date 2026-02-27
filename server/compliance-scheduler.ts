import { storage } from "./storage";
import nodemailer from "nodemailer";

const mailTransporter = nodemailer.createTransport({
  host: "smtp.ionos.de",
  port: 587,
  secure: false,
  auth: {
    user: "info@soulite-consulting.de",
    pass: process.env.EMAIL_PASSWORD,
  },
});

async function auditLog(action: string, recordType: string, recordId: number | null, performedBy: string, metadata: any = {}) {
  try {
    await storage.createAuditLog({
      action,
      recordType,
      recordId,
      performedBy,
      metadata,
    });
  } catch (err) {
    console.error(`[AUDIT] Failed to create audit log: ${action}`, err);
  }
}

async function notifyAdmins(subject: string, body: string) {
  try {
    await mailTransporter.sendMail({
      from: '"Soulite Compliance" <info@soulite-consulting.de>',
      to: "info@soulite-consulting.de",
      subject,
      html: body,
    });
  } catch (err) {
    console.error("[COMPLIANCE] Failed to send admin notification:", err);
  }
}

export async function jobCreateDeletionProposals() {
  console.log("[COMPLIANCE] Running: Create deletion proposals");
  try {
    const candidates = await storage.getCandidatesForDeletionReview();
    for (const contact of candidates) {
      const reviewDeadline = new Date();
      reviewDeadline.setDate(reviewDeadline.getDate() + 14);

      await storage.createDeletionProposal({
        contactId: contact.id,
        suggestedOn: new Date(),
        reviewDeadline,
        notified: true,
        autoAdvance: false,
        status: "open",
        reviewedBy: null,
        note: null,
      });

      const { db } = await import("./db");
      const { contactSubmissions } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      await db.update(contactSubmissions).set({
        deletionStatus: "deletion_review",
        deletionReviewAt: new Date(),
        deletionReviewDeadline: reviewDeadline,
      }).where(eq(contactSubmissions.id, contact.id));

      await auditLog("deletion_proposal_created", "contact", contact.id, "system", {
        contactName: contact.name,
        contactEmail: contact.email,
        completedAt: contact.completedAt,
      });

      await notifyAdmins(
        `Löschvorschlag: Kontakt "${contact.name}" – Prüfung erforderlich`,
        `<p>Kontakt "<strong>${contact.name}</strong>" (${contact.email}) wurde am ${contact.completedAt?.toLocaleDateString("de-DE")} abgeschlossen und ist für die automatische Löschung vorgesehen.</p>
         <p>Bitte prüfen Sie den Vorschlag bis spätestens <strong>${reviewDeadline.toLocaleDateString("de-DE")}</strong>.</p>
         <p>Aktionen: Bestätigen | Aussetzen | Exempt</p>`
      );
    }
    if (candidates.length > 0) {
      console.log(`[COMPLIANCE] Created ${candidates.length} deletion proposal(s)`);
    }
  } catch (err) {
    console.error("[COMPLIANCE] Error in create proposals job:", err);
  }
}

export async function jobPerformSoftDeletes() {
  console.log("[COMPLIANCE] Running: Perform soft deletes");
  try {
    const contacts = await storage.getContactsForSoftDelete();
    for (const contact of contacts) {
      await storage.softDeleteContact(contact.id);

      const { db } = await import("./db");
      const { deletionProposals } = await import("@shared/schema");
      const { eq, and: drizzleAnd } = await import("drizzle-orm");
      await db.update(deletionProposals).set({ status: "auto_advanced", autoAdvance: true })
        .where(drizzleAnd(eq(deletionProposals.contactId, contact.id), eq(deletionProposals.status, "open")));

      await auditLog("soft_delete", "contact", contact.id, "system", {
        contactName: contact.name,
        contactEmail: contact.email,
      });
    }
    if (contacts.length > 0) {
      console.log(`[COMPLIANCE] Soft-deleted ${contacts.length} contact(s)`);
    }
  } catch (err) {
    console.error("[COMPLIANCE] Error in soft delete job:", err);
  }
}

export async function jobPerformHardDeletes() {
  console.log("[COMPLIANCE] Running: Perform hard deletes");
  try {
    const contacts = await storage.getContactsForHardDelete();
    for (const contact of contacts) {
      const metadata = {
        contactName: contact.name,
        contactEmail: contact.email,
        originalId: contact.id,
      };

      await storage.hardDeleteContact(contact.id);

      await auditLog("hard_delete", "contact", contact.id, "system", metadata);
    }
    if (contacts.length > 0) {
      console.log(`[COMPLIANCE] Hard-deleted ${contacts.length} contact(s)`);
    }
  } catch (err) {
    console.error("[COMPLIANCE] Error in hard delete job:", err);
  }
}

export function startComplianceScheduler() {
  const INTERVAL_MS = 24 * 60 * 60 * 1000;

  const runAllJobs = async () => {
    console.log(`[COMPLIANCE] Running scheduled compliance jobs at ${new Date().toISOString()}`);
    await jobCreateDeletionProposals();
    await jobPerformSoftDeletes();
    await jobPerformHardDeletes();
  };

  runAllJobs();

  setInterval(runAllJobs, INTERVAL_MS);

  console.log("[COMPLIANCE] Scheduler started (runs every 24 hours)");
}
