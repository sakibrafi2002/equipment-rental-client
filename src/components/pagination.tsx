import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PageItem = number | "ellipsis-start" | "ellipsis-end";

export function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const items: PageItem[] = [1];
  if (current > 3) items.push("ellipsis-start");

  const from = Math.max(2, current - 1);
  const to = Math.min(total - 1, current + 1);
  for (let page = from; page <= to; page++) {
    items.push(page);
  }

  if (current < total - 2) items.push("ellipsis-end");
  items.push(total);
  return items;
}

export default function Pagination({
  currentPage,
  totalPages,
  query,
  basePath = "/equipment",
}: {
  currentPage: number;
  totalPages: number;
  query: string;
  basePath?: string;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => {
    const params = new URLSearchParams(query);
    if (page > 1) params.set("page", String(page));
    const search = params.toString();
    return search ? `${basePath}?${search}` : basePath;
  };

  const iconButton = buttonVariants({ variant: "outline", size: "icon" });

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={hrefFor(currentPage - 1)}
          className={iconButton}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </Link>
      ) : (
        <span
          className={cn(iconButton, "pointer-events-none opacity-50")}
          aria-hidden="true"
        >
          <ChevronLeft className="h-4 w-4" />
        </span>
      )}

      {getPageItems(currentPage, totalPages).map((item) =>
        typeof item === "number" ? (
          <Link
            key={item}
            href={hrefFor(item)}
            aria-current={item === currentPage ? "page" : undefined}
            className={buttonVariants({
              variant: item === currentPage ? "default" : "outline",
              size: "icon",
            })}
          >
            {item}
          </Link>
        ) : (
          <span key={item} className="px-1 text-muted-foreground">
            &hellip;
          </span>
        )
      )}

      {currentPage < totalPages ? (
        <Link
          href={hrefFor(currentPage + 1)}
          className={iconButton}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span
          className={cn(iconButton, "pointer-events-none opacity-50")}
          aria-hidden="true"
        >
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}