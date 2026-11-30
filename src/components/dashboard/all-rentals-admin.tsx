"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { countDays, formatDate, formatMoney } from "@/lib/pricing";
import type { BookingItem } from "@/types/booking";
import TablePagination from "@/components/dashboard/table-pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

interface BookingsResponse {
  items: BookingItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const STATUS_VARIANT: Record<
  BookingItem["status"],
  "default" | "secondary" | "outline" | "destructive"
> = {
  pending: "secondary",
  confirmed: "default",
  completed: "outline",
  cancelled: "destructive",
};

export default function AllRentalsAdmin() {
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [data, setData] = useState<BookingsResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch(
          `/api/admin/bookings?page=${page}&limit=${PAGE_SIZE}`
        );
        if (!response.ok) throw new Error("Request failed");
        const result: BookingsResponse = await response.json();
        if (!cancelled) {
          setData(result);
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
  }, [page, reloadKey]);

  const changeStatus = async (
    booking: BookingItem,
    status: "completed" | "cancelled"
  ) => {
    const response = await apiFetch(`/api/admin/bookings/${booking._id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(result?.message ?? "Could not change the booking.");
      return;
    }

    toast.success(`Booking ${status}.`);
    setReloadKey((key) => key + 1);
  };

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load the rentals. Please refresh the page.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-3 rounded-xl border bg-card p-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (data.total === 0) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
        There are no rentals yet.
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">
        {data.total} {data.total === 1 ? "rental" : "rentals"} in total
      </p>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Rental duration</TableHead>
              <TableHead>Booking amount</TableHead>
              <TableHead>Payment status</TableHead>
              <TableHead>Booking status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.map((booking) => {
              const days = countDays(booking.startDate, booking.endDate);
              const canComplete =
                booking.status === "confirmed" && booking.paymentStatus === "paid";
              const canCancel =
                booking.status === "pending" && booking.paymentStatus === "unpaid";

              return (
                <TableRow key={booking._id}>
                  <TableCell>
                    <div className="min-w-44 text-sm">
                      <p className="font-medium">{booking.customer.name || "Customer"}</p>
                      <p className="text-muted-foreground">{booking.customer.email}</p>
                      <p className="text-muted-foreground">{booking.contactNumber}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="min-w-44 text-sm">
                      <p className="font-medium">{booking.owner.name || "Owner"}</p>
                      <p className="text-muted-foreground">{booking.owner.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="min-w-40 font-medium">
                    {booking.equipmentName}
                  </TableCell>
                  <TableCell>
                    <div className="min-w-40 text-sm">
                      <p>
                        {formatDate(booking.startDate)} &ndash;{" "}
                        {formatDate(booking.endDate)}
                      </p>
                      <p className="text-muted-foreground">
                        {days} {days === 1 ? "day" : "days"}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{formatMoney(booking.totalAmount)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={booking.paymentStatus === "paid" ? "default" : "secondary"}
                      className="capitalize"
                    >
                      {booking.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[booking.status]} className="capitalize">
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex min-w-36 justify-end gap-2">
                      {canComplete && (
                        <Button size="sm" onClick={() => changeStatus(booking, "completed")}>
                          Mark Completed
                        </Button>
                      )}
                      {canCancel && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => changeStatus(booking, "cancelled")}
                        >
                          Cancel
                        </Button>
                      )}
                      {!canComplete && !canCancel && (
                        <span className="text-sm text-muted-foreground">No actions</span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <TablePagination
        currentPage={data.page}
        totalPages={data.totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}