import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/Inc_studio_(2)_1772031069616.png";

export default function IntroSplash({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"logo" | "expand" | "done">("logo");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("expand"), 1400);
    const t2 = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[hsl(217,91%,12%)]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(217 91% 40% / 0.3) 0%, transparent 70%)",
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                scale: phase === "expand" ? [1, 3] : [0.8, 1.1, 0.9, 1],
              }}
              transition={{
                duration: phase === "expand" ? 0.8 : 2,
                repeat: phase === "expand" ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          <motion.div className="relative flex flex-col items-center">
            <motion.img
              src={logoPath}
              alt="Soulite"
              className="h-20 md:h-28 w-auto drop-shadow-2xl"
              initial={{ opacity: 0, scale: 0.3, rotateY: -90 }}
              animate={
                phase === "logo"
                  ? { opacity: 1, scale: 1, rotateY: 0 }
                  : { opacity: 0, scale: 1.5, y: -40 }
              }
              transition={{
                duration: phase === "logo" ? 0.8 : 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            <motion.div
              className="mt-6 flex gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "logo" ? 1 : 0 }}
              transition={{ delay: 0.6, duration: 0.3 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-white/60"
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
