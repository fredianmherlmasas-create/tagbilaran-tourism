import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { label: "UNESCO Creative City", value: "Music Bid" },
  { label: "Barangays", value: "117" },
  { label: "City Established", value: "1742" },
];

export default function HeroSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame: number;
    const onScroll = () => {
      frame = requestAnimationFrame(() => {
        const y = window.scrollY * 0.35;
        el.style.transform = `translateY(${y}px) translateZ(0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const headline1 = "Tagbilaran".split("");
  const headline2 = "Where Heritage".split(" ");
  const headline3 = "Meets Tomorrow".split(" ");

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ willChange: "transform" }}
      data-testid="hero-section"
    >
      {/* Background gradient landscape */}
      <div
        ref={scrollRef}
        className="absolute inset-0 -top-10"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 30%, hsl(145 60% 18% / 0.95) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 80% 60%, hsl(175 55% 28% / 0.6) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 20% 80%, hsl(38 70% 40% / 0.35) 0%, transparent 55%),
            linear-gradient(
              160deg,
              hsl(145 45% 12%) 0%,
              hsl(160 50% 20%) 25%,
              hsl(175 45% 28%) 50%,
              hsl(195 40% 32%) 70%,
              hsl(38 50% 32%) 100%
            )`,
          willChange: "transform",
        }}
      />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            City of Peace and Friendship
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-3">
          <div className="flex justify-center gap-[0.02em]" aria-label="Tagbilaran">
            {headline1.map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[min(14vw,9rem)] font-sans font-extrabold text-white leading-none tracking-tighter"
                style={{ willChange: "transform, opacity" }}
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden mb-2">
          <div className="flex justify-center gap-4">
            {headline2.map((word, i) => (
              <motion.span
                key={i}
                custom={headline1.length + i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[min(6vw,4rem)] font-sans font-semibold text-white/90 leading-tight tracking-tight"
                style={{ willChange: "transform, opacity" }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden mb-10">
          <div className="flex justify-center gap-4">
            {headline3.map((word, i) => (
              <motion.span
                key={i}
                custom={headline1.length + headline2.length + i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[min(6vw,4rem)] font-sans font-semibold text-primary/90 leading-tight tracking-tight"
                style={{ willChange: "transform, opacity" }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-white/60 text-base font-medium tracking-widest uppercase mb-12"
        >
          Bohol, Philippines
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4 mb-16"
          style={{ willChange: "transform, opacity" }}
        >
          <Link
            href="/heritage"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-lg shadow-primary/25"
            style={{ willChange: "transform" }}
            data-testid="hero-cta-discover"
          >
            Discover the City
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </Link>
          <button
            className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 hover:border-white/50 transition-all hover:scale-105 backdrop-blur-sm"
            style={{ willChange: "transform" }}
            data-testid="hero-cta-watch"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path d="m10 8 6 4-6 4V8z"/>
            </svg>
            Watch Story
          </button>
        </motion.div>

        {/* Stats chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
          data-testid="hero-stats"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/15 bg-white/8 backdrop-blur-md"
            >
              <span className="text-white/50 text-xs font-medium tracking-wide">{stat.label}</span>
              <span className="w-px h-3 bg-white/20" />
              <span className="text-white font-semibold text-xs">{stat.value}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="relative z-10 flex justify-center pb-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 text-white/40"
          style={{ willChange: "transform" }}
        >
          <span className="text-[10px] tracking-widest uppercase font-medium">Scroll</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
