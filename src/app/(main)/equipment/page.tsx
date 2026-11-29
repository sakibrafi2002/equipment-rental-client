import { Suspense } from "react";
import type { Metadata } from "next";
import EquipmentFilters from "@/components/equipment-filters";
import EquipmentResults from "@/components/equipment-results";
import EquipmentGridSkeleton from "@/components/equipment-grid-skeleton";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "All Equipment" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function AllEquipmentPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            as="h1"
            title="All Equipment"
            subtitle="Search, filter and sort approved equipment from verified owners."
          />
        </Reveal>

        <Suspense fallback={<Skeleton className="mb-8 h-64 w-full rounded-xl" />}>
          <EquipmentFilters />
        </Suspense>

        <Suspense fallback={<EquipmentGridSkeleton count={9} />}>
          <EquipmentResults searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}