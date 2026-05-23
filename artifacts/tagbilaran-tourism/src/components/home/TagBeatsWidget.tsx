import { motion } from "framer-motion";
import { Link } from "wouter";

const bars = [6, 12, 18, 8, 22, 14, 10, 20, 7, 16, 11, 19];

export default function TagBeatsWidget() {
  return (
    <div
      className="relative flex flex-col bg-card rounded-2xl border border-card-border/50 shadow-sm overflow-hidden p-5 gap-3 hover:scale-[1.01] transition-transform duration-200 h-full"
      style={{
        background: "linear-gradient(145deg, hsl(224 23% 12%) 0%, hsl(145 40% 14%) 100%)",
        willChange: "transform",
      }}
      data-testid="tagbeats-widget"
    >
      <span className="text-[10px] uppercase tracking-widest font-semibold text-white/40">
        TagBeats
      </span>

      <h3 className="font-serif font-bold text-white text-base leading-tight">
        Music of<br />Tagbilaran
      </h3>

      {/* Waveform */}
      <div className="flex items-end gap-[3px] h-10 mt-auto">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            animate={{ scaleY: [1, 0.4 + Math.random() * 0.5, 1] }}
            transition={{
              repeat: Infinity,
              duration: 0.8 + (i % 3) * 0.15,
              delay: i * 0.04,
              ease: "easeInOut",
            }}
            className="flex-1 rounded-full bg-primary"
            style={{ height: `${h}px`, transformOrigin: "bottom", willChange: "transform" }}
          />
        ))}
      </div>

      <Link
        href="/tagbeats"
        className="text-[10px] font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 mt-1"
        data-testid="tagbeats-link"
      >
        Explore Sounds
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </Link>
    </div>
  );
}
