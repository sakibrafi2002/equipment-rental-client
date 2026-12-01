import type { Metadata } from "next";
import Link from "next/link";
import Values from "@/components/about/values";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

const AT_A_GLANCE = [
  { label: "Equipment categories", value: "6" },
  { label: "Rental periods", value: "Daily, weekly or monthly" },
  { label: "Payments", value: "Secure checkout with Stripe" },
  { label: "Listings", value: "Reviewed before they go live" },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <SectionHeading
              as="h1"
              title={`About ${SITE_NAME}`}
              subtitle="A simple marketplace that connects people who own equipment with people who need it."
            />
          </Reveal>

          <div className="grid items-start gap-10 lg:grid-cols-2">
            <Reveal className="space-y-4 text-muted-foreground">
              <h2 className="text-2xl font-bold text-foreground">Our mission</h2>
              <p>
                Buying heavy machinery, professional cameras or event gear for a
                single project rarely makes sense. At the same time, plenty of
                equipment sits unused for most of the year.
              </p>
              <p>
                {SITE_NAME} brings both sides together. Owners list what they have
                and earn from it. Renters find the right equipment, book the exact
                dates they need and pay securely online.
              </p>
              <p>
                We review every listing before it appears on the site, show clear
                prices and terms, and keep the whole process, from search to
                payment, in one place.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">At a glance</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl>
                    {AT_A_GLANCE.map((row) => (
                      <div
                        key={row.label}
                        className="flex justify-between gap-4 border-b py-3 text-sm last:border-b-0"
                      >
                        <dt className="text-muted-foreground">{row.label}</dt>
                        <dd className="text-right font-medium">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <Values />

      <section className="py-16 sm:py-20">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground">
            Browse the equipment available today, or get in touch and tell us how
            we can help.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
              Browse equipment
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}