import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, Palette, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

const badges = [
  { icon: Target, label: "Meta & TikTok Paid Social" },
  { icon: Palette, label: "Creatives + Offer-Strategie" },
  { icon: Zap, label: "Funnel/CRO + Tracking" },
  { icon: BarChart3, label: "Performance-Reviews" },
];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[90vh] flex items-center pt-24 pb-16 md:pt-32 md:pb-24"
      data-section="hero"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 text-xs tracking-wider uppercase">
              E-Commerce Performance Agentur
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Performance-Partnerschaft{" "}
            <span className="text-primary">für E-Commerce Brands</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Planbares Wachstum statt Zufall – mit einem eingespielten Expertenteam an deiner Seite.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button size="lg" onClick={() => scrollTo("#kontakt")} data-testid="button-hero-cta">
              Kostenlose Erstberatung sichern
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("#ergebnisse")} data-testid="button-hero-secondary">
              Ergebnisse ansehen
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {badges.map((b, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 rounded-md bg-card border border-card-border text-sm"
              >
                <b.icon className="h-4 w-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{b.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
