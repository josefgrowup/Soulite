import { storage } from "./storage";

const PII_PATTERNS: { name: string; regex: RegExp }[] = [
  { name: "email", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
  { name: "phone", regex: /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{2,6}/g },
  { name: "iban", regex: /[A-Z]{2}\d{2}[\s]?\d{4}[\s]?\d{4}[\s]?\d{4}[\s]?\d{4}[\s]?\d{0,2}/g },
];

interface PseudonymizationResult {
  cleanedText: string;
  detectedFields: string[];
  replacementCount: number;
}

export function pseudonymizeText(text: string): PseudonymizationResult {
  let cleanedText = text;
  const detectedFields: string[] = [];
  let replacementCount = 0;

  for (const pattern of PII_PATTERNS) {
    const matches = cleanedText.match(pattern.regex);
    if (matches) {
      for (const match of matches) {
        cleanedText = cleanedText.replace(match, `[${pattern.name.toUpperCase()}]`);
        replacementCount++;
      }
      detectedFields.push(pattern.name);
    }
  }

  return { cleanedText, detectedFields, replacementCount };
}

export async function pseudonymizeForKI(
  payload: string,
  context: { recordType?: string; recordId?: number } = {}
): Promise<string> {
  const result = pseudonymizeText(payload);

  if (result.replacementCount > 0) {
    await storage.createAuditLog({
      action: "ki_payload_pseudonymized",
      recordType: context.recordType || "ki_request",
      recordId: context.recordId || null,
      performedBy: "system",
      metadata: {
        detectedFields: result.detectedFields,
        replacementCount: result.replacementCount,
      },
    });
  }

  return result.cleanedText;
}
