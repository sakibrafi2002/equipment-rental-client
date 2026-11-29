import { Suspense } from "react";
import Link from "next/link";
import Hero from "@/components/home/hero";
import FeaturedEquipment from "@/components/home/featured-equipment";
import EquipmentGridSkeleton from "@/components/equipment-grid-skeleton";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <SectionHeading
              title="Featured Equipment"
              subtitle="Approved equipment from verified owners, ready to rent."
            />
          </Reveal>

          <Suspense fallback={<EquipmentGridSkeleton />}>
            <FeaturedEquipment />
          </Suspense>

          <Reveal className="mt-10 text-center">
            <Link
              href="/equipment"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              View All Equipment
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}