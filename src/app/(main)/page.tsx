import { Suspense } from "react";
import Link from "next/link";
import Hero from "@/components/home/hero";
import Categories from "@/components/home/categories";
import FeaturedEquipment from "@/components/home/featured-equipment";
import HowItWorks from "@/components/home/how-it-works";
import WhyChooseUs from "@/components/home/why-choose-us";
import Reviews from "@/components/home/reviews";
import OwnerCta from "@/components/home/owner-cta";
import EquipmentGridSkeleton from "@/components/equipment-grid-skeleton";
import ReviewsSkeleton from "@/components/reviews-skeleton";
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

      <Categories />
      <HowItWorks />
      <WhyChooseUs />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <SectionHeading
              title="What Our Customers Say"
              subtitle="Real stories from people who rented with us."
            />
          </Reveal>

          <Suspense fallback={<ReviewsSkeleton />}>
            <Reviews />
          </Suspense>
        </div>
      </section>

      <OwnerCta />
    </>
  );
}