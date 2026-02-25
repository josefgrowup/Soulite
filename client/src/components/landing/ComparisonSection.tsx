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
    <section className="py-20 md:py-28 relative overflow-hidden" data-section="vergleich" data-testid="section-vergleich">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-destructive/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Was uns unterscheidet</h2>
          <p className="text-muted-foreground text-lg">
            Kein Agentur-Standard. Ein System, das auf Ergebnisse ausgelegt ist.
          </p>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-card-border bg-card overflow-hidden depth-shadow-lg"
          initial={{ opacity: 0, y: 40, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: "1000px" }}
        >
          <div className="grid grid-cols-2 gap-0">
            <div className="p-4 md:p-5 border-b border-card-border bg-destructive/5">
              <p className="text-sm font-semibold text-destructive">Normale Agenturen</p>
            </div>
            <div className="p-4 md:p-5 border-b border-card-border bg-primary/5">
              <p className="text-sm font-semibold text-primary">Soulite Consulting</p>
            </div>
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={i}
              className={`grid grid-cols-2 gap-0 ${i < rows.length - 1 ? "border-b border-card-border" : ""} hover:bg-muted/30 transition-colors duration-200`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <div className="p-4 md:p-5 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="h-3 w-3 text-destructive" />
                </div>
                <p className="text-sm text-muted-foreground">{row.bad}</p>
              </div>
              <div className="p-4 md:p-5 flex items-start gap-3 border-l border-card-border">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <p className="text-sm text-foreground">{row.good}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
