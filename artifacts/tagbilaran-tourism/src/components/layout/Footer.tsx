import { Link } from "wouter";
import logoSrc from "@assets/TagbilaranLogo_1779549954361.webp";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/60 py-16 px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white">
              <img
                src={logoSrc}
                alt="City of Tagbilaran Official Seal"
                width={44}
                height={44}
                className="rounded-full object-contain opacity-90"
              />
              <span className="font-sans font-bold tracking-widest text-lg">TAGBILARAN</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              The City of Peace and Friendship. Official digital tourism platform for Tagbilaran City, Bohol.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/heritage" className="hover:text-primary transition-colors">Heritage</Link></li>
              <li><Link href="/tagbeats" className="hover:text-primary transition-colors">TagBeats</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>City Hall, J.A. Clarin St.</li>
              <li>Tagbilaran City, Bohol 6300</li>
              <li><a href="mailto:tourism@tagbilaran.gov.ph" className="hover:text-primary transition-colors">tourism@tagbilaran.gov.ph</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs">
          <p>© 2026 City Government of Tagbilaran · Official Tourism Platform</p>
        </div>
      </div>
    </footer>
  );
}
