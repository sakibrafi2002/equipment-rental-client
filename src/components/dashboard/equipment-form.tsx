"use client";

import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { CATEGORIES, CONDITIONS, RENTAL_TYPES } from "@/lib/equipment";
import type {
  EquipmentItem,
  EquipmentPayload,
  RentalType,
} from "@/types/equipment";
import FormSelect from "@/components/form-select";
import ImageField from "@/components/image-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormState {
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: string;
  rentalType: string;
  availableQuantity: string;
  condition: string;
  brand: string;
  model: string;
  image: string;
  rentalTerms: string;
}

function toFormState(item?: EquipmentItem): FormState {
  return {
    name: item?.name ?? "",
    description: item?.description ?? "",
    category: item?.category ?? CATEGORIES[0],
    location: item?.location ?? "",
    rentalPrice: item ? String(item.rentalPrice) : "",
    rentalType: item?.rentalType ?? "Daily",
    availableQuantity: item ? String(item.availableQuantity) : "1",
    condition: item?.condition ?? "Excellent",
    brand: item?.brand ?? "",
    model: item?.model ?? "",
    image: item?.image ?? "",
    rentalTerms: item?.rentalTerms ?? "",
  };
}

export default function EquipmentForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: EquipmentItem;
  submitLabel: string;
  onSubmit: (payload: EquipmentPayload) => Promise<void>;
  onCancel?: () => void;
}) {
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState<FormState>(() => toFormState(initial));
  const [saving, setSaving] = useState(false);

  const setField = (field: keyof FormState) => (value: string) =>
    setForm((previous) => ({ ...previous, [field]: value }));

  const onInput =
    (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setField(field)(event.target.value);

  const conditionOptions = Array.from(
    new Set([...(initial ? [initial.condition] : []), ...CONDITIONS])
  );

  const ownerName = initial?.owner.name ?? session?.user.name ?? "";
  const ownerEmail = initial?.owner.email ?? session?.user.email ?? "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.image) {
      toast.error("Please add an equipment image (a link or an upload).");
      return;
    }

    setSaving(true);
    await onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      location: form.location.trim(),
      rentalPrice: Number(form.rentalPrice),
      rentalType: form.rentalType as RentalType,
      availableQuantity: Number(form.availableQuantity),
      condition: form.condition,
      brand: form.brand.trim(),
      model: form.model.trim(),
      image: form.image,
      rentalTerms: form.rentalTerms.trim(),
    });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Equipment name</Label>
        <Input id="name" required value={form.name} onChange={onInput("name")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormSelect
          id="category"
          label="Category"
          value={form.category}
          onChange={setField("category")}
          options={CATEGORIES}
        />
        <FormSelect
          id="rentalType"
          label="Rental type"
          value={form.rentalType}
          onChange={setField("rentalType")}
          options={RENTAL_TYPES}
        />
        <div className="space-y-2">
          <Label htmlFor="rentalPrice">Rental price ($ per rental type)</Label>
          <Input
            id="rentalPrice"
            type="number"
            min="0.01"
            step="0.01"
            required
            value={form.rentalPrice}
            onChange={onInput("rentalPrice")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="availableQuantity">Available quantity</Label>
          <Input
            id="availableQuantity"
            type="number"
            min="1"
            step="1"
            required
            value={form.availableQuantity}
            onChange={onInput("availableQuantity")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            required
            value={form.location}
            onChange={onInput("location")}
          />
        </div>
        <FormSelect
          id="condition"
          label="Equipment condition"
          value={form.condition}
          onChange={setField("condition")}
          options={conditionOptions}
        />
        <div className="space-y-2">
          <Label htmlFor="brand">Brand</Label>
          <Input id="brand" required value={form.brand} onChange={onInput("brand")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="model">Model</Label>
          <Input id="model" required value={form.model} onChange={onInput("model")} />
        </div>
      </div>

      <ImageField
        id="image"
        label="Equipment image"
        value={form.image}
        onChange={setField("image")}
      />

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={4}
          required
          value={form.description}
          onChange={onInput("description")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="rentalTerms">Rental terms and conditions</Label>
        <Textarea
          id="rentalTerms"
          rows={4}
          required
          value={form.rentalTerms}
          onChange={onInput("rentalTerms")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Input
            id="status"
            disabled
            className="capitalize"
            value={initial ? initial.status : "Pending (until an admin approves it)"}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="owner">Owner</Label>
          <Input id="owner" disabled value={`${ownerName} (${ownerEmail})`} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}