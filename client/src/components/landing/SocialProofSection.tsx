import { motion } from "framer-motion";
import badgesImg from "@assets/badges_mobile_(1)_1772031065768.png";

export default function SocialProofSection() {
  return (
    <section className="py-12 md:py-16 border-y border-border bg-muted/30" data-section="social-proof" data-testid="section-social-proof">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <motion.p
          className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider font-medium"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Vertraut von führenden Partnern
        </motion.p>
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <img
            src={badgesImg}
            alt="Partner-Logos: Meta Business Partner, Forbes Agency Council, Shopify Partners, Klaviyo Master, Google Partner, Two Comma Club"
            className="max-w-full h-auto opacity-60 max-h-16 md:max-h-20 object-contain hover:opacity-80 transition-opacity duration-300"
          />
        </motion.div>
      </div>
    </section>
  );
}
