import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Agitation } from "@/components/Agitation";
import { Solution } from "@/components/Solution";
import { SocialProof } from "@/components/SocialProof";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink-950 text-bone">
      <Nav />
      <Hero />
      <Agitation />
      <Solution />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </main>
  );
}
