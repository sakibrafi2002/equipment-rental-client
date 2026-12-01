"use client";

import { motion, type Variants } from "framer-motion";
import {
  CalendarCheck,
  CircleCheck,
  CreditCard,
  FilePlus,
  PackageCheck,
  Search,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";

interface Step {
  title: string;
  text: string;
  icon: LucideIcon;
}

const CUSTOMER_STEPS: Step[] = [
  {
    title: "Create an account",
    text: "Register with your email or sign in with Google. It takes less than a minute.",
    icon: UserPlus,
  },
  {
    title: "Find the equipment",
    text: "Search and filter by category, location, price and availability.",
    icon: Search,
  },
  {
    title: "Book and pay securely",
    text: "Choose your dates and quantity, check the total, and pay on Stripe's secure page.",
    icon: CreditCard,
  },
  {
    title: "Receive and return",
    text: "Get the equipment at your delivery address, use it for your rental period and return it on time.",
    icon: PackageCheck,
  },
];

const OWNER_STEPS: Step[] = [
  {
    title: "Get owner access",
    text: "Create an account and contact our team to be set up as an equipment owner.",
    icon: UserPlus,
  },
  {
    title: "List your equipment",
    text: "Add photos, price, rental type, quantity and terms from your dashboard.",
    icon: FilePlus,
  },
  {
    title: "Get approved",
    text: "Our team reviews every listing. Once approved, it appears on the site.",
    icon: CircleCheck,
  },
  {
    title: "Earn from rentals",
    text: "Follow bookings and earnings in your dashboard as customers rent your equipment.",
    icon: Wallet,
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

function StepGrid({ steps }: { steps: Step[] }) {
  return (
    <motion.div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={step.title}
            variants={item}
            className="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-primary ring-1 ring-border">
                <Icon className="h-6 w-6" />
              </span>
              <span className="font-heading text-3xl font-bold text-muted-foreground/50">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="text-muted-foreground">{step.text}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function Steps() {
  return (
    <div className="space-y-16">
      <div>
        <Reveal>
          <SectionHeading
            title="For Renters"
            subtitle="From search to return in four simple steps."
          />
        </Reveal>
        <StepGrid steps={CUSTOMER_STEPS} />
      </div>

      <div>
        <Reveal>
          <SectionHeading
            title="For Equipment Owners"
            subtitle="Turn idle equipment into income."
          />
        </Reveal>
        <StepGrid steps={OWNER_STEPS} />
      </div>
    </div>
  );
}