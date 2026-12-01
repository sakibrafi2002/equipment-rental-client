import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/how-it-works/faq";
import Steps from "@/components/how-it-works/steps";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-16 px-4">
        <Reveal>
          <SectionHeading
            as="h1"
            title="How It Works"
            subtitle="Everything you need to know to rent equipment or to list your own."
          />
        </Reveal>

        <Steps />
        <Faq />

        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground">Still have a question?</p>
          <Link href="/contact" className={buttonVariants({ size: "lg" })}>
            Contact us
          </Link>
        </Reveal>
      </div>
    </section>
  );
}