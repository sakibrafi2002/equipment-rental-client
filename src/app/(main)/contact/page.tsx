import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/contact-form";
import Reveal from "@/components/motion/reveal";
import SectionHeading from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_ADDRESS, SITE_EMAIL, SITE_PHONE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

const DETAILS = [
  { label: "Email", value: SITE_EMAIL, icon: Mail },
  { label: "Phone", value: SITE_PHONE, icon: Phone },
  { label: "Address", value: SITE_ADDRESS, icon: MapPin },
  { label: "Support hours", value: "Monday to Friday, 9:00 to 17:00", icon: Clock },
];

export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <SectionHeading
            as="h1"
            title="Contact Us"
            subtitle="Questions about a booking, or want to become an equipment owner? Send us a message."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            {DETAILS.map((detail) => {
              const Icon = detail.icon;
              return (
                <Card key={detail.label}>
                  <CardContent className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground">{detail.label}</p>
                      <p className="break-words font-semibold">{detail.value}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}