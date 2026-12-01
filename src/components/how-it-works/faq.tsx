"use client";

import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "How is the rental price calculated?",
    answer:
      "Both the first and the last day of your rental count. We bill in the equipment's rental period (daily, weekly or monthly), round up to a whole period, and multiply by the quantity. You can see the total before you pay.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Yes. Payments are handled by Stripe on its own secure page, so your card details never reach our servers.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "If you leave the payment page without paying, the booking is cancelled and the equipment is released right away. If you need to change a booking that is already paid, please contact us.",
  },
  {
    question: "Who checks the equipment listings?",
    answer:
      "Every listing starts as pending and is reviewed by an admin. Only approved equipment is shown on the site.",
  },
  {
    question: "What if the equipment I want is unavailable?",
    answer:
      "The available quantity is reserved when a customer books, so unavailable items cannot be booked. Check back later or browse similar equipment.",
  },
  {
    question: "How do I become an equipment owner?",
    answer:
      "Create an account and contact our team. Once your account is set up as an owner, you can add equipment from your dashboard.",
  },
];

export default function Faq() {
  return (
    <div className="mx-auto max-w-3xl">
      <Reveal>
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions."
        />
      </Reveal>
      <Reveal>
        <Accordion type="single" collapsible className="rounded-xl border bg-card px-6">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-left text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  );
}