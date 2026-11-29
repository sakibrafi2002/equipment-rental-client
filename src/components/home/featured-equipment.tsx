import EquipmentCard from "@/components/equipment-card";
import Reveal from "@/components/motion/reveal";
import { getFeaturedEquipment } from "@/lib/equipment-api";
import type { EquipmentItem } from "@/types/equipment";

export default async function FeaturedEquipment() {
  let items: EquipmentItem[];

  try {
    items = await getFeaturedEquipment();
  } catch {
    return (
      <p className="text-center text-muted-foreground">
        We could not load the equipment right now. Please try again soon.
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        No equipment has been approved yet. Please check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item._id} delay={index * 0.08} className="h-full">
          <EquipmentCard equipment={item} />
        </Reveal>
      ))}
    </div>
  );
}