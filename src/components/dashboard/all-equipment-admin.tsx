"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/equipment";
import { cn } from "@/lib/utils";
import type { EquipmentItem, EquipmentPayload } from "@/types/equipment";
import EquipmentForm from "@/components/dashboard/equipment-form";
import TablePagination from "@/components/dashboard/table-pagination";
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

const PAGE_SIZE = 10;

const FILTERS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

const STATUS_VARIANT: Record<
  EquipmentItem["status"],
  "default" | "secondary" | "destructive"
> = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
};

export default function AllEquipmentAdmin() {
  const [filter, setFilter] = useState("");
  const [items, setItems] = useState<EquipmentItem[] | null>(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<EquipmentItem | null>(null);
  const [toDelete, setToDelete] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const path = filter
          ? `/api/admin/equipment?status=${filter}`
          : "/api/admin/equipment";
        const response = await apiFetch(path);
        if (!response.ok) throw new Error("Request failed");
        const result: EquipmentItem[] = await response.json();
        if (!cancelled) {
          setItems(result);
          setError(false);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filter]);

  const selectFilter = (value: string) => {
    setItems(null);
    setPage(1);
    setFilter(value);
  };

  const setStatus = async (item: EquipmentItem, status: "approved" | "rejected") => {
    const response = await apiFetch(`/api/admin/equipment/${item._id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(result?.message ?? "Could not change the status.");
      return;
    }

    setItems((previous) => {
      if (!previous) return previous;
      if (filter && filter !== status) {
        return previous.filter((entry) => entry._id !== item._id);
      }
      return previous.map((entry) =>
        entry._id === item._id ? { ...entry, status } : entry
      );
    });
    toast.success(`Equipment ${status}.`);
  };

  const handleUpdate = async (payload: EquipmentPayload) => {
    if (!editing) return;

    try {
      const response = await apiFetch(`/api/equipment/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(result?.message ?? "Could not update the equipment.");
        return;
      }

      setItems((previous) =>
        previous
          ? previous.map((entry) =>
              entry._id === editing._id ? { ...entry, ...payload } : entry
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

    const response = await apiFetch(`/api/equipment/${target._id}`, {
      method: "DELETE",
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(result?.message ?? "Could not delete the equipment.");
      return;
    }

    setItems((previous) =>
      previous ? previous.filter((entry) => entry._id !== target._id) : previous
    );
    toast.success("Equipment deleted.");
  };

  const totalPages = items ? Math.max(1, Math.ceil(items.length / PAGE_SIZE)) : 1;
  const currentPage = Math.min(page, totalPages);
  const visible = items
    ? items.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
    : [];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((option) => (
          <Button
            key={option.value}
            size="sm"
            variant={filter === option.value ? "default" : "outline"}
            onClick={() => selectFilter(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {error ? (
        <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
          We could not load the equipment. Please refresh the page.
        </div>
      ) : !items ? (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          No equipment in this list.
        </div>
      ) : (
        <>
          <div className="rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Rental price</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>
                      <div className="flex min-w-48 items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 shrink-0 rounded-md object-cover"
                        />
                        <Link
                          href={`/equipment/${item._id}`}
                          className="font-medium hover:underline"
                        >
                          {item.name}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="min-w-40 text-sm">
                        <p className="font-medium">{item.owner.name}</p>
                        <p className="text-muted-foreground">{item.owner.email}</p>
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
                      <div className="flex min-w-56 flex-wrap justify-end gap-2">
                        <Button
                          size="sm"
                          disabled={item.status === "approved"}
                          onClick={() => setStatus(item, "approved")}
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={item.status === "rejected"}
                          onClick={() => setStatus(item, "rejected")}
                        >
                          <X className="h-4 w-4" />
                          Reject
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditing(item)}>
                          <Pencil className="h-4 w-4" />
                          Update
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setToDelete(item)}>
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

          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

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
              &ldquo;{toDelete?.name}&rdquo; will be removed permanently. Equipment with
              active bookings cannot be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className={cn(buttonVariants({ variant: "destructive" }))}
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}