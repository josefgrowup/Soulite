import { motion } from "framer-motion";
import { Users, Handshake, Megaphone, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "15+", label: "Kunden vertrauen uns" },
  { icon: Handshake, value: "10+", label: "Aktive Top-Partner" },
  { icon: Megaphone, value: "6M+€", label: "Werbebudget verwaltet" },
  { icon: TrendingUp, value: "30M+€", label: "Umsatz generiert" },
];

export default function TrustSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30" data-section="trust" data-testid="section-trust">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Zahlen, die für sich sprechen</h2>
          <p className="text-muted-foreground text-lg">
            Diese Zahlen stehen für Brands, die steigende Werbekosten, stagnierende Umsätze und fehlende Planbarkeit gelöst haben.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="text-center p-6 rounded-xl bg-card border border-card-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
