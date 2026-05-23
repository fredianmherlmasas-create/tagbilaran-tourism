import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoSrc from "@assets/TagbilaranLogo_1779549954361.webp";

interface LogoIntroProps {
  onComplete: () => void;
}

export default function LogoIntro({ onComplete }: LogoIntroProps) {
  const [phase, setPhase] = useState<"center" | "fly" | "done">("center");
  const logoRef = useRef<HTMLImageElement>(null);

  // After a brief hold in center, trigger the fly-to-corner phase
  useEffect(() => {
    const t = setTimeout(() => setPhase("fly"), 900);
    return () => clearTimeout(t);
  }, []);

  function handleFlyComplete() {
    setPhase("done");
    // Small delay so the navbar logo is visible before overlay disappears
    setTimeout(onComplete, 120);
  }

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Dark overlay that fades out as logo flies away */}
          <motion.div
            className="absolute inset-0 bg-black"
            animate={{ opacity: phase === "fly" ? 0 : 0.85 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* The logo */}
          {phase === "center" && (
            <motion.img
              ref={logoRef}
              src={logoSrc}
              alt="City of Tagbilaran"
              initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-32 h-32 rounded-full drop-shadow-2xl"
              style={{ willChange: "transform, opacity" }}
            />
          )}

          {phase === "fly" && (
            <motion.img
              src={logoSrc}
              alt="City of Tagbilaran"
              initial={{
                position: "fixed",
                width: 128,
                height: 128,
                top: "50%",
                left: "50%",
                x: "-50%",
                y: "-50%",
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                top: 9,
                left: 24,
                x: 0,
                y: 0,
                width: 36,
                height: 36,
                rotate: 720,
                opacity: 1,
              }}
              transition={{
                duration: 1.1,
                ease: [0.4, 0, 0.2, 1],
                rotate: { duration: 1.1, ease: "easeInOut" },
              }}
              onAnimationComplete={handleFlyComplete}
              className="rounded-full drop-shadow-lg"
              style={{ willChange: "transform, opacity", position: "fixed" }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
