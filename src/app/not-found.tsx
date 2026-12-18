import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-14 sm:px-8 sm:pt-24">
        <h1 className="headline">This page doesn’t exist.</h1>
        <p className="mt-6 mb-8 text-lg text-muted">The link may be old, or the address may have a typo.</p>
        <Link href="/" className="button button-solid">
          Go to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
