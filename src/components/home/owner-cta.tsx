import Link from "next/link";
import Reveal from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function OwnerCta() {
  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Got equipment sitting idle? Put it to work.
        </h2>
        <p className="max-w-2xl text-lg">
          Create an account and get in touch with our team. Once you are set up
          as an owner, you can list your equipment and earn from every rental.
          We review each listing before it goes live.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[#111827] text-white hover:bg-[#1f2937]"
            )}
          >
            Create an Account
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-[#111827] bg-transparent text-[#111827] hover:bg-[#111827] hover:text-white dark:border-[#111827] dark:bg-transparent dark:hover:bg-[#111827]"
            )}
          >
            Contact Us
          </Link>
        </div>
      </Reveal>
    </section>
  );
}