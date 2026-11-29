"use client";

import { motion, type Variants } from "framer-motion";
import {
  CalendarCheck,
  CreditCard,
  PackageCheck,
  Search,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";

const STEPS: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Find the equipment",
    text: "Search or filter by category, location, price and availability.",
    icon: Search,
  },
  {
    title: "Book your dates",
    text: "Pick the rental period and quantity. We check availability for you.",
    icon: CalendarCheck,
  },
  {
    title: "Pay securely",
    text: "Complete your payment with Stripe and get instant confirmation.",
    icon: CreditCard,
  },
  {
    title: "Use and return",
    text: "Receive the equipment, finish your project and return it on time.",
    icon: PackageCheck,
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            title="How It Works"
            subtitle="Renting equipment takes four simple steps."
          />
        </Reveal>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={item}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111827] text-primary ring-1 ring-border">
                  <Icon className="h-7 w-7" />
                </span>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Step {index + 1}
                </p>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}