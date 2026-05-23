import { useRef } from "react";
import { motion } from "framer-motion";

const destinations = [
  {
    id: "baclayon",
    name: "Baclayon Church",
    year: "Est. 1595",
    description: "One of the oldest stone churches in the Philippines",
    gradient: "linear-gradient(160deg, hsl(30 40% 22%) 0%, hsl(20 35% 32%) 50%, hsl(38 45% 40%) 100%)",
    accent: "hsl(38 80% 55%)",
  },
  {
    id: "chocolate-hills",
    name: "Chocolate Hills Complex",
    year: "UNESCO Geopark",
    description: "1,268 perfectly conical hills spanning 50 sq km",
    gradient: "linear-gradient(160deg, hsl(120 30% 18%) 0%, hsl(100 35% 28%) 50%, hsl(80 40% 38%) 100%)",
    accent: "hsl(100 55% 50%)",
  },
  {
    id: "manga",
    name: "Manga Mangrove Eco-Park",
    year: "Nature Reserve",
    description: "Living green lungs of Tagbilaran Bay",
    gradient: "linear-gradient(160deg, hsl(160 50% 12%) 0%, hsl(149 55% 20%) 50%, hsl(140 45% 30%) 100%)",
    accent: "hsl(149 60% 45%)",
  },
  {
    id: "cathedral",
    name: "Tagbilaran Cathedral",
    year: "Est. 1768",
    description: "The spiritual heart of Tagbilaran City",
    gradient: "linear-gradient(160deg, hsl(220 30% 18%) 0%, hsl(210 35% 28%) 50%, hsl(200 40% 38%) 100%)",
    accent: "hsl(200 60% 55%)",
  },
];

export default function ExploreSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12" data-testid="explore-section">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
          Discover
        </span>
        <div className="mt-2 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground leading-tight">
              Discover Tagbilaran
              <span className="block mt-1 w-16 h-1 rounded-full bg-primary" />
            </h2>
            <p className="mt-3 text-muted-foreground text-sm font-medium">
              12 heritage sites. 7 nature reserves. Endless stories.
            </p>
          </div>
          <a
            href="#"
            className="hidden md:flex shrink-0 items-center gap-2 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
            data-testid="explore-all-link"
          >
            View All Sites
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </a>
        </div>
      </motion.div>

      {/* Horizontal scroll cards */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {destinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0 w-64 md:w-72 rounded-2xl overflow-hidden cursor-pointer group"
            style={{
              aspectRatio: "3/4",
              background: dest.gradient,
              willChange: "transform, opacity",
            }}
            data-testid={`explore-card-${dest.id}`}
          >
            {/* Decorative circles */}
            <div
              className="absolute top-4 right-4 w-20 h-20 rounded-full opacity-20"
              style={{ background: dest.accent }}
            />
            <div
              className="absolute top-8 right-8 w-10 h-10 rounded-full opacity-30"
              style={{ background: dest.accent }}
            />

            {/* Overlay gradient */}
            <div
              className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-300"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
              }}
            />

            {/* Hover scale */}
            <div
              className="absolute inset-0 scale-100 group-hover:scale-105 transition-transform duration-500"
              style={{ background: dest.gradient, zIndex: -1, willChange: "transform" }}
            />

            {/* Year badge */}
            <div className="absolute top-4 left-4">
              <span
                className="text-[10px] font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                }}
              >
                {dest.year}
              </span>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-serif font-bold text-white text-lg leading-tight mb-1">
                {dest.name}
              </h3>
              <p className="text-white/60 text-xs leading-relaxed">{dest.description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ color: dest.accent }}>
                Explore
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
