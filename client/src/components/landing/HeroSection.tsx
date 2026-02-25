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

      <div className="absolute top-16 right-[10%] w-80 h-80 bg-primary/6 rounded-full blur-[80px] animate-float-slow" />
      <div className="absolute bottom-10 left-[5%] w-96 h-96 bg-primary/4 rounded-full blur-[100px] animate-float-reverse" />
      <div className="absolute top-1/3 right-[20%] w-40 h-40 bg-primary/5 rounded-full blur-[60px] animate-float" />

      <div className="absolute top-32 right-[15%] w-64 h-64 rounded-full border border-primary/10 animate-rotate-slow opacity-30" />
      <div className="absolute bottom-32 left-[8%] w-48 h-48 rounded-full border border-primary/8 animate-rotate-slow opacity-20" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

      <div className="absolute top-[20%] right-[25%] hidden lg:flex flex-col gap-3 animate-float" style={{ animationDelay: "1s" }}>
        <motion.div
          className="glass-card depth-shadow rounded-2xl px-4 py-3 flex items-center gap-2"
          initial={{ opacity: 0, x: 40, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-8 h-8 rounded-xl bg-green-500/20 flex items-center justify-center">
            <BarChart3 className="h-4 w-4 text-green-500" />
          </div>
          <div>
            <p className="text-xs font-semibold">ROAS</p>
            <p className="text-lg font-bold text-green-500">4.8x</p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-[25%] right-[12%] hidden lg:block animate-float-reverse" style={{ animationDelay: "2s" }}>
        <motion.div
          className="glass-card depth-shadow rounded-2xl px-4 py-3"
          initial={{ opacity: 0, y: 30, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs text-muted-foreground">Monatl. Umsatz</p>
          <p className="text-lg font-bold">+127%</p>
          <div className="flex gap-0.5 mt-1">
            {[30, 45, 35, 55, 65, 50, 80, 90, 75, 95].map((h, i) => (
              <motion.div
                key={i}
                className="w-2 rounded-full bg-primary/60"
                initial={{ height: 0 }}
                animate={{ height: h * 0.3 }}
                transition={{ delay: 1.5 + i * 0.05, duration: 0.4 }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="secondary" className="mb-6 text-xs tracking-wider uppercase rounded-full px-4 py-1.5 depth-shadow">
              <Sparkles className="h-3 w-3 mr-1.5" />
              E-Commerce Performance Agentur
            </Badge>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            Performance-Partnerschaft{" "}
            <span className="gradient-text">
              für E-Commerce Brands
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Planbares Wachstum statt Zufall – mit einem eingespielten Expertenteam an deiner Seite.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#kontakt")}
              className="rounded-full px-8 depth-shadow-lg animate-glow-pulse hover:scale-105 transition-transform duration-300"
              data-testid="button-hero-cta"
            >
              Kostenlose Erstberatung sichern
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#ergebnisse")}
              className="rounded-full px-8 depth-shadow hover:scale-105 transition-transform duration-300"
              data-testid="button-hero-secondary"
            >
              Ergebnisse ansehen
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {badges.map((b, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-card depth-shadow text-sm"
                initial={{ opacity: 0, y: 20, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, scale: 1.03 }}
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
