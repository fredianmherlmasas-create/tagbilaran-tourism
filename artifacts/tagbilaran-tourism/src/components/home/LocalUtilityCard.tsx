import { useState, useEffect } from "react";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function SunCloudIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="13" r="7" fill="hsl(38 92% 55%)" opacity="0.9"/>
      <path d="M15 3V1M15 25V23M25 13H27M3 13H1M22.07 6.93L23.54 5.46M6.93 19.07L5.46 20.54M22.07 19.07L23.54 20.54M6.93 6.93L5.46 5.46" stroke="hsl(38 80% 50%)" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="10" y="22" width="24" height="12" rx="6" fill="hsl(220 14% 85%)"/>
      <rect x="7" y="26" width="18" height="10" rx="5" fill="hsl(220 14% 78%)"/>
    </svg>
  );
}

function WindIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="hsl(149 55% 38%)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2"/>
      <path d="M12.59 19.41A2 2 0 1 0 14 16H2"/>
      <path d="M6.8 13.8A2 2 0 1 0 8 11H2"/>
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="hsl(149 55% 38% / 0.2)" stroke="hsl(149 55% 38%)"/>
    </svg>
  );
}

export default function LocalUtilityCard() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative flex flex-col bg-card rounded-2xl border border-card-border/50 shadow-sm overflow-hidden p-5 gap-4 hover:scale-[1.01] transition-transform duration-200 h-full"
      style={{
        background: "linear-gradient(135deg, hsl(0 0% 100%) 0%, hsl(149 45% 97%) 100%)",
        willChange: "transform",
      }}
      data-testid="local-utility-card"
    >
      <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
        Local Time · Weather
      </span>

      {/* Time display */}
      <div className="flex items-baseline gap-3">
        <span
          className="font-sans font-bold text-3xl text-foreground tabular-nums leading-none"
          data-testid="local-time"
        >
          {formatTime(now)}
        </span>
        <span className="text-xs text-muted-foreground font-medium">PHT</span>
      </div>

      <p className="text-xs text-muted-foreground font-medium -mt-2">
        {formatDate(now)}
      </p>

      {/* Weather */}
      <div className="flex items-center gap-4 mt-auto">
        <SunCloudIcon />
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground leading-none">29°C</span>
            <span className="text-xs text-muted-foreground">Partly Cloudy</span>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Tagbilaran City, Bohol</p>
        </div>
      </div>

      {/* Wind / Humidity */}
      <div className="flex items-center gap-6 pt-3 border-t border-border/50">
        <div className="flex items-center gap-1.5">
          <WindIcon />
          <span className="text-xs font-medium text-foreground">12 km/h</span>
          <span className="text-[10px] text-muted-foreground">Wind</span>
        </div>
        <div className="flex items-center gap-1.5">
          <DropletIcon />
          <span className="text-xs font-medium text-foreground">78%</span>
          <span className="text-[10px] text-muted-foreground">Humidity</span>
        </div>
      </div>
    </div>
  );
}
