import About from "@/components/About";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Replacements from "@/components/Replacements";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Replacements summary />
        <Testimonials />
        <Experience condensed />
        <About />
        <Skills />
        <Resume />
      </main>
      <Footer />
    </>
  );
}
