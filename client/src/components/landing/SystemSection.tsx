import { motion } from "framer-motion";
import { Shield, TrendingUp, DollarSign, ArrowRight } from "lucide-react";

const blocks = [
  {
    icon: Shield,
    title: "Stabiles Fundament",
    desc: "Wir lösen zuerst Akquise- und Tracking-Themen für saubere Daten und klare Entscheidungsgrundlagen.",
    gradient: "from-blue-500/10 to-primary/5",
  },
  {
    icon: TrendingUp,
    title: "Planbare Neukundenströme",
    desc: "Systematischer Aufbau von Performance-Kampagnen, die vorhersehbar neue Kunden bringen.",
    gradient: "from-primary/10 to-cyan-500/5",
  },
  {
    icon: DollarSign,
    title: "Kontrollierte Skalierung",
    desc: "Fokus auf Deckungsbeitrag & Profit – damit jede Skalierungsstufe auch wirklich Sinn macht.",
    gradient: "from-cyan-500/10 to-green-500/5",
  },
];

export default function SystemSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden" data-section="system" data-testid="section-system">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unser Performance-System</h2>
          <p className="text-muted-foreground text-lg">
            Nachhaltiges Wachstum beginnt mit einem stabilen Fundament. Drei klare Phasen für messbaren Erfolg.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2" />

          {blocks.map((b, i) => (
            <motion.div
              key={i}
              className="card-3d"
              initial={{ opacity: 0, y: 50, rotateY: i === 0 ? -15 : i === 2 ? 15 : 0 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`card-3d-inner relative p-7 rounded-2xl bg-gradient-to-br ${b.gradient} border border-card-border depth-shadow-lg depth-shadow-hover transition-all duration-400`}>
                <div className="absolute top-5 right-5 text-5xl font-bold text-primary/10 select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-5 animate-float-slow" style={{ animationDelay: `${i * 0.5}s` }}>
                  <b.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>

                {i < blocks.length - 1 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-primary/20 items-center justify-center">
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
