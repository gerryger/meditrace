"use client";

import Link from "next/link";
import { useState } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { getFamilyMemberById } from "@/lib/dummy-data";
import { initials } from "@/lib/format";
import type { ProxyAccess } from "@/lib/types";
import { SwitchViewButton } from "./switch-view-button";

const accessMeta: Record<ProxyAccess, { label: string; tone: Tone }> = {
  full: { label: "Full access", tone: "primary" },
  "read-only": { label: "Read-only", tone: "neutral" },
  "appointments-only": { label: "Appointments only", tone: "info" },
};

const auditLog = [
  {
    id: "log-1",
    actor: "You (Sari Wijaya)",
    action: "Viewed lab results",
    at: "16 Jun 2026, 9:42 AM",
  },
  {
    id: "log-2",
    actor: "You (Sari Wijaya)",
    action: "Booked an appointment",
    at: "12 Jun 2026, 4:15 PM",
  },
  {
    id: "log-3",
    actor: "System",
    action: "Proxy access granted",
    at: "2 Nov 2025, 10:03 AM",
  },
];

export default function FamilyMemberPage({
  params,
}: {
  params: { memberId: string };
}) {
  const member = getFamilyMemberById(params.memberId);
  if (!member) notFound();

  const memberName = member.name;
  const [accessLevel, setAccessLevel] = useState<ProxyAccess>(member.accessLevel);
  const meta = accessMeta[accessLevel];

  function handleAccessChange(value: string) {
    const next = value as ProxyAccess;
    setAccessLevel(next);
    toast.success(`Access level set to ${accessMeta[next].label.toLowerCase()}`);
  }

  function handleRevoke() {
    toast.success(`Proxy access for ${memberName} revoked`);
  }

  return (
    <div className="space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2 w-fit gap-1 text-muted-foreground"
      >
        <Link href="/family">
          <ArrowLeft className="size-4" /> Back to Family
        </Link>
      </Button>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarImage src={member.avatarUrl} alt={member.name} />
            <AvatarFallback className="text-lg">{initials(member.name)}</AvatarFallback>
          </Avatar>
          <div className="space-y-1.5">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              {member.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">{member.relationship}</span>
              <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
              {member.isMinor && <StatusBadge tone="warning">Minor</StatusBadge>}
            </div>
          </div>
        </div>
        <SwitchViewButton
          id={member.id}
          name={member.name}
          avatarUrl={member.avatarUrl}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Details */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0 divide-y divide-border text-sm">
            <div className="flex items-center justify-between py-2.5 first:pt-0">
              <span className="text-muted-foreground">Age</span>
              <span className="font-medium tabular-nums">{member.age} yrs</span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">Relationship</span>
              <span className="font-medium">{member.relationship}</span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">Minor</span>
              <span className="font-medium">{member.isMinor ? "Yes" : "No"}</span>
            </div>
            <div className="flex items-center justify-between py-2.5 last:pb-0">
              <span className="text-muted-foreground">Access level</span>
              <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
            </div>
          </CardContent>
        </Card>

        {/* Access settings */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">Access settings</CardTitle>
            <CardDescription>
              Adjust how much of this record you can see, or revoke proxy access
              entirely.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="memberAccess"
                className="text-sm font-medium leading-none"
              >
                Proxy access level
              </label>
              <Select
                value={accessLevel}
                onValueChange={handleAccessChange}
                disabled={member.isMinor}
              >
                <SelectTrigger id="memberAccess">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full access</SelectItem>
                  <SelectItem value="read-only">Read-only</SelectItem>
                  <SelectItem value="appointments-only">Appointments only</SelectItem>
                </SelectContent>
              </Select>
              {member.isMinor && (
                <p className="text-xs text-muted-foreground">
                  Minors are auto-granted full proxy to the guardian and the level
                  can&apos;t be changed.
                </p>
              )}
            </div>

            <Separator />

            <div className="flex flex-col gap-3 rounded-lg border border-destructive/25 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div>
                  <p className="text-sm font-medium text-foreground">Revoke access</p>
                  <p className="text-xs text-muted-foreground">
                    Removes this proxy link. They will lose access immediately.
                  </p>
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                className="shrink-0"
                onClick={handleRevoke}
              >
                Revoke access
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Access audit log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <Clock className="size-4 text-primary" /> Access audit log
          </CardTitle>
          <CardDescription>
            Recent activity on {member.name}&apos;s record. Every proxy view is recorded.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {auditLog.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {entry.action}
                </p>
                <p className="truncate text-xs text-muted-foreground">{entry.actor}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {entry.at}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
