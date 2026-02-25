import { motion } from "framer-motion";
import {
  Crosshair, Gift, Palette, Search, Filter,
  Users, BarChart3, Brush, Mail, UsersRound, Settings,
} from "lucide-react";

const hebels = [
  { icon: Crosshair, title: "Strategie", desc: "Glasklarer Fahrplan zum 8-stelligen Umsatz" },
  { icon: Gift, title: "Angebot", desc: "Verwandle dein Produkt in ein No-Brainer-Angebot" },
  { icon: Palette, title: "Creatives", desc: "Strategie, Designs und Vorlagen für hohen ROAS" },
  { icon: Crosshair, title: "Meta Ads", desc: "Blueprint für deine Ad Account Skalierung" },
  { icon: Search, title: "Google Ads", desc: "Erreiche deine Zielgruppe effizient überall" },
  { icon: Filter, title: "Funnels", desc: "Konvertiert effizienter Besucher in Kunden" },
  { icon: Users, title: "Influencers", desc: "Gewinne Influencer, steigere Markenvertrauen" },
  { icon: BarChart3, title: "KPIs", desc: "Präzises Verfolgen deiner wichtigsten Kennzahlen" },
  { icon: Brush, title: "Branding", desc: "Starke Markenidentität, die Kunden bindet" },
  { icon: Mail, title: "E-Mail", desc: "E-Mail-Strategien für Kundenbindung" },
  { icon: UsersRound, title: "Team", desc: "Baue ein starkes Team, sei ein Leader" },
  { icon: Settings, title: "Prozesse", desc: "Effiziente Workflows und Business-Automatisierung" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function HebelsSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30" data-section="hebel" data-testid="section-hebel">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">12 Hebel für dein Wachstum</h2>
          <p className="text-muted-foreground text-lg">
            Ein ganzheitliches System – jeder Baustein ist Teil deiner Skalierungsstrategie.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {hebels.map((h, i) => (
            <motion.div
              key={i}
              className="group p-5 rounded-2xl bg-card border border-card-border text-center hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-default"
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                <h.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{h.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
