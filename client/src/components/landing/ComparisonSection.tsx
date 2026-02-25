import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const rows = [
  { bad: "Unerfahrene Juniors/Praktikanten im Werbekonto", good: "Team aus E-Commerce-Gründern, Performance Marketern & Media Buyern" },
  { bad: "Reaktiv statt proaktiv", good: 'Fokus auf profitables Paid Social (Meta/TikTok) statt "alles"' },
  { bad: "Kein klares Performance-System", good: "Datengetriebene Frameworks (Events, Intra-Day-Scaling)" },
  { bad: "Zu viele Kanäle gleichzeitig", good: "Limitierte Anzahl aktiver Kunden – echte Partnerschaften" },
  { bad: "Kaum echte Case Studies/KPIs", good: "Support in kritischen Phasen (Launches, Sales, BFCM)" },
  { bad: "Wechselnde Ansprechpartner", good: "Gemeinsame Zieldefinition + regelmäßige Reviews" },
  { bad: "Kein Sparring auf Founder-Level", good: "Zugriff auf getestete Offer-, Creative- und Funnel-Strukturen" },
];

export default function ComparisonSection() {
  return (
    <section className="py-20 md:py-28" data-section="vergleich" data-testid="section-vergleich">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Was uns unterscheidet</h2>
          <p className="text-muted-foreground text-lg">
            Kein Agentur-Standard. Ein System, das auf Ergebnisse ausgelegt ist.
          </p>
        </motion.div>

        <motion.div
          className="rounded-xl border border-card-border bg-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 gap-0">
            <div className="p-4 md:p-5 border-b border-card-border bg-destructive/5 rounded-tl-xl">
              <p className="text-sm font-semibold text-destructive">Normale Agenturen</p>
            </div>
            <div className="p-4 md:p-5 border-b border-card-border bg-primary/5 rounded-tr-xl">
              <p className="text-sm font-semibold text-primary">Soulite Consulting</p>
            </div>
          </div>

          {rows.map((row, i) => (
            <div key={i} className={`grid grid-cols-2 gap-0 ${i < rows.length - 1 ? "border-b border-card-border" : ""}`}>
              <div className="p-4 md:p-5 flex items-start gap-3">
                <X className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{row.bad}</p>
              </div>
              <div className="p-4 md:p-5 flex items-start gap-3 border-l border-card-border">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{row.good}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
