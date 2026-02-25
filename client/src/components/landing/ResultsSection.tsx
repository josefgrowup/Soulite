import { motion } from "framer-motion";
import shopify2 from "@assets/shopify_2_1772031065768.jpg";
import shopify4 from "@assets/shopify_4_1772031065768.jpg";
import shopify8 from "@assets/shopify_8_1772031065768.jpg";
import shopify9 from "@assets/shopify_9_1772031065768.jpg";

const results = [
  { img: shopify8, label: "€59.9M+ Total Sales", desc: "Sept 2021 – Dec 2024" },
  { img: shopify4, label: "€27.5M+ Total Sales", desc: "Jan 2022 – Jan 2024" },
  { img: shopify9, label: "€20.4M+ Total Sales", desc: "Nov 2023 – Dec 2024" },
  { img: shopify2, label: "$14.1M+ Total Sales", desc: "Jul 2023 – Mar 2024" },
];

export default function ResultsSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="ergebnisse" data-section="ergebnisse" data-testid="section-ergebnisse">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/4 rounded-full blur-[120px]" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Echte Ergebnisse</h2>
          <p className="text-muted-foreground text-lg">
            Shopify-Dashboards unserer Kunden – keine Screenshots von fremden Brands.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {results.map((r, i) => (
            <motion.div
              key={i}
              className="card-3d"
              initial={{ opacity: 0, y: 50, rotateX: 12, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="card-3d-inner group rounded-2xl border border-card-border bg-card overflow-hidden depth-shadow-lg depth-shadow-hover transition-all duration-400">
                <div className="p-3 overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.label}
                    className="w-full h-auto rounded-xl group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="px-5 pb-5 pt-2">
                  <p className="font-semibold text-lg">{r.label}</p>
                  <p className="text-sm text-muted-foreground">{r.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-xs text-muted-foreground text-center mt-8 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Disclaimer: Diese Ergebnisse sind keine Garantie für zukünftige Performance. Jedes Business ist individuell.
        </motion.p>
      </div>
    </section>
  );
}
