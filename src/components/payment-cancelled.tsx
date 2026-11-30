"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleX, LoaderCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";

type State = "working" | "done" | "failed";

export default function PaymentCancelled({ bookingId }: { bookingId: string }) {
  const [state, setState] = useState<State>(bookingId ? "working" : "done");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!bookingId) return;
    let cancelled = false;

    async function cancelBooking() {
      try {
        const response = await apiFetch(`/api/bookings/${bookingId}/cancel`, {
          method: "POST",
        });
        const data = await response.json().catch(() => null);
        if (cancelled) return;

        if (!response.ok) {
          setMessage(data?.message ?? "We could not cancel this booking.");
          setState("failed");
          return;
        }
        setState("done");
      } catch {
        if (cancelled) return;
        setMessage("Could not reach the server. Please try again.");
        setState("failed");
      }
    }

    cancelBooking();
    return () => {
      cancelled = true;
    };
  }, [bookingId]);

  if (state === "working") {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <LoaderCircle className="h-10 w-10 animate-spin text-muted-foreground" />
        <h1 className="text-2xl font-bold">Cancelling your booking...</h1>
      </section>
    );
  }

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      {state === "done" ? (
        <CircleX className="h-14 w-14 text-muted-foreground" />
      ) : (
        <CircleAlert className="h-14 w-14 text-destructive" />
      )}
      <h1 className="text-3xl font-bold">
        {state === "done" ? "Payment cancelled" : "Something went wrong"}
      </h1>
      <p className="max-w-md text-muted-foreground">
        {state === "done"
          ? "You were not charged, and the equipment you selected has been released."
          : message}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/equipment" className={buttonVariants()}>
          Browse equipment
        </Link>
        <Link
          href="/dashboard/customer"
          className={buttonVariants({ variant: "outline" })}
        >
          Go to my dashboard
        </Link>
      </div>
    </section>
  );
}