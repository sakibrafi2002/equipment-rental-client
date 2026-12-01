"use client";

import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import SiteShell from "@/components/site-shell";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SiteShell>
      <section className="flex flex-col items-center gap-5 px-4 py-24 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#111827] text-primary ring-1 ring-border">
          <TriangleAlert className="h-10 w-10" />
        </span>
        <h1 className="text-3xl font-bold sm:text-4xl">Something went wrong</h1>
        <p className="max-w-md text-muted-foreground">
          An unexpected error happened. You can try again, or go back to the home
          page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Back to home
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}