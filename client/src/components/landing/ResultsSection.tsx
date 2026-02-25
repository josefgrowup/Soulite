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
    <section className="py-20 md:py-28" id="ergebnisse" data-section="ergebnisse" data-testid="section-ergebnisse">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Echte Ergebnisse</h2>
          <p className="text-muted-foreground text-lg">
            Shopify-Dashboards unserer Kunden – keine Screenshots von fremden Brands.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {results.map((r, i) => (
            <motion.div
              key={i}
              className="group rounded-2xl border border-card-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="p-3 overflow-hidden">
                <img
                  src={r.img}
                  alt={r.label}
                  className="w-full h-auto rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="px-5 pb-5 pt-2">
                <p className="font-semibold text-lg">{r.label}</p>
                <p className="text-sm text-muted-foreground">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-xs text-muted-foreground text-center mt-8 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Disclaimer: Diese Ergebnisse sind keine Garantie für zukünftige Performance. Jedes Business ist individuell.
        </motion.p>
      </div>
    </section>
  );
}
