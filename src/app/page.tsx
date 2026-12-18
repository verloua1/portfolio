import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import Skills from "@/components/Skills";
import Credentials from "@/components/Credentials";
import Experience from "@/components/Experience";
import Testimonial from "@/components/Testimonial";
import ResumeCTA from "@/components/ResumeCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <StatsStrip />
        <Skills />
        <Credentials />
        <Experience condensed />
        <Testimonial />
        <ResumeCTA index="03" />
      </main>
      <Footer />
    </>
  );
}
