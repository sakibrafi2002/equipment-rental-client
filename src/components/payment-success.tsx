"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/pricing";
import type { BookingItem } from "@/types/booking";
import Reveal from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type State = "confirming" | "success" | "failed";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 text-sm last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

export default function PaymentSuccess({ sessionId }: { sessionId: string }) {
  const [state, setState] = useState<State>(sessionId ? "confirming" : "failed");
  const [message, setMessage] = useState(
    sessionId ? "" : "No payment session was found."
  );
  const [booking, setBooking] = useState<BookingItem | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    async function confirmPayment() {
      try {
        const response = await apiFetch("/api/payments/confirm", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        });
        const data = await response.json().catch(() => null);
        if (cancelled) return;

        if (!response.ok) {
          setMessage(data?.message ?? "We could not confirm your payment.");
          setState("failed");
          return;
        }

        setBooking(data);
        setState("success");
        toast.success("Payment successful!");
      } catch {
        if (cancelled) return;
        setMessage("Could not reach the server. Please try again.");
        setState("failed");
      }
    }

    confirmPayment();
    return () => {
      cancelled = true;
    };
  }, [sessionId, attempt]);

  const retry = () => {
    setState("confirming");
    setAttempt((previous) => previous + 1);
  };

  if (state === "confirming") {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <LoaderCircle className="h-10 w-10 animate-spin text-muted-foreground" />
        <h1 className="text-2xl font-bold">Confirming your payment...</h1>
        <p className="text-muted-foreground">Please do not close this page.</p>
      </section>
    );
  }

  if (state === "failed" || !booking) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <CircleAlert className="h-12 w-12 text-destructive" />
        <h1 className="text-3xl font-bold">We could not confirm your payment</h1>
        <p className="max-w-md text-muted-foreground">{message}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {sessionId && <Button onClick={retry}>Try again</Button>}
          <Link href="/equipment" className={buttonVariants({ variant: "outline" })}>
            Back to equipment
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-12 sm:py-16">
      <Reveal className="mx-auto max-w-xl">
        <Card>
          <CardHeader className="items-center text-center">
            <CircleCheck className="h-14 w-14 text-green-600 dark:text-green-500" />
            <CardTitle className="text-3xl">Payment successful</CardTitle>
            <p className="text-muted-foreground">
              Your booking is confirmed. The owner has been notified.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <dl className="rounded-xl border px-4">
              <Row label="Equipment">{booking.equipmentName}</Row>
              <Row label="Rental period">
                {formatDate(booking.startDate)} &ndash; {formatDate(booking.endDate)}
              </Row>
              <Row label="Quantity">{booking.quantity}</Row>
              <Row label="Total paid">{formatMoney(booking.totalAmount)}</Row>
              <Row label="Payment status">
                <Badge>Paid</Badge>
              </Row>
              <Row label="Booking status">
                <Badge variant="secondary" className="capitalize">
                  {booking.status}
                </Badge>
              </Row>
              <Row label="Reference">{booking._id.slice(-8).toUpperCase()}</Row>
            </dl>

            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/dashboard/customer" className={buttonVariants()}>
                Go to my dashboard
              </Link>
              <Link href="/equipment" className={buttonVariants({ variant: "outline" })}>
                Browse more equipment
              </Link>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}