import { motion } from "framer-motion";
import { Shield, TrendingUp, DollarSign } from "lucide-react";

const blocks = [
  {
    icon: Shield,
    title: "Stabiles Fundament",
    desc: "Wir lösen zuerst Akquise- und Tracking-Themen für saubere Daten und klare Entscheidungsgrundlagen.",
  },
  {
    icon: TrendingUp,
    title: "Planbare Neukundenströme",
    desc: "Systematischer Aufbau von Performance-Kampagnen, die vorhersehbar neue Kunden bringen.",
  },
  {
    icon: DollarSign,
    title: "Kontrollierte Skalierung",
    desc: "Fokus auf Deckungsbeitrag & Profit – damit jede Skalierungsstufe auch wirklich Sinn macht.",
  },
];

export default function SystemSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30" data-section="system" data-testid="section-system">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unser Performance-System</h2>
          <p className="text-muted-foreground text-lg">
            Nachhaltiges Wachstum beginnt mit einem stabilen Fundament. Drei klare Phasen für messbaren Erfolg.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {blocks.map((b, i) => (
            <motion.div
              key={i}
              className="group relative p-7 rounded-2xl bg-card border border-card-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -6 }}
            >
              <div className="absolute top-5 right-5 text-5xl font-bold text-muted/40 select-none group-hover:text-primary/15 transition-colors duration-300">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                <b.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
