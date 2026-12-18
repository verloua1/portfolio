import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Experience from "@/components/Experience";
import Replacements from "@/components/Replacements";
import Footer from "@/components/Footer";

const title = "Experience & Case Studies — Louis Vera";
const description =
  "Full work history and case studies for Louis Vera — IRS modernization engineering, Java/Spring Boot microservices, and schema-driven UI platforms.";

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
        <div className="mx-auto w-full max-w-6xl px-6 pt-10 sm:px-10 sm:pt-14">
          <h1 className="headline">Four IRS systems since 2024.</h1>
          <p className="mt-6 max-w-2xl">
            The full version — every role, every program, and the engineering problems behind each
            one.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <a href="#shipped" className="text-link">
              Skip to the case studies
            </a>
            <Link href="/" className="text-link">
              Back home
            </Link>
          </p>
        </div>

        <Experience />
        <Replacements />
      </main>
      <Footer />
    </>
  );
}
