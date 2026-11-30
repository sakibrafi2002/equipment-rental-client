"use client";

import { useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { UNIT } from "@/lib/equipment";
import { estimateBilling, formatMoney } from "@/lib/pricing";
import type { EquipmentItem } from "@/types/equipment";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormState {
  startDate: string;
  endDate: string;
  quantity: string;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  startDate: "",
  endDate: "",
  quantity: "1",
  contactNumber: "",
  deliveryAddress: "",
  notes: "",
};

export default function BookingModal({
  equipment,
  open,
  onOpenChange,
}: {
  equipment: EquipmentItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const update =
    (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((previous) => ({ ...previous, [field]: event.target.value }));

  const quantity = Number(form.quantity);
  const estimate = estimateBilling(
    equipment.rentalType,
    equipment.rentalPrice,
    quantity,
    form.startDate,
    form.endDate
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!estimate) {
      toast.error("Please choose valid dates and a quantity.");
      return;
    }
    if (quantity > equipment.availableQuantity) {
      toast.error(`Only ${equipment.availableQuantity} available right now.`);
      return;
    }

    setSubmitting(true);
    try {
      const response = await apiFetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          equipmentId: equipment._id,
          startDate: form.startDate,
          endDate: form.endDate,
          quantity,
          contactNumber: form.contactNumber,
          deliveryAddress: form.deliveryAddress,
          notes: form.notes,
        }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.url) {
        toast.error(data?.message ?? "Could not start the payment.");
        setSubmitting(false);
        return;
      }

      toast.success("Booking created. Taking you to secure payment...");
      window.location.href = data.url;
    } catch {
      toast.error("Could not reach the server. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Book {equipment.name}</DialogTitle>
          <DialogDescription>
            Choose your rental dates and delivery details. You will pay securely
            on the next screen.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startDate">Rental start date</Label>
              <Input
                id="startDate"
                type="date"
                min={today}
                required
                value={form.startDate}
                onChange={update("startDate")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Rental end date</Label>
              <Input
                id="endDate"
                type="date"
                min={form.startDate || today}
                required
                value={form.endDate}
                onChange={update("endDate")}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">
              Required quantity ({equipment.availableQuantity} available)
            </Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              max={equipment.availableQuantity}
              required
              value={form.quantity}
              onChange={update("quantity")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactNumber">Contact number</Label>
            <Input
              id="contactNumber"
              type="tel"
              placeholder="+1 234 567 890"
              required
              value={form.contactNumber}
              onChange={update("contactNumber")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deliveryAddress">Delivery address</Label>
            <Textarea
              id="deliveryAddress"
              rows={2}
              required
              value={form.deliveryAddress}
              onChange={update("deliveryAddress")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional notes (optional)</Label>
            <Textarea
              id="notes"
              rows={2}
              maxLength={500}
              value={form.notes}
              onChange={update("notes")}
            />
          </div>

          <div className="rounded-lg border bg-muted/50 p-4 text-sm">
            {estimate ? (
              <div className="space-y-1">
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Duration</span>
                  <span>
                    {estimate.days} {estimate.days === 1 ? "day" : "days"}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Billed as</span>
                  <span className="text-right">
                    {estimate.units} {UNIT[equipment.rentalType]}
                    {estimate.units === 1 ? "" : "s"} &times; {quantity} &times;{" "}
                    {formatMoney(equipment.rentalPrice)}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-t pt-2 text-base font-bold">
                  <span>Estimated total</span>
                  <span>{formatMoney(estimate.total)}</span>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">
                Choose your dates and quantity to see the total.
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Please wait..." : "Confirm and Pay"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}