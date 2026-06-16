"use client";

import { Activity, Apple, Settings, ShieldCheck, Utensils } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { ProfileTabs } from "../profile-tabs";

const apps = [
  {
    id: "smart-001",
    name: "Apple Health",
    icon: Apple,
    scopes: "Read: vitals, lab results",
    connectedAt: "2026-02-14",
  },
  {
    id: "smart-002",
    name: "Fitbit",
    icon: Activity,
    scopes: "Read: vitals, activity & heart rate",
    connectedAt: "2026-04-02",
  },
  {
    id: "smart-003",
    name: "MyFitnessPal",
    icon: Utensils,
    scopes: "Read: medications, allergies",
    connectedAt: "2026-05-20",
  },
] as const;

export default function ConnectedAppsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        description="Third-party apps you've authorized to access your health record."
        icon={Settings}
      />
      <ProfileTabs />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <ShieldCheck className="size-4 text-primary" /> Connected apps
          </CardTitle>
          <CardDescription>
            These apps connect to your record using SMART on FHIR. You granted them the
            access shown below and can revoke it at any time.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <div
                key={app.id}
                className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{app.name}</p>
                  <p className="text-sm text-muted-foreground">{app.scopes}</p>
                  <p className="text-xs text-muted-foreground">
                    Connected {formatDate(app.connectedAt)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive sm:ml-auto"
                  onClick={() => toast.success(`${app.name} access revoked`)}
                >
                  Revoke
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
