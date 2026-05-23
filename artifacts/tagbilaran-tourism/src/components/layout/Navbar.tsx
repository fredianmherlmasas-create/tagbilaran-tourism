import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import logoSrc from "@assets/TagbilaranLogo_1779549954361.webp";

interface NavbarProps {
  hideNavLogo?: boolean;
}

export default function Navbar({ hideNavLogo = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Heritage", href: "/heritage" },
    { name: "TagBeats", href: "/tagbeats" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-foreground/80 backdrop-blur-md border-b border-border/30 text-foreground"
          : "bg-transparent text-white"
      }`}
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo — hidden during intro animation so the animated logo isn't duplicated */}
        <Link href="/" className="flex items-center group" data-testid="nav-logo">
          <img
            src={logoSrc}
            alt="City of Tagbilaran Official Seal"
            width={36}
            height={36}
            className="rounded-full object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-md"
            style={{
              willChange: "transform, opacity",
              opacity: hideNavLogo ? 0 : 1,
              pointerEvents: hideNavLogo ? "none" : "auto",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative py-2 font-medium tracking-wide text-sm transition-colors hover:text-primary"
                data-testid={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/heritage"
            className="hidden md:inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm hover:shadow"
            data-testid="nav-cta"
          >
            Explore City
          </Link>
          <button className="md:hidden p-2" aria-label="Menu" data-testid="nav-menu-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
