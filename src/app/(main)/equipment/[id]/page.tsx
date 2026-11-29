import { Suspense } from "react";
import type { Metadata } from "next";
import AuthGuard from "@/components/auth-guard";
import EquipmentDetails from "@/components/equipment-details";
import EquipmentDetailsSkeleton from "@/components/equipment-details-skeleton";

export const metadata: Metadata = { title: "Equipment Details" };

async function DetailsLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <AuthGuard>
      <EquipmentDetails id={id} />
    </AuthGuard>
  );
}

export default function EquipmentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<EquipmentDetailsSkeleton />}>
      <DetailsLoader params={params} />
    </Suspense>
  );
}