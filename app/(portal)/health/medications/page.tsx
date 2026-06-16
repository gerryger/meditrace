import { Pill, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { medications } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import { RefillButton } from "./refill-button";

export default function MedicationsPage() {
  const active = medications.filter((m) => m.status === "active");
  const past = medications.filter((m) => m.status === "past");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Medications"
        description="Your active prescriptions and past medication history."
        icon={Pill}
      />

      {/* Active medications */}
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          Active medications
        </h2>
        <div className="space-y-4">
          {active.map((med) => (
            <Card key={med.id}>
              <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="font-heading text-base">{med.name}</CardTitle>
                    {med.interactionWarning && (
                      <StatusBadge tone="warning">
                        <TriangleAlert className="size-3" />
                        Interaction
                      </StatusBadge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {med.dose} · {med.frequency}
                  </p>
                </div>
                <div className="shrink-0">
                  <RefillButton medicationName={med.name} />
                </div>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-4">
                  <div className="space-y-0.5">
                    <dt className="text-xs text-muted-foreground">Route</dt>
                    <dd className="font-medium">{med.route}</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs text-muted-foreground">Prescriber</dt>
                    <dd className="font-medium">{med.prescriber}</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs text-muted-foreground">Started</dt>
                    <dd className="font-medium tabular-nums">{formatDate(med.startDate)}</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs text-muted-foreground">Refills remaining</dt>
                    <dd className="font-medium tabular-nums">{med.refillsRemaining ?? 0}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Past medications */}
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          Past medications
        </h2>
        <Accordion type="single" collapsible className="rounded-xl border bg-card px-4">
          {past.map((med) => (
            <AccordionItem key={med.id} value={med.id} className="last:border-b-0">
              <AccordionTrigger>
                <div className="flex flex-1 items-center justify-between gap-3 pr-3">
                  <span className="font-medium">{med.name}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {med.dose}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground sm:grid-cols-3">
                  <div className="space-y-0.5">
                    <dt className="text-xs">Frequency</dt>
                    <dd className="font-medium text-foreground">{med.frequency}</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs">Started</dt>
                    <dd className="font-medium tabular-nums text-foreground">
                      {formatDate(med.startDate)}
                    </dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs">Ended</dt>
                    <dd className="font-medium tabular-nums text-foreground">
                      {med.endDate ? formatDate(med.endDate) : "—"}
                    </dd>
                  </div>
                </dl>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
