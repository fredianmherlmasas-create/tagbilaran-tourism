import { motion } from "framer-motion";

const pins = [
  { top: "38%", left: "28%", label: "Baclayon Church" },
  { top: "55%", left: "60%", label: "Chocolate Hills" },
  { top: "25%", left: "55%", label: "City Cathedral" },
];

const tags = ["Baclayon Church", "Bohol Geopark", "Capitol Building"];

export default function HeritageGatewayModule() {
  return (
    <div
      className="relative flex flex-col bg-card rounded-2xl border border-card-border/50 shadow-sm overflow-hidden hover:scale-[1.01] transition-transform duration-200 h-full"
      style={{ willChange: "transform" }}
      data-testid="heritage-gateway-module"
    >
      {/* Card header */}
      <div className="flex items-center justify-between px-5 py-4 flex-shrink-0">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
          Heritage Gateway
        </span>
        <a
          href="#"
          className="text-xs font-semibold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
          data-testid="heritage-explore-link"
        >
          Explore Sites
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </a>
      </div>

      {/* Map area */}
      <div
        className="relative flex-1 min-h-[160px]"
        style={{
          background: "linear-gradient(145deg, hsl(215 25% 18%) 0%, hsl(220 30% 12%) 100%)",
        }}
      >
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>

        {/* Contour lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
          <path d="M0 110 Q100 80 200 110 Q300 140 400 110" stroke="white" fill="none" strokeWidth="1"/>
          <path d="M0 140 Q100 110 200 140 Q300 170 400 140" stroke="white" fill="none" strokeWidth="1"/>
          <path d="M0 80 Q100 50 200 80 Q300 110 400 80" stroke="white" fill="none" strokeWidth="1"/>
          <path d="M0 170 Q100 140 200 170 Q300 200 400 170" stroke="white" fill="none" strokeWidth="1"/>
        </svg>

        {/* Compass rose */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="opacity-20">
            <circle cx="32" cy="32" r="30" stroke="white" strokeWidth="1"/>
            <circle cx="32" cy="32" r="20" stroke="white" strokeWidth="0.5"/>
            <path d="M32 4 L35 28 L32 32 L29 28 Z" fill="white"/>
            <path d="M32 60 L29 36 L32 32 L35 36 Z" fill="white" opacity="0.4"/>
            <path d="M4 32 L28 35 L32 32 L28 29 Z" fill="white" opacity="0.4"/>
            <path d="M60 32 L36 29 L32 32 L36 35 Z" fill="white" opacity="0.4"/>
            <text x="32" y="20" textAnchor="middle" fill="white" fontSize="6" fontFamily="sans-serif">N</text>
          </svg>
        </div>

        {/* Location pins */}
        {pins.map((pin, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: pin.top, left: pin.left }}
            animate={{ y: [0, -4, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.2 + i * 0.4,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          >
            <div className="relative group cursor-pointer" data-testid={`heritage-pin-${i}`}>
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.7 }}
                className="absolute inset-0 -m-2 rounded-full bg-primary"
              />
              <div className="w-3 h-3 rounded-full bg-primary border-2 border-white relative z-10 shadow-md" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white/90 backdrop-blur-sm text-[9px] font-semibold text-foreground px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {pin.label}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Coming soon badge */}
        <div className="absolute bottom-4 right-4">
          <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 text-white/70 text-[10px] font-medium tracking-wide">
            Interactive Map · Coming Soon
          </div>
        </div>
      </div>

      {/* Heritage tags */}
      <div className="flex flex-wrap gap-2 px-5 py-4 flex-shrink-0">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-semibold px-3 py-1 rounded-full bg-accent text-accent-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
