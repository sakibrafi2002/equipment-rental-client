import { Suspense } from "react";
import type { Metadata } from "next";
import AuthGuard from "@/components/auth-guard";
import PaymentSuccess from "@/components/payment-success";

export const metadata: Metadata = { title: "Payment Successful" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function SuccessLoader({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const value = params.session_id;
  const sessionId = (Array.isArray(value) ? value[0] : value) ?? "";

  return (
    <AuthGuard role="customer">
      <PaymentSuccess sessionId={sessionId} />
    </AuthGuard>
  );
}

export default function PaymentSuccessPage({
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
      <SuccessLoader searchParams={searchParams} />
    </Suspense>
  );
}