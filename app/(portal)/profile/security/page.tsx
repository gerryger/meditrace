"use client";

import { useState } from "react";
import {
  Laptop,
  Lock,
  Settings,
  Shield,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ProfileTabs } from "../profile-tabs";

const sessions = [
  {
    id: "ses-001",
    device: "Chrome on MacBook Pro",
    icon: Laptop,
    location: "Jakarta, Indonesia",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "ses-002",
    device: "MediTrace app on iPhone 15",
    icon: Smartphone,
    location: "Jakarta, Indonesia",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "ses-003",
    device: "Safari on iPad",
    icon: Laptop,
    location: "Bandung, Indonesia",
    lastActive: "3 days ago",
    current: false,
  },
] as const;

export default function SecurityPage() {
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        description="Manage your password, two-factor authentication and active sessions."
        icon={Settings}
      />
      <ProfileTabs />

      {/* Password */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <Lock className="size-4 text-primary" /> Password
          </CardTitle>
          <CardDescription>
            Choose a strong, unique password. Your organisation&apos;s Keycloak policy
            requires a minimum of 12 characters.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:max-w-md">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input
                id="current-password"
                type="password"
                autoComplete="current-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New password</Label>
              <Input id="new-password" type="password" autoComplete="new-password" />
              <p className="text-xs text-muted-foreground">Minimum 12 characters.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm new password</Label>
              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
              />
            </div>
          </div>
          <Button onClick={() => toast.success("Password updated")}>
            Update password
          </Button>
        </CardContent>
      </Card>

      {/* Two-factor authentication */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <ShieldCheck className="size-4 text-primary" /> Two-factor authentication
          </CardTitle>
          <CardDescription>
            Add an extra layer of security with a time-based one-time passcode (TOTP) app
            such as Google Authenticator.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="totp" className="font-medium">
                Authenticator app (TOTP)
              </Label>
              <p className="text-sm text-muted-foreground">
                {twoFactor
                  ? "Enabled — you'll be asked for a 6-digit code when you sign in."
                  : "Disabled"}
              </p>
            </div>
            <Switch
              id="totp"
              checked={twoFactor}
              onCheckedChange={(value) => {
                setTwoFactor(value);
                toast.success(
                  value
                    ? "Two-factor authentication enabled"
                    : "Two-factor authentication disabled",
                );
              }}
            />
          </div>
          {twoFactor && (
            <div className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
              Scan the QR code shown in your authenticator app, then enter the 6-digit
              code to finish setup. (Setup is mocked in this demo.)
            </div>
          )}
        </CardContent>
      </Card>

      {/* Active sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <Shield className="size-4 text-primary" /> Active sessions
          </CardTitle>
          <CardDescription>
            Devices currently signed in to your MediTrace account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {sessions.map((session) => {
            const Icon = session.icon;
            return (
              <div
                key={session.id}
                className="flex items-center gap-4 rounded-xl border border-border p-3"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-medium">
                    {session.device}
                    {session.current && (
                      <StatusBadge tone="success">This device</StatusBadge>
                    )}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {session.location} · {session.lastActive}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={session.current}
                  onClick={() => toast.success(`Signed out of ${session.device}`)}
                >
                  Sign out
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
