"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarX2,
  CheckCircle2,
  MapPin,
  Phone,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { appointments } from "@/lib/dummy-data";
import { formatDate, formatTime } from "@/lib/format";
import type { Appointment, AppointmentType } from "@/lib/types";

const typeMeta: Record<AppointmentType, { label: string; icon: LucideIcon; tone: Tone }> = {
  "in-person": { label: "In person", icon: MapPin, tone: "primary" },
  video: { label: "Video visit", icon: Video, tone: "info" },
  phone: { label: "Phone", icon: Phone, tone: "neutral" },
};

function AppointmentCard({ appt }: { appt: Appointment }) {
  const meta = typeMeta[appt.type];
  const TypeIcon = meta.icon;

  return (
    <Card className="transition-colors hover:border-primary/40">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
        <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
          <span className="text-[0.65rem] font-medium uppercase">
            {formatDate(appt.scheduledAt, { month: "short" })}
          </span>
          <span className="font-heading text-xl font-semibold leading-none">
            {formatDate(appt.scheduledAt, { day: "numeric" })}
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/appointments/${appt.id}`}
              className="font-heading font-medium text-foreground hover:text-primary hover:underline"
            >
              {appt.title}
            </Link>
            <StatusBadge tone={meta.tone}>
              <TypeIcon className="size-3" />
              {meta.label}
            </StatusBadge>
            {appt.status === "completed" && (
              <StatusBadge tone="success" className="capitalize">
                Completed
              </StatusBadge>
            )}
            {appt.status === "cancelled" && (
              <StatusBadge tone="danger" className="capitalize">
                Cancelled
              </StatusBadge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {appt.provider} · {appt.specialty}
          </p>
          <p className="text-sm text-muted-foreground">{appt.facility}</p>
          <p className="text-sm font-medium tabular-nums text-foreground">
            {formatDate(appt.scheduledAt, {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}{" "}
            · {formatTime(appt.scheduledAt)}
          </p>
        </div>

        <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:items-end">
          {appt.checkInAvailable && (
            <Button asChild size="sm">
              <Link href={`/appointments/${appt.id}`}>
                <CheckCircle2 className="size-4" />
                Check in
              </Link>
            </Button>
          )}
          <Button asChild size="sm" variant="outline" className="gap-1">
            <Link href={`/appointments/${appt.id}`}>
              Details
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function AppointmentsTabs() {
  const upcoming = appointments
    .filter((a) => a.status === "upcoming")
    .sort((a, b) => +new Date(a.scheduledAt) - +new Date(b.scheduledAt));
  const past = appointments
    .filter((a) => a.status === "completed" || a.status === "cancelled")
    .sort((a, b) => +new Date(b.scheduledAt) - +new Date(a.scheduledAt));

  return (
    <Tabs defaultValue="upcoming" className="space-y-4">
      <TabsList>
        <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
        <TabsTrigger value="past">Past ({past.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="upcoming" className="space-y-3">
        {upcoming.length > 0 ? (
          upcoming.map((appt) => <AppointmentCard key={appt.id} appt={appt} />)
        ) : (
          <EmptyState
            icon={CalendarX2}
            title="No upcoming appointments"
            description="You're all caught up. Schedule a visit when you're ready."
            action={
              <Button asChild>
                <Link href="/appointments/schedule">Schedule appointment</Link>
              </Button>
            }
          />
        )}
      </TabsContent>

      <TabsContent value="past" className="space-y-3">
        {past.length > 0 ? (
          past.map((appt) => <AppointmentCard key={appt.id} appt={appt} />)
        ) : (
          <EmptyState
            icon={CalendarX2}
            title="No past appointments"
            description="Your completed and cancelled visits will appear here."
          />
        )}
      </TabsContent>
    </Tabs>
  );
}
