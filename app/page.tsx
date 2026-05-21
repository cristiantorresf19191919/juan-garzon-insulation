import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { HouseDiagram } from "@/components/HouseDiagram";
import { Services } from "@/components/Services";
import { Quiz } from "@/components/Quiz";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { Apply } from "@/components/Apply";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-cream text-ink">
      <Nav />
      <Hero />
      <Marquee />
      <HouseDiagram />
      <Services />
      <Quiz />
      <Process />
      <Testimonials />
      <Apply />
      <Footer />
    </main>
  );
}
