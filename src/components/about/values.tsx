"use client";

import { motion, type Variants } from "framer-motion";
import {
  CalendarClock,
  Eye,
  Handshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";

const VALUES: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Trust",
    text: "Every listing is reviewed by our team before it goes live, so renters can book with confidence.",
    icon: Handshake,
  },
  {
    title: "Transparency",
    text: "Prices, rental periods, conditions and terms are shown up front. There are no surprises at checkout.",
    icon: Eye,
  },
  {
    title: "Flexibility",
    text: "Rent by the day, week or month, in the quantity you need, for exactly as long as the job takes.",
    icon: CalendarClock,
  },
  {
    title: "Simplicity",
    text: "Search, book and pay in a few clicks, and manage everything from one simple dashboard.",
    icon: Sparkles,
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Values() {
  return (
    <section className="bg-muted/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            title="What We Stand For"
            subtitle="The ideas behind every part of the platform."
          />
        </Reveal>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                variants={item}
                className="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="text-muted-foreground">{value.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}