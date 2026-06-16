import {
  Activity,
  HeartPulse,
  Pill,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge, severityTone } from "@/components/shared/status-badge";
import { BrandLogo } from "@/components/layout/brand-logo";
import { allergies, conditions, medications, patient, vitals } from "@/lib/dummy-data";
import { age } from "@/lib/format";
import { ExpiryTimer } from "./expiry-timer";
import { ProviderNote } from "./provider-note";

export const metadata = {
  title: "Shared record (read-only)",
};

export default function SharedRecordPage({
  params,
}: {
  params: { code: string };
}) {
  const activeMedications = medications.filter((m) => m.status === "active");
  const activeConditions = conditions.filter((c) => c.status === "active");
  const patientName = `${patient.firstName} ${patient.lastName}`;

  return (
    <div className="min-h-dvh bg-muted/30">
      {/* Self-contained minimal header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <span className="hidden h-5 w-px bg-border sm:block" />
            <span className="text-sm font-medium text-muted-foreground">
              Shared record (read-only)
            </span>
          </div>
          <ExpiryTimer />
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        {/* Read-only banner */}
        <div className="flex items-start gap-2.5 rounded-xl border border-info/25 bg-info/10 px-4 py-3 text-sm text-info">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" />
          <span>
            You're viewing a secure, read-only snapshot shared via MediTrace. Code{" "}
            <span className="font-mono font-medium uppercase">{params.code}</span>. You
            cannot edit this record.
          </span>
        </div>

        {/* Patient */}
        <Card>
          <CardContent className="flex flex-col gap-1 p-6">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              {patientName}
            </h1>
            <p className="text-sm text-muted-foreground">
              {age(patient.dob)} years · {patient.gender} ·{" "}
              <span className="tabular-nums">{patient.mrn}</span>
            </p>
          </CardContent>
        </Card>

        {/* Allergies */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <ShieldAlert className="size-5 text-primary" />
            <CardTitle className="font-heading text-base">Allergies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {allergies.map((allergy, index) => (
              <div key={allergy.id}>
                {index > 0 && <Separator className="mb-3" />}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {allergy.allergen}
                    </p>
                    <p className="text-sm text-muted-foreground">{allergy.reaction}</p>
                  </div>
                  <StatusBadge tone={severityTone(allergy.severity)} dot>
                    {allergy.severity}
                  </StatusBadge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active medications */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <Pill className="size-5 text-primary" />
            <CardTitle className="font-heading text-base">
              Active medications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeMedications.map((med, index) => (
              <div key={med.id}>
                {index > 0 && <Separator className="mb-3" />}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {med.name} <span className="text-muted-foreground">{med.dose}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {med.frequency} · {med.route}
                    </p>
                  </div>
                  <StatusBadge tone="success">Active</StatusBadge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active conditions */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <HeartPulse className="size-5 text-primary" />
            <CardTitle className="font-heading text-base">Active conditions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeConditions.map((condition, index) => (
              <div key={condition.id}>
                {index > 0 && <Separator className="mb-3" />}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {condition.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ICD-10 {condition.icd10Code} · {condition.managingProvider}
                    </p>
                  </div>
                  <StatusBadge tone="primary">Active</StatusBadge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent vitals */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <Activity className="size-5 text-primary" />
            <CardTitle className="font-heading text-base">Recent vitals</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {vitals.map((vital) => (
                <div
                  key={vital.kind}
                  className="rounded-xl border border-border bg-muted/40 p-3"
                >
                  <dt className="text-xs text-muted-foreground">{vital.label}</dt>
                  <dd className="mt-1 font-heading text-lg font-semibold tabular-nums text-foreground">
                    {vital.latest}
                  </dd>
                  <dd className="text-xs text-muted-foreground">{vital.unit}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        {/* Provider note */}
        <Card>
          <CardContent className="p-6">
            <ProviderNote />
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="flex items-center justify-center gap-1.5 pb-4 pt-2 text-center text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-success" />
          Shared securely via MediTrace · This link will expire automatically.
        </p>
      </main>
    </div>
  );
}
