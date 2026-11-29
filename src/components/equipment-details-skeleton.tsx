import { Skeleton } from "@/components/ui/skeleton";

export default function EquipmentDetailsSkeleton() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl space-y-8 px-4">
        <Skeleton className="h-5 w-48" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-9 w-1/2" />
            <Skeleton className="h-44 w-full rounded-xl" />
            <Skeleton className="h-11 w-2/3" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-40 w-full rounded-xl lg:col-span-2" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      </div>
    </section>
  );
}