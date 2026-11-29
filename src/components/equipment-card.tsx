"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { formatPrice } from "@/lib/equipment";
import { cn } from "@/lib/utils";
import type { EquipmentItem } from "@/types/equipment";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function EquipmentCard({
  equipment,
}: {
  equipment: EquipmentItem;
}) {
  const { data: session } = authClient.useSession();

  const detailsPath = `/equipment/${equipment._id}`;
  const href = session
    ? detailsPath
    : `/login?redirect=${encodeURIComponent(detailsPath)}`;
  const available = equipment.availableQuantity > 0;

  return (
    <Card className="h-full gap-4 overflow-hidden pt-0 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={equipment.image}
          alt={equipment.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <Badge
          className="absolute left-3 top-3"
          variant={available ? "default" : "secondary"}
        >
          {available ? "Available" : "Unavailable"}
        </Badge>
      </div>

      <CardContent className="flex flex-1 flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {equipment.category}
        </p>
        <h3 className="line-clamp-1 text-xl font-semibold">{equipment.name}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">{equipment.location}</span>
        </p>
        <p className="mt-auto pt-2 text-lg font-bold">
          {formatPrice(equipment.rentalPrice, equipment.rentalType)}
        </p>
      </CardContent>

      <CardFooter>
        <Link href={href} className={cn(buttonVariants(), "w-full")}>
          View Details
        </Link>
      </CardFooter>
    </Card>
  );
}