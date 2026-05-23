import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import BentoGrid from "@/components/home/BentoGrid";
import ExploreSection from "@/components/home/ExploreSection";

interface HomeProps {
  hideNavLogo?: boolean;
}

export default function Home({ hideNavLogo = false }: HomeProps) {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background selection:bg-primary/20">
      <Navbar hideNavLogo={hideNavLogo} />
      <main className="flex-1">
        <HeroSection />

        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <BentoGrid />
        </section>

        <section className="py-24 w-full bg-secondary/30">
          <ExploreSection />
        </section>
      </main>
      <Footer />
    </div>
  );
}
