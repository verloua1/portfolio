import { ExperienceSummary } from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import SelectedWork from "@/components/SelectedWork";
import Skills from "@/components/Skills";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Stats />
        <SelectedWork />
        <ExperienceSummary />
        <Testimonials />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
