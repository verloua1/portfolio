import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Experience from "@/components/Experience";
import Shipped from "@/components/Shipped";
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
      <main className="flex flex-1 flex-col pt-24">
        <div className="border-b border-border px-6 pb-12 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/"
              className="font-mono text-xs text-muted transition-colors hover:text-foreground"
            >
              ← Back home
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Experience &amp; Case Studies
            </h1>
            <p className="mt-3 max-w-xl text-muted">
              The full version — every role, every program, and the engineering
              problems behind each one.
            </p>
          </div>
        </div>

        <Experience index="01" />
        <Shipped index="02" />
      </main>
      <Footer />
    </>
  );
}
