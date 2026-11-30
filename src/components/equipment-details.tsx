"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, MapPin } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatPrice } from "@/lib/equipment";
import { cn, getInitials } from "@/lib/utils";
import type { EquipmentItem } from "@/types/equipment";
import EquipmentDetailsSkeleton from "@/components/equipment-details-skeleton";
import Reveal from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import BookingModal from "@/components/booking-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type LoadState = "loading" | "ready" | "notfound" | "error";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b py-3 text-sm last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

export default function EquipmentDetails({ id }: { id: string }) {
  const { data: session, isPending } = authClient.useSession();
  const role = session?.user.role;
  const isCustomer = role === "customer";

  const [state, setState] = useState<LoadState>("loading");
  const [equipment, setEquipment] = useState<EquipmentItem | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [saving, setSaving] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    if (isPending) return;
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch(`/api/equipment/${id}`);
        if (cancelled) return;

        if (response.status === 400 || response.status === 404) {
          setState("notfound");
          return;
        }
        if (!response.ok) {
          setState("error");
          return;
        }

        setEquipment(await response.json());
        setState("ready");

        if (role === "customer") {
          const favoritesResponse = await apiFetch("/api/favorites/ids");
          if (!cancelled && favoritesResponse.ok) {
            const ids: string[] = await favoritesResponse.json();
            setIsFavorite(ids.includes(id));
          }
        }
      } catch {
        if (!cancelled) setState("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id, isPending, role]);

  const toggleFavorite = async () => {
    if (!equipment) return;

    setSaving(true);
    const response = await apiFetch(`/api/favorites/${equipment._id}`, {
      method: isFavorite ? "DELETE" : "POST",
    });
    setSaving(false);

    if (!response.ok) {
      toast.error("Could not update your favorites. Please try again.");
      return;
    }

    toast.success(
      isFavorite ? "Removed from favorites." : "Added to favorites.",
    );
    setIsFavorite(!isFavorite);
  };

  if (state === "loading") {
    return <EquipmentDetailsSkeleton />;
  }

  if (state === "notfound" || state === "error" || !equipment) {
    return (
      <section className="flex flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">
          {state === "notfound"
            ? "Equipment not found"
            : "Something went wrong"}
        </h1>
        <p className="max-w-md text-muted-foreground">
          {state === "notfound"
            ? "This equipment does not exist or is no longer available."
            : "We could not load this equipment. Please try again."}
        </p>
        <Link href="/equipment" className={buttonVariants()}>
          Back to all equipment
        </Link>
      </section>
    );
  }

  const available = equipment.availableQuantity > 0;

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl space-y-10 px-4">
        <Link
          href="/equipment"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all equipment
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-4/3 overflow-hidden rounded-xl border bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={equipment.image}
              alt={equipment.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{equipment.category}</Badge>
              <Badge variant={available ? "default" : "secondary"}>
                {available ? "Available" : "Unavailable"}
              </Badge>
              {equipment.status !== "approved" && (
                <Badge variant="outline" className="capitalize">
                  Status: {equipment.status}
                </Badge>
              )}
            </div>

            <h1 className="text-4xl font-bold">{equipment.name}</h1>

            <p className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {equipment.location}
            </p>

            <p className="text-3xl font-bold">
              {formatPrice(equipment.rentalPrice, equipment.rentalType)}
            </p>

            <dl className="rounded-xl border bg-card px-4">
              <InfoRow label="Rental type" value={equipment.rentalType} />
              <InfoRow
                label="Available quantity"
                value={String(equipment.availableQuantity)}
              />
              <InfoRow label="Condition" value={equipment.condition} />
              <InfoRow label="Brand" value={equipment.brand} />
              <InfoRow label="Model" value={equipment.model} />
            </dl>

            {isCustomer ? (
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  disabled={!available}
                  onClick={() => setBookingOpen(true)}
                >
                  Book Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  disabled={saving}
                  aria-pressed={isFavorite}
                  onClick={toggleFavorite}
                >
                  <Heart
                    className={cn("h-5 w-5", isFavorite && "fill-current")}
                  />
                  {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                </Button>
              </div>
            ) : (
              <p className="rounded-lg border bg-muted/50 p-3 text-sm text-muted-foreground">
                Only customer accounts can book or save equipment.
              </p>
            )}
          </div>
        </div>

        <Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-2xl">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-muted-foreground">
                  {equipment.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Owner</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                {equipment.owner.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={equipment.owner.image}
                    alt={equipment.owner.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                    {getInitials(equipment.owner.name || "O")}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-semibold">{equipment.owner.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {equipment.owner.email}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </Reveal>

        <Reveal>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Rental Terms and Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-muted-foreground">
                {equipment.rentalTerms}
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {isCustomer && (
        <BookingModal
          equipment={equipment}
          open={bookingOpen}
          onOpenChange={setBookingOpen}
        />
      )}
    </section>
  );
}
