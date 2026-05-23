import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/60 py-16 px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
              </svg>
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
