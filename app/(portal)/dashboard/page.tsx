import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  CreditCard,
  FlaskConical,
  MessageSquarePlus,
  Pill,
  Receipt,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, resultTone } from "@/components/shared/status-badge";
import {
  appointments,
  bills,
  patient,
  testResults,
  unreadMessageCount,
  vitals,
} from "@/lib/dummy-data";
import { formatCurrency, formatDate, formatTime } from "@/lib/format";

export default function DashboardPage() {
  const upcoming = appointments
    .filter((a) => a.status === "upcoming")
    .sort((a, b) => +new Date(a.scheduledAt) - +new Date(b.scheduledAt));
  const nextAppt = upcoming[0];
  const recentResults = [...testResults]
    .sort((a, b) => +new Date(b.resultDate) - +new Date(a.resultDate))
    .slice(0, 4);
  const outstanding = bills
    .filter((b) => b.status !== "paid")
    .reduce((sum, b) => sum + b.amountPatient, 0);
  const bp = vitals.find((v) => v.kind === "bp");
  const weight = vitals.find((v) => v.kind === "weight");

  const quickActions = [
    { label: "Schedule", icon: CalendarPlus, href: "/appointments/schedule" },
    { label: "Message", icon: MessageSquarePlus, href: "/messages/new" },
    { label: "View results", icon: FlaskConical, href: "/health/results" },
    { label: "Pay a bill", icon: CreditCard, href: "/billing" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Good morning, {patient.firstName}
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s a snapshot of your health for {formatDate(new Date().toISOString())}.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Next appointment"
          value={nextAppt ? formatDate(nextAppt.scheduledAt, { day: "numeric", month: "short" }) : "None"}
          hint={nextAppt ? `${formatTime(nextAppt.scheduledAt)} · ${nextAppt.provider}` : "Nothing scheduled"}
          icon={CalendarDays}
          tone="info"
          href="/appointments"
        />
        <StatCard
          label="Unread messages"
          value={unreadMessageCount}
          hint="From your care team"
          icon={MessageSquarePlus}
          tone="primary"
          href="/messages"
        />
        <StatCard
          label="Latest result"
          value={recentResults[0]?.name ?? "—"}
          hint={recentResults[0] ? formatDate(recentResults[0].resultDate) : ""}
          icon={FlaskConical}
          tone="success"
          href="/health/results"
        />
        <StatCard
          label="Balance due"
          value={formatCurrency(outstanding)}
          hint="Across all providers"
          icon={Receipt}
          tone="warning"
          href="/billing"
        />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickActions.map((action) => (
          <Button
            key={action.label}
            asChild
            variant="outline"
            className="h-auto flex-col gap-2 rounded-xl bg-card py-5"
          >
            <Link href={action.href}>
              <action.icon className="size-5 text-primary" />
              <span className="text-sm font-medium">{action.label}</span>
            </Link>
          </Button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming appointments */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-heading text-base">Upcoming appointments</CardTitle>
            <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
              <Link href="/appointments">
                View all <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming.slice(0, 3).map((appt) => (
              <Link
                key={appt.id}
                href={`/appointments/${appt.id}`}
                className="flex items-center gap-4 rounded-xl border border-border p-3 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
              >
                <div className="flex size-12 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="text-[0.65rem] font-medium uppercase">
                    {formatDate(appt.scheduledAt, { month: "short" })}
                  </span>
                  <span className="font-heading text-lg font-semibold leading-none">
                    {formatDate(appt.scheduledAt, { day: "numeric" })}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{appt.title}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {appt.provider} · {appt.specialty}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium tabular-nums">
                    {formatTime(appt.scheduledAt)}
                  </p>
                  {appt.checkInAvailable && (
                    <StatusBadge tone="success" className="mt-1">
                      Check-in open
                    </StatusBadge>
                  )}
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Health snapshot */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading text-base">
              <Stethoscope className="size-4 text-primary" /> Health snapshot
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[bp, weight].filter(Boolean).map((v) => (
              <div
                key={v!.kind}
                className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2.5"
              >
                <span className="text-sm text-muted-foreground">{v!.label}</span>
                <span className="font-heading text-base font-semibold tabular-nums">
                  {v!.latest}
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    {v!.unit}
                  </span>
                </span>
              </div>
            ))}
            <Button asChild variant="ghost" size="sm" className="w-full gap-1">
              <Link href="/health/vitals">
                View all vitals <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent results */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <FlaskConical className="size-4 text-primary" /> Recent results
          </CardTitle>
          <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
            <Link href="/health/results">
              View all <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {recentResults.map((result) => (
            <Link
              key={result.id}
              href={`/health/results/${result.id}`}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Pill className="size-4" />
                </span>
                <div>
                  <p className="font-medium">{result.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(result.resultDate)} · {result.orderingProvider}
                  </p>
                </div>
              </div>
              <StatusBadge tone={resultTone(result.status)} dot className="capitalize">
                {result.status}
              </StatusBadge>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
