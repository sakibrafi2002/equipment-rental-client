"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  HardHat,
  Laptop,
  PartyPopper,
  Tractor,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";

const CATEGORIES: { name: string; description: string; icon: LucideIcon }[] = [
  {
    name: "Construction Equipment",
    description: "Excavators, mixers and power tools",
    icon: HardHat,
  },
  {
    name: "Photography Equipment",
    description: "Cameras, lenses and studio lighting",
    icon: Camera,
  },
  {
    name: "Vehicles & Transportation",
    description: "Vans, trucks and trailers",
    icon: Truck,
  },
  {
    name: "Agriculture Equipment",
    description: "Tractors, planters and farm tools",
    icon: Tractor,
  },
  {
    name: "Electronics",
    description: "Laptops, projectors and displays",
    icon: Laptop,
  },
  {
    name: "Event Equipment",
    description: "Sound systems, tents and staging",
    icon: PartyPopper,
  },
];

export default function Categories() {
  return (
    <section className="bg-muted/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            title="Popular Categories"
            subtitle="Browse by the kind of equipment you need."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.name} delay={index * 0.08} className="h-full">
                <motion.div
                  className="h-full"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Link
                    href={`/equipment?category=${encodeURIComponent(category.name)}`}
                    className="flex h-full flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-lg"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="text-xl font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </Link>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}