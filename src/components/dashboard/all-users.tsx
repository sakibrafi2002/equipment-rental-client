"use client";

import { useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/pricing";
import TablePagination from "@/components/dashboard/table-pagination";
import UserAvatar from "@/components/user-avatar";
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
import { Input } from "@/components/ui/input";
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
const ROLE_OPTIONS = ["customer", "owner", "admin"] as const;

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
  createdAt?: string;
}

interface UsersResponse {
  items: UserRow[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function AllUsers() {
  const { data: session } = authClient.useSession();
  const myEmail = session?.user.email;

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [data, setData] = useState<UsersResponse | null>(null);
  const [error, setError] = useState(false);
  const [toDelete, setToDelete] = useState<UserRow | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const query = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_SIZE),
        });
        if (search) query.set("search", search);

        const response = await apiFetch(`/api/admin/users?${query.toString()}`);
        if (!response.ok) throw new Error("Request failed");
        const result: UsersResponse = await response.json();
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
  }, [page, search, reloadKey]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const changeRole = async (user: UserRow, role: string) => {
    const response = await apiFetch(`/api/admin/users/${user._id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(result?.message ?? "Could not change the role.");
      return;
    }

    setData((previous) =>
      previous
        ? {
            ...previous,
            items: previous.items.map((item) =>
              item._id === user._id ? { ...item, role } : item
            ),
          }
        : previous
    );
    toast.success(`${user.name || user.email} is now ${role}.`);
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    const target = toDelete;
    setToDelete(null);

    const response = await apiFetch(`/api/admin/users/${target._id}`, {
      method: "DELETE",
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(result?.message ?? "Could not delete the user.");
      return;
    }

    toast.success("User deleted.");
    setReloadKey((key) => key + 1);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="flex max-w-md gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or email"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      {error ? (
        <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
          We could not load the users. Please refresh the page.
        </div>
      ) : !data ? (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-full" />
          ))}
        </div>
      ) : data.items.length === 0 ? (
        <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          No users match your search.
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {data.total} {data.total === 1 ? "user" : "users"}
          </p>

          <div className="rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((user) => {
                  const isMe = user.email === myEmail;
                  return (
                    <TableRow key={user._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <UserAvatar name={user.name} image={user.image} />
                          <span className="font-medium">
                            {user.name || "Unnamed"}
                            {isMe && (
                              <span className="ml-2 text-xs text-muted-foreground">
                                (you)
                              </span>
                            )}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {user.createdAt ? formatDate(user.createdAt.slice(0, 10)) : "N/A"}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <select
                            aria-label={`Change role for ${user.name || user.email}`}
                            value={user.role}
                            disabled={isMe}
                            onChange={(event) => changeRole(user, event.target.value)}
                            className="h-8 rounded-md border border-input bg-transparent px-2 text-sm capitalize outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 dark:bg-input/30"
                          >
                            {ROLE_OPTIONS.map((role) => (
                              <option
                                key={role}
                                value={role}
                                className="bg-background capitalize text-foreground"
                              >
                                {role}
                              </option>
                            ))}
                          </select>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={isMe}
                            onClick={() => setToDelete(user)}
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </Button>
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
        </>
      )}

      <AlertDialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this user?</AlertDialogTitle>
            <AlertDialogDescription>
              {toDelete?.name || toDelete?.email} will lose access to the platform. Users
              who still own equipment or have active bookings cannot be deleted.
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
    </div>
  );
}