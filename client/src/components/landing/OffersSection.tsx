import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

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
    <section className="py-20 md:py-28 bg-muted/30" id="angebote" data-section="angebote" data-testid="section-angebote">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unsere Angebote</h2>
          <p className="text-muted-foreground text-lg">
            Drei Modelle – je nachdem, wie eng du mit uns zusammenarbeiten möchtest.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {offers.map((o, i) => (
            <motion.div
              key={i}
              className={`relative p-6 rounded-xl border flex flex-col ${
                o.highlight
                  ? "bg-primary/5 border-primary/30 shadow-md"
                  : "bg-card border-card-border"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {o.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  Beliebteste Wahl
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-1">{o.title}</h3>
                <p className="text-sm font-medium text-primary mb-3">{o.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {o.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
