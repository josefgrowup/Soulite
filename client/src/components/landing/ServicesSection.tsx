import { motion } from "framer-motion";
import { Megaphone, ShoppingCart, BarChart3 } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Werbung & Sichtbarkeit",
    items: [
      "Planung und Schaltung von Anzeigen (Meta/Instagram/TikTok)",
      "Kontinuierliches Testing von Varianten und laufende Optimierung",
      "Klarer Blick darauf, wie viele Bestellungen/Leads über Ads kommen",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Shop & Conversion",
    items: [
      "Audit der wichtigsten Seiten (Start, Produkt, Checkout)",
      "Konkrete, einfache Verbesserungen für Conversion-Rate und AOV",
      "Fokus auf Nutzerführung statt Fachbegriffe",
    ],
  },
  {
    icon: BarChart3,
    title: "Zahlen & Empfehlungen",
    items: [
      "Regelmäßige KPI-Auswertung (Umsatz, CPA, Profit, Trends)",
      "Übersichtliche Reportings + klare Handlungsempfehlungen",
      "Entscheidungen auf Basis echter Daten, nicht Bauchgefühl",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 md:py-28" id="prozess" data-section="services" data-testid="section-services">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Was wir konkret übernehmen</h2>
          <p className="text-muted-foreground text-lg">
            Drei klare Bereiche – alles aufeinander abgestimmt.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-xl bg-card border border-card-border hover-elevate"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
              <ul className="space-y-3">
                {s.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
