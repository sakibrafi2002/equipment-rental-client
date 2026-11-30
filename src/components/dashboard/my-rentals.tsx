"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/pricing";
import type { BookingItem } from "@/types/booking";
import TablePagination from "@/components/dashboard/table-pagination";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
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

export default function MyRentals() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<BookingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const response = await apiFetch(
          `/api/bookings/mine?page=${page}&limit=${PAGE_SIZE}`
        );
        if (!response.ok) throw new Error("Request failed");
        const result: BookingsResponse = await response.json();
        if (!cancelled) {
          setData(result);
          setError(false);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page]);

  if (loading && !data) {
    return (
      <div className="space-y-3 rounded-xl border bg-card p-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-10 w-full" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load your rentals. Please refresh the page.
      </div>
    );
  }

  if (!data || data.total === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <h2 className="text-2xl font-bold">No rentals yet</h2>
        <p className="text-muted-foreground">
          When you book equipment, your rentals will appear here.
        </p>
        <Link href="/equipment" className={buttonVariants()}>
          Browse equipment
        </Link>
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
              <TableHead>Equipment</TableHead>
              <TableHead>Start date</TableHead>
              <TableHead>End date</TableHead>
              <TableHead>Booking date</TableHead>
              <TableHead>Total amount</TableHead>
              <TableHead>Payment status</TableHead>
              <TableHead>Booking status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.map((booking) => (
              <TableRow key={booking._id}>
                <TableCell className="font-medium">
                  <Link
                    href={`/equipment/${booking.equipmentId}`}
                    className="hover:underline"
                  >
                    {booking.equipmentName}
                  </Link>
                </TableCell>
                <TableCell>{formatDate(booking.startDate)}</TableCell>
                <TableCell>{formatDate(booking.endDate)}</TableCell>
                <TableCell>{formatDate(booking.createdAt.slice(0, 10))}</TableCell>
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
              </TableRow>
            ))}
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