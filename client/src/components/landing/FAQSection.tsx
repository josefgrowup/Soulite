import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Für wen ist Soulite Consulting Solutions geeignet?",
    a: "Wir arbeiten mit E-Commerce Brands, die mindestens 5.000–10.000 € monatliches Werbebudget investieren und systematisch wachsen wollen. Egal ob Shopify, WooCommerce oder eigener Shop.",
  },
  {
    q: "Wie schnell sehe ich erste Ergebnisse?",
    a: "In der Regel sehen unsere Kunden innerhalb der ersten 4–6 Wochen messbare Verbesserungen bei KPIs wie CPA, ROAS und Conversion-Rate. Nachhaltige Skalierung beginnt ab Monat 2–3.",
  },
  {
    q: "Was unterscheidet euch von anderen Agenturen?",
    a: "Wir sind selbst aus dem E-Commerce, arbeiten mit einem festen Netzwerk aus Spezialisten und begrenzen unsere Kundenanzahl bewusst. Das Ergebnis: echte Partnerschaft statt Massenabfertigung.",
  },
  {
    q: "Welche Kanäle betreut ihr?",
    a: "Unser Fokus liegt auf Meta (Facebook/Instagram) und TikTok Paid Social. Optional unterstützen wir auch bei Google Ads, E-Mail-Marketing (Klaviyo) und Funnel/CRO.",
  },
  {
    q: "Wie läuft die Zusammenarbeit konkret ab?",
    a: "Nach einem kostenlosen Erstgespräch erstellen wir eine Roadmap. Je nach gewähltem Modell (Done-for-You, Done-with-You, High-Touch) übernehmen wir die operative Umsetzung oder arbeiten eng mit deinem Team zusammen. Regelmäßige Reviews sorgen für Transparenz.",
  },
  {
    q: "Was kostet die Zusammenarbeit?",
    a: "Die Investition richtet sich nach dem gewählten Modell und dem Umfang der Zusammenarbeit. Im kostenlosen Erstgespräch besprechen wir deine Situation und erstellen ein individuelles Angebot.",
  },
  {
    q: "Gibt es eine Mindestlaufzeit?",
    a: "Wir empfehlen eine Zusammenarbeit von mindestens 3 Monaten, um nachhaltige Ergebnisse aufzubauen. Details besprechen wir individuell im Erstgespräch.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28" id="faq" data-section="faq" data-testid="section-faq">
      <div className="max-w-[800px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Häufig gestellte Fragen</h2>
          <p className="text-muted-foreground text-lg">
            Antworten auf die wichtigsten Fragen rund um die Zusammenarbeit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="border border-card-border rounded-2xl px-5 bg-card hover:shadow-sm transition-shadow duration-300"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left text-sm font-medium py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-5 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
