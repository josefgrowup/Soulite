import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, Palette, Target, Zap, Sparkles } from "lucide-react";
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
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
      data-section="hero"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-primary/3 to-transparent" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge variant="secondary" className="mb-6 text-xs tracking-wider uppercase rounded-full px-4 py-1.5">
              <Sparkles className="h-3 w-3 mr-1.5" />
              E-Commerce Performance Agentur
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            Performance-Partnerschaft{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text">
              für E-Commerce Brands
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            Planbares Wachstum statt Zufall – mit einem eingespielten Expertenteam an deiner Seite.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#kontakt")}
              className="rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              data-testid="button-hero-cta"
            >
              Kostenlose Erstberatung sichern
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#ergebnisse")}
              className="rounded-full px-8"
              data-testid="button-hero-secondary"
            >
              Ergebnisse ansehen
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          >
            {badges.map((b, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-card/80 backdrop-blur-sm border border-card-border text-sm shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                <b.icon className="h-4 w-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{b.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
