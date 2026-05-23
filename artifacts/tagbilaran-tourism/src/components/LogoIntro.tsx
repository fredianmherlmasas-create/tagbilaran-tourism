import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoSrc from "@assets/TagbilaranLogo_1779549954361.webp";

interface LogoIntroProps {
  onComplete: () => void;
}

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export default function LogoIntro({ onComplete }: LogoIntroProps) {
  const [phase, setPhase] = useState<"center" | "fly" | "done">("center");
  const [target, setTarget] = useState<TargetRect | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      // Measure the exact position of the navbar logo element
      const navLogo = document.querySelector<HTMLElement>('[data-testid="nav-logo"]');
      if (navLogo) {
        const img = navLogo.querySelector("img");
        const el = img ?? navLogo;
        const rect = el.getBoundingClientRect();
        setTarget({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
      } else {
        // fallback: top-left corner estimate
        setTarget({ top: 10, left: 24, width: 36, height: 36 });
      }
      setPhase("fly");
    }, 900);
    return () => clearTimeout(t);
  }, []);

  function handleFlyComplete() {
    setPhase("done");
    setTimeout(onComplete, 100);
  }

  // Center position of the viewport
  const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 640;
  const centerY = typeof window !== "undefined" ? window.innerHeight / 2 : 400;
  const bigSize = 120;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-[100] pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Dark backdrop — fades out as the logo flies away */}
          <motion.div
            className="absolute inset-0 bg-black"
            animate={{ opacity: phase === "fly" ? 0 : 0.88 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
          />

          {/* Logo: centered entrance */}
          {phase === "center" && (
            <motion.img
              src={logoSrc}
              alt="City of Tagbilaran"
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute rounded-full drop-shadow-2xl"
              style={{
                width: bigSize,
                height: bigSize,
                top: centerY - bigSize / 2,
                left: centerX - bigSize / 2,
                willChange: "transform, opacity",
              }}
            />
          )}

          {/* Logo: fly to exact navbar position */}
          {phase === "fly" && target && (
            <motion.img
              src={logoSrc}
              alt="City of Tagbilaran"
              initial={{
                width: bigSize,
                height: bigSize,
                top: centerY - bigSize / 2,
                left: centerX - bigSize / 2,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                width: target.width,
                height: target.height,
                top: target.top,
                left: target.left,
                rotate: 720,
                opacity: 1,
              }}
              transition={{
                duration: 1.05,
                ease: [0.4, 0, 0.2, 1],
                rotate: { duration: 1.05, ease: "easeInOut" },
              }}
              onAnimationComplete={handleFlyComplete}
              className="absolute rounded-full drop-shadow-lg"
              style={{ willChange: "transform, opacity, width, height, top, left" }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
