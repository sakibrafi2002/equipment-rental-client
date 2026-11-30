import { Suspense } from "react";
import type { Metadata } from "next";
import AuthGuard from "@/components/auth-guard";
import PaymentCancelled from "@/components/payment-cancelled";

export const metadata: Metadata = { title: "Payment Cancelled" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function CancelledLoader({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const value = params.booking_id;
  const bookingId = (Array.isArray(value) ? value[0] : value) ?? "";

  return (
    <AuthGuard role="customer">
      <PaymentCancelled bookingId={bookingId} />
    </AuthGuard>
  );
}

export default function PaymentCancelledPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }
    >
      <CancelledLoader searchParams={searchParams} />
    </Suspense>
  );
}