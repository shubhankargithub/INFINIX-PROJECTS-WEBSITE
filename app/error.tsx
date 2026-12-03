"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[site] unexpected error", error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center py-32">
      <Container>
        <Eyebrow>Something went wrong</Eyebrow>
        <h1 className="mt-7 max-w-3xl text-display">
          This page could not be <span className="italic text-champagne">assembled.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lede text-ivory-muted">
          An unexpected error interrupted this view. You can try again, or return to the portfolio
          index.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button onClick={reset}>Try again</Button>
          <Link
            href="/projects"
            className="text-[0.7rem] uppercase tracking-eyebrow text-champagne hover:text-champagne-bright"
          >
            Go to portfolio →
          </Link>
        </div>
      </Container>
    </section>
  );
}
