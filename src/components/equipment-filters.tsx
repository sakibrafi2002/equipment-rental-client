"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { CATEGORIES, RENTAL_TYPES } from "@/lib/equipment";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Option = { value: string; label: string };

const CATEGORY_OPTIONS: Option[] = [
  { value: "", label: "All categories" },
  ...CATEGORIES.map((category) => ({ value: category, label: category })),
];

const RENTAL_TYPE_OPTIONS: Option[] = [
  { value: "", label: "Any rental type" },
  ...RENTAL_TYPES.map((type) => ({ value: type, label: type })),
];

const AVAILABILITY_OPTIONS: Option[] = [
  { value: "", label: "Any availability" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
];

const SORT_OPTIONS: Option[] = [
  { value: "", label: "Recently added" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function SelectField({
  id,
  label,
  defaultValue,
  options,
}: {
  id: string;
  label: string;
  defaultValue: string;
  options: Option[];
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        name={id}
        defaultValue={defaultValue}
        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-background text-foreground"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function EquipmentFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();

    for (const [key, value] of new FormData(event.currentTarget).entries()) {
      const text = String(value).trim();
      if (text) params.set(key, text);
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const handleChange = (event: React.FormEvent<HTMLFormElement>) => {
    if (event.target instanceof HTMLSelectElement) {
      event.currentTarget.requestSubmit();
    }
  };

  return (
    <form
      key={searchParams.toString()}
      onSubmit={handleSubmit}
      onChange={handleChange}
      className="mb-8 space-y-4 rounded-xl border bg-card p-4 shadow-sm sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              name="search"
              placeholder="Name, location or category"
              defaultValue={searchParams.get("search") ?? ""}
              className="pl-9"
            />
          </div>
        </div>
        <SelectField
          id="category"
          label="Category"
          defaultValue={searchParams.get("category") ?? ""}
          options={CATEGORY_OPTIONS}
        />
        <SelectField
          id="rentalType"
          label="Rental type"
          defaultValue={searchParams.get("rentalType") ?? ""}
          options={RENTAL_TYPE_OPTIONS}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="minPrice">Min price ($)</Label>
          <Input
            id="minPrice"
            name="minPrice"
            type="number"
            min={0}
            placeholder="0"
            defaultValue={searchParams.get("minPrice") ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="maxPrice">Max price ($)</Label>
          <Input
            id="maxPrice"
            name="maxPrice"
            type="number"
            min={0}
            placeholder="Any"
            defaultValue={searchParams.get("maxPrice") ?? ""}
          />
        </div>
        <SelectField
          id="availability"
          label="Availability"
          defaultValue={searchParams.get("availability") ?? ""}
          options={AVAILABILITY_OPTIONS}
        />
        <SelectField
          id="sort"
          label="Sort by"
          defaultValue={searchParams.get("sort") ?? ""}
          options={SORT_OPTIONS}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">Apply Filters</Button>
        <Link href={pathname} className={buttonVariants({ variant: "outline" })}>
          Clear Filters
        </Link>
      </div>
    </form>
  );
}