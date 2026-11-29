"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      >
        <Image
          src="/images/hero-banner.jpg"
          alt="Heavy equipment working on a construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#111827]/90 via-[#111827]/70 to-[#111827]/30" />

      <motion.div
        className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center gap-6 px-4 py-24 text-white"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="w-fit rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground"
        >
          Trusted equipment rental marketplace
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-3xl text-5xl font-bold uppercase leading-tight sm:text-6xl lg:text-7xl"
        >
          Rent the right equipment.{" "}
          <span className="text-primary">Get the job done.</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-xl text-lg text-gray-200">
          Find construction machines, cameras, vehicles, farm tools and event
          gear from verified owners, with flexible rental periods and secure
          online payment.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-3">
          <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
            Browse Equipment
          </Link>
          <Link
            href="/how-it-works"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white bg-transparent text-white hover:bg-white hover:text-[#111827] dark:border-white dark:bg-transparent dark:hover:bg-white"
            )}
          >
            How It Works
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}