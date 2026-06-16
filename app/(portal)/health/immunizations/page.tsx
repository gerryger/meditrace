import { Syringe } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { immunizations } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import type { Immunization } from "@/lib/types";

const immunizationTone: Record<Immunization["status"], Tone> = {
  completed: "success",
  due: "warning",
  overdue: "danger",
};

export default function ImmunizationsPage() {
  const sorted = [...immunizations].sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );
  const completedCount = immunizations.filter((i) => i.status === "completed").length;
  const dueCount = immunizations.filter((i) => i.status !== "completed").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Immunizations"
        description="Your vaccination record, most recent first."
        icon={Syringe}
      />

      {/* Summary */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
          <span className="size-2 rounded-full bg-success" />
          <span className="font-medium tabular-nums">{completedCount}</span>
          <span className="text-muted-foreground">up to date</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
          <span className="size-2 rounded-full bg-warning" />
          <span className="font-medium tabular-nums">{dueCount}</span>
          <span className="text-muted-foreground">due or overdue</span>
        </div>
      </div>

      {/* Timeline */}
      <ol className="space-y-4">
        {sorted.map((imm) => (
          <li key={imm.id}>
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Syringe className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{imm.vaccine}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    Dose: {imm.doseNumber} · {imm.provider}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="text-sm font-medium tabular-nums">
                    {formatDate(imm.date)}
                  </span>
                  <StatusBadge tone={immunizationTone[imm.status]} dot className="capitalize">
                    {imm.status}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
