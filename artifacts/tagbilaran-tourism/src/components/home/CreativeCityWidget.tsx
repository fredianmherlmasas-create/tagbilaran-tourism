import { motion } from "framer-motion";

export default function CreativeCityWidget() {
  return (
    <div
      className="relative h-full flex flex-col bg-card rounded-2xl border border-card-border/50 shadow-sm overflow-hidden p-6 gap-5 hover:scale-[1.01] transition-transform duration-200"
      style={{ willChange: "transform" }}
      data-testid="creative-city-widget"
    >
      {/* Subtle green gradient corner */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(149 55% 38% / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between relative z-10">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
          Creative City
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-accent text-accent-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Candidacy Active
        </span>
      </div>

      {/* Pulse indicator */}
      <div className="flex items-center gap-4 relative z-10">
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.7, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="absolute w-10 h-10 rounded-full bg-primary"
            style={{ willChange: "transform, opacity" }}
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-7 h-7 rounded-full bg-primary relative z-10 flex items-center justify-center"
            style={{ willChange: "transform" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </motion.div>
        </div>
        <div>
          <h3 className="font-serif font-bold text-xl text-foreground leading-tight">
            UNESCO Music Bid
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">Creative Cities Network</p>
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-muted-foreground leading-relaxed relative z-10 flex-1">
        Tagbilaran is pursuing its bid as a UNESCO Creative City of Music, celebrating the living musical traditions of Bohol — from Kundiman to Kuratsa.
      </p>

      {/* Progress */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-medium">Bid Progress</span>
          <span className="font-bold text-primary">73%</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "73%" }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-primary"
            style={{ willChange: "width" }}
          />
        </div>
      </div>

      {/* Waveform decoration */}
      <div className="flex items-end gap-[3px] h-8 relative z-10">
        {[4, 8, 14, 10, 18, 12, 6, 16, 9, 13, 7, 15, 11, 5, 17].map((h, i) => (
          <motion.div
            key={i}
            animate={{ scaleY: [1, 0.5 + Math.random() * 0.5, 1] }}
            transition={{
              repeat: Infinity,
              duration: 1.2 + (i % 4) * 0.2,
              delay: i * 0.05,
              ease: "easeInOut",
            }}
            className="flex-1 rounded-full bg-primary/30"
            style={{ height: `${h}px`, transformOrigin: "bottom", willChange: "transform" }}
          />
        ))}
      </div>

      {/* Footer link */}
      <a
        href="#"
        className="relative z-10 text-xs font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 mt-auto"
        data-testid="creative-city-link"
      >
        View Campaign
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </a>
    </div>
  );
}
