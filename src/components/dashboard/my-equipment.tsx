"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/equipment";
import type { EquipmentItem, EquipmentPayload } from "@/types/equipment";
import EquipmentForm from "@/components/dashboard/equipment-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_VARIANT: Record<
  EquipmentItem["status"],
  "default" | "secondary" | "destructive"
> = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
};

export default function MyEquipment() {
  const [items, setItems] = useState<EquipmentItem[] | null>(null);
  const [error, setError] = useState(false);
  const [editing, setEditing] = useState<EquipmentItem | null>(null);
  const [toDelete, setToDelete] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch("/api/equipment/mine");
        if (!response.ok) throw new Error("Request failed");
        const result: EquipmentItem[] = await response.json();
        if (!cancelled) setItems(result);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleUpdate = async (payload: EquipmentPayload) => {
    if (!editing) return;

    try {
      const response = await apiFetch(`/api/equipment/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(data?.message ?? "Could not update the equipment.");
        return;
      }

      setItems((previous) =>
        previous
          ? previous.map((item) =>
              item._id === editing._id ? { ...item, ...payload } : item
            )
          : previous
      );
      toast.success("Equipment updated.");
      setEditing(null);
    } catch {
      toast.error("Could not reach the server. Please try again.");
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    const target = toDelete;
    setToDelete(null);

    try {
      const response = await apiFetch(`/api/equipment/${target._id}`, {
        method: "DELETE",
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(data?.message ?? "Could not delete the equipment.");
        return;
      }

      setItems((previous) =>
        previous ? previous.filter((item) => item._id !== target._id) : previous
      );
      toast.success("Equipment deleted.");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    }
  };

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load your equipment. Please refresh the page.
      </div>
    );
  }

  if (!items) {
    return (
      <div className="space-y-3 rounded-xl border bg-card p-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <h2 className="text-2xl font-bold">No equipment yet</h2>
        <p className="text-muted-foreground">
          Add your first equipment and it will appear here.
        </p>
        <Link href="/dashboard/owner/add-equipment" className={buttonVariants()}>
          Add equipment
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Equipment</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Rental price</TableHead>
              <TableHead>Available quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-md object-cover"
                    />
                    <span className="font-medium">{item.name}</span>
                  </div>
                </TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{formatPrice(item.rentalPrice, item.rentalType)}</TableCell>
                <TableCell>{item.availableQuantity}</TableCell>
                <TableCell>
                  <Badge variant={STATUS_VARIANT[item.status]} className="capitalize">
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/equipment/${item._id}`}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      View Details
                    </Link>
                    <Button variant="outline" size="sm" onClick={() => setEditing(item)}>
                      <Pencil className="h-4 w-4" />
                      Update
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setToDelete(item)}>
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Update equipment</DialogTitle>
            <DialogDescription>
              Change the details below and save your updates.
            </DialogDescription>
          </DialogHeader>
          {editing && (
            <EquipmentForm
              key={editing._id}
              initial={editing}
              submitLabel="Save Changes"
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this equipment?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{toDelete?.name}&rdquo; will be removed permanently. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className={buttonVariants({ variant: "destructive" })}
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}