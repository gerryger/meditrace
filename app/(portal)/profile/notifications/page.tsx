"use client";

import { useId, useState } from "react";
import {
  BellRing,
  MessageSquareText,
  Settings,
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
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ProfileTabs } from "../profile-tabs";

type ChannelKey = "inApp" | "email" | "whatsapp" | "webPush";
type TypeKey =
  | "results"
  | "appointments"
  | "messages"
  | "bills"
  | "prescriptions"
  | "shareExpiry"
  | "proxy";

const channelMeta: {
  key: ChannelKey;
  label: string;
  description: string;
  recommended?: boolean;
}[] = [
  {
    key: "inApp",
    label: "In-app",
    description: "Show alerts inside the MediTrace portal.",
  },
  {
    key: "email",
    label: "Email",
    description: "Send notifications to your email address.",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    description: "Receive updates on WhatsApp — the most reliable channel in the region.",
    recommended: true,
  },
  {
    key: "webPush",
    label: "Web push",
    description: "Browser push notifications on this device.",
  },
];

const typeMeta: { key: TypeKey; label: string; description: string }[] = [
  {
    key: "results",
    label: "New results",
    description: "When a lab or imaging result is released.",
  },
  {
    key: "appointments",
    label: "Appointment reminders",
    description: "Reminders before upcoming visits.",
  },
  {
    key: "messages",
    label: "New messages",
    description: "Replies from your care team.",
  },
  {
    key: "bills",
    label: "Bills & payments",
    description: "When a new bill is posted or a payment is due.",
  },
  {
    key: "prescriptions",
    label: "Prescription ready",
    description: "When a refill is approved or ready for pickup.",
  },
  {
    key: "shareExpiry",
    label: "Share-code expiry",
    description: "Before a record share code expires.",
  },
  {
    key: "proxy",
    label: "Proxy requests",
    description: "When someone requests access to your record.",
  },
];

function ToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
  badge,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  badge?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <div className="space-y-0.5">
        <Label htmlFor={id} className="flex flex-wrap items-center gap-2 font-medium">
          {label}
          {badge}
        </Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export default function NotificationsPage() {
  const [channels, setChannels] = useState<Record<ChannelKey, boolean>>({
    inApp: true,
    email: true,
    whatsapp: true,
    webPush: false,
  });
  const [types, setTypes] = useState<Record<TypeKey, boolean>>({
    results: true,
    appointments: true,
    messages: true,
    bills: true,
    prescriptions: true,
    shareExpiry: true,
    proxy: false,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        description="Choose how and when MediTrace notifies you."
        icon={Settings}
      />
      <ProfileTabs />

      {/* Channels */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <Smartphone className="size-4 text-primary" /> Delivery channels
          </CardTitle>
          <CardDescription>Where you&apos;d like to receive notifications.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {channelMeta.map((channel) => (
            <ToggleRow
              key={channel.key}
              label={channel.label}
              description={channel.description}
              checked={channels[channel.key]}
              onCheckedChange={(value) =>
                setChannels((prev) => ({ ...prev, [channel.key]: value }))
              }
              badge={
                channel.recommended ? (
                  <StatusBadge tone="primary">Recommended for SEA</StatusBadge>
                ) : undefined
              }
            />
          ))}
        </CardContent>
      </Card>

      {/* Types */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <BellRing className="size-4 text-primary" /> Notification types
          </CardTitle>
          <CardDescription>
            Pick the events that are worth interrupting your day.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {typeMeta.map((type) => (
            <ToggleRow
              key={type.key}
              label={type.label}
              description={type.description}
              checked={types[type.key]}
              onCheckedChange={(value) =>
                setTypes((prev) => ({ ...prev, [type.key]: value }))
              }
            />
          ))}
        </CardContent>
      </Card>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => toast.success("Notification preferences saved")}
          className="gap-2"
        >
          <MessageSquareText className="size-4" />
          Save preferences
        </Button>
      </div>
    </div>
  );
}
