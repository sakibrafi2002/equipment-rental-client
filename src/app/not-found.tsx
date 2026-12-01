import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/site-shell";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <SiteShell>
      <section className="flex flex-col items-center gap-5 px-4 py-24 text-center">
        <span className="rounded-xl bg-[#111827] px-8 py-3 font-heading text-7xl font-bold text-primary ring-1 ring-border">
          404
        </span>
        <h1 className="text-3xl font-bold sm:text-4xl">Page not found</h1>
        <p className="max-w-md text-muted-foreground">
          The page you are looking for does not exist, or it may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Back to home
          </Link>
          <Link
            href="/equipment"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Browse equipment
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}