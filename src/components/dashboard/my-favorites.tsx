"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/equipment";
import type { EquipmentItem } from "@/types/equipment";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface FavoriteRow {
  equipmentId: string;
  createdAt: string;
  equipment: EquipmentItem;
}

export default function MyFavorites() {
  const [items, setItems] = useState<FavoriteRow[] | null>(null);
  const [error, setError] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch("/api/favorites");
        if (!response.ok) throw new Error("Request failed");
        const result: FavoriteRow[] = await response.json();
        if (!cancelled) setItems(result);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const removeFavorite = async (equipmentId: string) => {
    setRemoving(equipmentId);
    const response = await apiFetch(`/api/favorites/${equipmentId}`, {
      method: "DELETE",
    });
    setRemoving(null);

    if (!response.ok) {
      toast.error("Could not remove this favorite. Please try again.");
      return;
    }

    setItems((previous) =>
      previous ? previous.filter((item) => item.equipmentId !== equipmentId) : previous
    );
    toast.success("Removed from favorites.");
  };

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load your favorites. Please refresh the page.
      </div>
    );
  }

  if (!items) {
    return (
      <div className="space-y-3 rounded-xl border bg-card p-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <h2 className="text-2xl font-bold">No favorites yet</h2>
        <p className="text-muted-foreground">
          Tap the heart on any equipment page to save it here.
        </p>
        <Link href="/equipment" className={buttonVariants()}>
          Browse equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Equipment</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Rental price</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Availability</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map(({ equipmentId, equipment }) => (
            <TableRow key={equipmentId}>
              <TableCell>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={equipment.image}
                    alt={equipment.name}
                    className="h-12 w-12 shrink-0 rounded-md object-cover"
                  />
                  <span className="font-medium">{equipment.name}</span>
                </div>
              </TableCell>
              <TableCell>{equipment.category}</TableCell>
              <TableCell>{formatPrice(equipment.rentalPrice, equipment.rentalType)}</TableCell>
              <TableCell>{equipment.location}</TableCell>
              <TableCell>
                <Badge variant={equipment.availableQuantity > 0 ? "default" : "secondary"}>
                  {equipment.availableQuantity > 0 ? "Available" : "Unavailable"}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/equipment/${equipmentId}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    View Details
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={removing === equipmentId}
                    onClick={() => removeFavorite(equipmentId)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove Favorite
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}