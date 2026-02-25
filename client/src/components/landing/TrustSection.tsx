import { motion, useMotionValue, useTransform } from "framer-motion";
import { Users, Handshake, Megaphone, TrendingUp } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const stats = [
  { icon: Users, value: 15, suffix: "+", label: "Kunden vertrauen uns" },
  { icon: Handshake, value: 10, suffix: "+", label: "Aktive Top-Partner" },
  { icon: Megaphone, value: 6, suffix: "M+€", label: "Werbebudget verwaltet" },
  { icon: TrendingUp, value: 30, suffix: "M+€", label: "Umsatz generiert" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const duration = 1500;
    const steps = 40;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function TrustSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden" data-section="trust" data-testid="section-trust">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Zahlen, die für sich sprechen</h2>
          <p className="text-muted-foreground text-lg">
            Diese Zahlen stehen für Brands, die steigende Werbekosten, stagnierende Umsätze und fehlende Planbarkeit gelöst haben.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="card-3d"
              initial={{ opacity: 0, y: 40, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="card-3d-inner text-center p-7 rounded-2xl bg-card border border-card-border depth-shadow depth-shadow-hover transition-all duration-400">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                  <CountUp target={s.value} suffix={s.suffix} />
                </p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
