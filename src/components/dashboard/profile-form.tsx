"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import ImageField from "@/components/image-field";
import UserAvatar from "@/components/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

interface Profile {
  name: string;
  email: string;
  image: string | null;
  phone: string;
  address: string;
  role: string;
}

export default function ProfileForm() {
  const { refetch } = authClient.useSession();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await apiFetch("/api/profile");
        if (!response.ok) throw new Error("Request failed");
        const result: Profile = await response.json();
        if (cancelled) return;

        setProfile(result);
        setName(result.name);
        setImage(result.image ?? "");
        setPhone(result.phone);
        setAddress(result.address);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    try {
      const response = await apiFetch("/api/profile", {
        method: "PUT",
        body: JSON.stringify({ name, image, phone, address }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(data?.message ?? "Could not update your profile.");
        return;
      }

      toast.success("Profile updated successfully.");
      refetch();
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (error) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        We could not load your profile. Please refresh the page.
      </div>
    );
  }

  if (!profile) {
    return <Skeleton className="h-96 w-full max-w-2xl rounded-xl" />;
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader className="flex-row items-center gap-4">
        <UserAvatar name={name} image={image || null} className="h-16 w-16 text-xl" />
        <div className="space-y-1">
          <CardTitle className="text-2xl">{name || "Your profile"}</CardTitle>
          <Badge variant="secondary" className="capitalize">
            {profile.role}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <ImageField
            id="image"
            label="Profile image"
            value={image}
            onChange={setImage}
          />

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled readOnly />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 234 567 890"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              rows={3}
              maxLength={200}
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </div>

          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}