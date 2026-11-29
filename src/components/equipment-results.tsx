import Link from "next/link";
import EquipmentCard from "@/components/equipment-card";
import Reveal from "@/components/motion/reveal";
import Pagination from "@/components/pagination";
import { buttonVariants } from "@/components/ui/button";
import { getEquipmentList } from "@/lib/equipment-api";
import type { EquipmentListResponse } from "@/types/equipment";

const FILTER_KEYS = [
  "search",
  "category",
  "rentalType",
  "minPrice",
  "maxPrice",
  "availability",
  "sort",
];
const PAGE_SIZE = 9;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function EquipmentResults({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const resolved = await searchParams;

  const filterQuery = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    const value = resolved[key];
    const text = Array.isArray(value) ? value[0] : value;
    if (text) filterQuery.set(key, text);
  }

  const rawPage = Number(
    Array.isArray(resolved.page) ? resolved.page[0] : resolved.page
  );
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const apiQuery = new URLSearchParams(filterQuery);
  apiQuery.set("page", String(page));
  apiQuery.set("limit", String(PAGE_SIZE));

  let data: EquipmentListResponse;
  try {
    data = await getEquipmentList(apiQuery);
  } catch {
    return (
      <p className="py-10 text-center text-muted-foreground">
        We could not load the equipment right now. Please try again soon.
      </p>
    );
  }

  if (data.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="text-lg font-semibold">No equipment matches your search.</p>
        <p className="text-muted-foreground">
          Try changing or clearing your filters.
        </p>
        <Link href="/equipment" className={buttonVariants({ variant: "outline" })}>
          Clear Filters
        </Link>
      </div>
    );
  }

  const start = (data.page - 1) * data.limit + 1;
  const end = start + data.items.length - 1;

  return (
    <>
      <p className="mb-6 text-sm text-muted-foreground">
        Showing {start}&ndash;{end} of {data.total} items
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item, index) => (
          <Reveal key={item._id} delay={index * 0.05} className="h-full">
            <EquipmentCard equipment={item} />
          </Reveal>
        ))}
      </div>

      <Pagination
        currentPage={data.page}
        totalPages={data.totalPages}
        query={filterQuery.toString()}
      />
    </>
  );
}