import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import CaseStudies from "@/components/CaseStudies";
import { ExperienceFull } from "@/components/Experience";
import Footer from "@/components/Footer";

const title = "Experience & Case Studies — Louis Vera";
const description =
  "Full work history and case studies for Louis Vera — federal platform modernization, Java/Spring Boot microservices, and schema-driven UI platforms.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://verloua.com/experience" },
  openGraph: {
    title,
    description,
    url: "https://verloua.com/experience",
    siteName: "Louis Vera",
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 sm:pt-24">
          <h1 className="headline max-w-5xl">
            Experience.{" "}
            <span className="text-muted">Every role, and the engineering behind it.</span>
          </h1>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <a href="#shipped" className="text-link py-1">
              Skip to the case studies
            </a>
            <Link href="/" className="text-link py-1">
              Back home
            </Link>
          </p>
        </div>

        <ExperienceFull />
        <CaseStudies />
      </main>
      <Footer />
    </>
  );
}
