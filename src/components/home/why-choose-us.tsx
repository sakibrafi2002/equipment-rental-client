"use client";

import { motion, type Variants } from "framer-motion";
import {
  CalendarClock,
  Lock,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";

const BENEFITS: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Affordable Rental Prices",
    text: "Rent only for as long as you need it and skip the cost of buying expensive equipment.",
    icon: Wallet,
  },
  {
    title: "Verified Equipment Owners",
    text: "Every listing is reviewed and approved by our team before it appears on the site.",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Rental Periods",
    text: "Choose daily, weekly or monthly rentals to match the length of your project.",
    icon: CalendarClock,
  },
  {
    title: "Secure Payments",
    text: "Pay online through Stripe. Your card details never touch our servers.",
    icon: Lock,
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

export default function WhyChooseUs() {
  return (
    <section className="bg-[#111827] py-16 text-gray-100 sm:py-20 dark:bg-[#0b1220]">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            inverted
            title="Why Choose Us"
            subtitle="Everything you need to rent with confidence."
          />
        </Reveal>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                variants={item}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-300">{benefit.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}