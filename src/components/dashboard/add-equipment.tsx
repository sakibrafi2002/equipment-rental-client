"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { EquipmentPayload } from "@/types/equipment";
import EquipmentForm from "@/components/dashboard/equipment-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddEquipment() {
  const router = useRouter();

  const handleSubmit = async (payload: EquipmentPayload) => {
    try {
      const response = await apiFetch("/api/equipment", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(data?.message ?? "Could not add the equipment.");
        return;
      }

      toast.success("Equipment submitted. It will appear once an admin approves it.");
      router.push("/dashboard/owner/equipment");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    }
  };

  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle className="text-2xl">Add new equipment</CardTitle>
        <p className="text-muted-foreground">
          New listings start as pending and go live after an admin approves them.
        </p>
      </CardHeader>
      <CardContent>
        <EquipmentForm submitLabel="Submit for Approval" onSubmit={handleSubmit} />
      </CardContent>
    </Card>
  );
}