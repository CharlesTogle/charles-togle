import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering notes and write-ups from Charles Nathaniel Togle. First posts coming soon.",
  alternates: {
    canonical: "/blog",
  },
  // Placeholder page: keep out of search index until real posts exist.
  robots: {
    index: false,
    follow: true,
  },
};

export default function Blog() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="flex min-h-svh items-center bg-ground pt-24 pb-20"
    >
      <div className="shell max-w-2xl">
        <h1 id="blog-heading" className="display-hero">
          Engineering notes, coming soon.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.6] text-ink-secondary">
          Nothing published yet — I&apos;ll be writing about video-search cost optimization, Node.js memory
          debugging, and Postgres queue reliability here.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-primary">
            Back to portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
