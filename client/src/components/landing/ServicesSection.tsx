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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
              className="group p-7 rounded-2xl bg-card border border-card-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
              <ul className="space-y-3">
                {s.items.map((item, j) => (
                  <motion.li
                    key={j}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.08 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
