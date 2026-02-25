import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Star, Crown } from "lucide-react";

const offers = [
  {
    title: "Done-for-You",
    subtitle: "Performance Setup",
    desc: "Für Brands, die ein belastbares Performance-Fundament wollen, ohne selbst tief einzusteigen.",
    features: [
      "Roadmap aus den 12 Hebeln + klare Priorisierung",
      "Kampagnenstruktur (Meta, ggf. Google) inkl. Test-, Budget- und Skalierungslogik",
      "Creative- und Offer-Strategie (Hooks, Winkel) + Teststrecke",
      "Tracking & KPIs – saubere Messbarkeit",
      "Wöchentliche Reviews + Handlungsempfehlungen",
      "Dokumentation der Learnings & Setups",
    ],
    highlight: false,
  },
  {
    title: "Done-with-You",
    subtitle: "Scaling & Inhouse-Aufbau",
    desc: "Für Brands, die Ergebnisse plus Verständnis wollen – und parallel ein internes Team aufbauen.",
    features: [
      "Gemeinsame Umsetzung & Optimierung der 12 Hebel",
      "Skalierbare Kampagnen-Architektur + klare Regeln",
      "KPI-Dashboard als Entscheidungsgrundlage",
      "Regelmäßige Strategie-/Ausbildungs-Calls",
      "Dokumentation (PDFs, Looms, Prozessgrafiken)",
      "Beratung zu Rollen, Hiring, Verantwortlichkeiten",
    ],
    highlight: true,
  },
  {
    title: "High-Touch",
    subtitle: "Scaling & Rundum-Betreuung",
    desc: "Für Brands mit klaren Wachstumszielen, die maximale Nähe und schnelle Entscheidungen wollen.",
    features: [
      "Priorisierte Betreuung & schnellere Reaktionszeiten",
      "Zusätzliche Check-ins in intensiven Phasen",
      "Mehr Live-Workshops (Pricing, Promotions, Aktionsplanung)",
      "Aktive Unterstützung beim Hiring & Onboarding",
      "Blueprint für Rollen, Prozesse und Organisation",
    ],
    highlight: false,
  },
];

export default function OffersSection() {
  const scrollTo = () => {
    const el = document.querySelector("#kontakt");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden" id="angebote" data-section="angebote" data-testid="section-angebote">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unsere Angebote</h2>
          <p className="text-muted-foreground text-lg">
            Drei Modelle – je nachdem, wie eng du mit uns zusammenarbeiten möchtest.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {offers.map((o, i) => (
            <motion.div
              key={i}
              className="card-3d"
              initial={{ opacity: 0, y: 50, rotateY: i === 0 ? -10 : i === 2 ? 10 : 0, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`card-3d-inner relative p-7 rounded-2xl border flex flex-col h-full transition-all duration-400 ${
                o.highlight
                  ? "bg-gradient-to-b from-primary/8 to-primary/3 border-primary/30 depth-shadow-lg animate-glow-pulse"
                  : "bg-card border-card-border depth-shadow depth-shadow-hover"
              }`}>
                {o.highlight && (
                  <motion.div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5 depth-shadow"
                    initial={{ opacity: 0, y: -15, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    <Crown className="h-3 w-3" />
                    Beliebteste Wahl
                  </motion.div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-1">{o.title}</h3>
                  <p className="text-sm font-medium text-primary mb-3">{o.subtitle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {o.features.map((f, j) => (
                    <motion.li
                      key={j}
                      className="flex items-start gap-2.5 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + j * 0.06 }}
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{f}</span>
                    </motion.li>
                  ))}
                </ul>

                <Button
                  className={`w-full rounded-xl ${o.highlight ? "depth-shadow-lg hover:scale-[1.02] transition-transform" : "depth-shadow"}`}
                  variant={o.highlight ? "default" : "outline"}
                  onClick={scrollTo}
                  data-testid={`button-offer-${i + 1}`}
                >
                  Beratungsgespräch anfragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-3">
                  Investition nach Erstgespräch
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
