import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  ClipboardCheck,
  Clock,
  FileSignature,
  IdCard,
  MapPin,
  Phone,
  Pill,
  Stethoscope,
  UserRound,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { getAppointmentById } from "@/lib/dummy-data";
import { formatDate, formatTime } from "@/lib/format";
import type { AppointmentStatus, AppointmentType } from "@/lib/types";

const typeMeta: Record<AppointmentType, { label: string; icon: LucideIcon; tone: Tone }> = {
  "in-person": { label: "In person", icon: MapPin, tone: "primary" },
  video: { label: "Video visit", icon: Video, tone: "info" },
  phone: { label: "Phone", icon: Phone, tone: "neutral" },
};

function statusTone(status: AppointmentStatus): Tone {
  switch (status) {
    case "upcoming":
      return "info";
    case "completed":
      return "success";
    case "cancelled":
      return "danger";
    default:
      return "neutral";
  }
}

const echeckInTasks: { label: string; icon: LucideIcon }[] = [
  { label: "Confirm demographics & contact info", icon: UserRound },
  { label: "Update medications & allergies", icon: Pill },
  { label: "Sign consent forms", icon: FileSignature },
  { label: "Upload insurance card", icon: IdCard },
];

export default function AppointmentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const appt = getAppointmentById(params.id);

  if (!appt) {
    notFound();
  }

  const meta = typeMeta[appt.type];
  const TypeIcon = meta.icon;

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1 text-muted-foreground">
          <Link href="/appointments">
            <ArrowLeft className="size-4" />
            Back to appointments
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone={statusTone(appt.status)} className="capitalize">
              {appt.status}
            </StatusBadge>
            <StatusBadge tone={meta.tone}>
              <TypeIcon className="size-3" />
              {meta.label}
            </StatusBadge>
          </div>
          <CardTitle className="font-heading text-xl">{appt.title}</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Stethoscope className="size-4" />
            {appt.provider} · {appt.specialty}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 size-4 text-primary" />
              <div>
                <dt className="text-xs text-muted-foreground">Date</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {formatDate(appt.scheduledAt, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 text-primary" />
              <div>
                <dt className="text-xs text-muted-foreground">Time</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {formatTime(appt.scheduledAt)} · {appt.durationMin} min
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 text-primary" />
              <div>
                <dt className="text-xs text-muted-foreground">Facility</dt>
                <dd className="text-sm font-medium">{appt.facility}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Stethoscope className="mt-0.5 size-4 text-primary" />
              <div>
                <dt className="text-xs text-muted-foreground">Provider</dt>
                <dd className="text-sm font-medium">{appt.provider}</dd>
              </div>
            </div>
          </dl>

          <Separator />

          <div>
            <h3 className="font-heading text-sm font-medium">Reason for visit</h3>
            <p className="mt-1 text-sm text-muted-foreground">{appt.reason}</p>
          </div>

          {appt.type === "video" && appt.status === "upcoming" && (
            <Button asChild className="gap-2">
              <Link href="/appointments/video">
                <Video className="size-4" />
                Join video visit
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>

      {appt.status === "upcoming" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading text-base">
              <ClipboardCheck className="size-4 text-primary" />
              Pre-visit tasks · eCheck-in
            </CardTitle>
            <CardDescription>
              Complete these before your visit to save time at arrival.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="divide-y divide-border rounded-xl border border-border">
              {echeckInTasks.map((task) => {
                const TaskIcon = task.icon;
                return (
                  <li key={task.label} className="flex items-center gap-3 px-4 py-3">
                    <span
                      aria-hidden
                      className="flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-border"
                    />
                    <TaskIcon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="flex-1 text-sm font-medium">{task.label}</span>
                    <StatusBadge tone="warning">To do</StatusBadge>
                  </li>
                );
              })}
            </ul>
            <Button asChild className="w-full gap-2 sm:w-auto">
              <Link href="/appointments/video">
                <ClipboardCheck className="size-4" />
                Start eCheck-in
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
