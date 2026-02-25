import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, Eye, ShoppingCart } from "lucide-react";

const problems = [
  { icon: TrendingDown, title: "Schwache Ad-Performance", desc: "Hohe Kosten pro Neukunde und sinkender ROAS trotz steigender Budgets." },
  { icon: AlertTriangle, title: "Schwankender Umsatz", desc: "Kein planbares Wachstum – gute und schlechte Monate im Wechsel." },
  { icon: Eye, title: "Wenig Reichweite", desc: "Deine Zielgruppe kennt dich nicht – organisch passiert zu wenig." },
  { icon: ShoppingCart, title: "Shop konvertiert nicht", desc: "Besucher kommen, aber kaufen nicht. Die Conversion-Rate stagniert." },
];

export default function ProblemsSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden" data-section="probleme" id="vorteile" data-testid="section-probleme">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-destructive/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Kommt dir das bekannt vor?</h2>
          <p className="text-muted-foreground text-lg">
            Entscheidend ist nicht, wo du gerade stehst, sondern ob du bereit bist, daraus ein skalierbares System zu machen.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              className="card-3d"
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="card-3d-inner group p-7 rounded-2xl bg-card border border-card-border depth-shadow depth-shadow-hover transition-all duration-400">
                <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/15 group-hover:scale-110 transition-all duration-300">
                  <p.icon className="h-5 w-5 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
