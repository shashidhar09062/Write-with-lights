import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[70svh] items-center justify-center bg-ink px-5">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-serif text-7xl text-gold-2">404</p>
        <h1 className="mt-4 font-serif text-4xl text-ivory">This frame is blank.</h1>
        <p className="mt-5 text-mist">
          The page you are looking for has moved, or was never captured. Let&apos;s get
          you back to light.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
