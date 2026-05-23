import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Heritage from "@/pages/Heritage";
import TagBeats from "@/pages/TagBeats";
import LogoIntro from "@/components/LogoIntro";

const queryClient = new QueryClient();

const alreadyPlayed = sessionStorage.getItem("intro-played") === "true";

function Router({ hideNavLogo }: { hideNavLogo: boolean }) {
  return (
    <Switch>
      <Route path="/" component={() => <Home hideNavLogo={hideNavLogo} />} />
      <Route path="/heritage" component={Heritage} />
      <Route path="/tagbeats" component={TagBeats} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [introPlaying, setIntroPlaying] = useState(!alreadyPlayed);

  function handleIntroComplete() {
    sessionStorage.setItem("intro-played", "true");
    setIntroPlaying(false);
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {introPlaying && <LogoIntro onComplete={handleIntroComplete} />}
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router hideNavLogo={introPlaying} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
