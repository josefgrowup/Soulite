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
    <section className="py-20 md:py-28 relative overflow-hidden" id="prozess" data-section="services" data-testid="section-services">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/4 rounded-full blur-[100px]" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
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
              className="card-3d"
              initial={{ opacity: 0, y: 50, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="card-3d-inner group p-7 rounded-2xl bg-card border border-card-border depth-shadow-lg depth-shadow-hover transition-all duration-400">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300 animate-float-slow" style={{ animationDelay: `${i * 0.3}s` }}>
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
                <ul className="space-y-3">
                  {s.items.map((item, j) => (
                    <motion.li
                      key={j}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.1, duration: 0.5 }}
                    >
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
                      <span className="leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
