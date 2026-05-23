import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TagBeats() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-sans text-foreground mb-4">TagBeats</h1>
          <p className="text-muted-foreground text-lg">Coming in Part 2</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
