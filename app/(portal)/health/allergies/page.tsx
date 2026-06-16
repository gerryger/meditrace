import { ShieldCheck, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge, severityTone } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { allergies } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Severity } from "@/lib/types";

const severityRank: Record<Severity, number> = { severe: 0, moderate: 1, mild: 2 };
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function AllergiesPage() {
  const sorted = [...allergies].sort(
    (a, b) => severityRank[a.severity] - severityRank[b.severity],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Allergies"
        description="Allergies and intolerances on file with your care team."
        icon={TriangleAlert}
      />

      <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-sm text-muted-foreground">
          This list is automatically shared with your providers during visits, so your
          care team always knows what to avoid. Let your provider know if anything looks
          out of date.
        </p>
      </div>

      <div className="space-y-4">
        {sorted.map((allergy) => {
          const isSevere = allergy.severity === "severe";
          return (
            <Card
              key={allergy.id}
              className={cn(
                "transition-colors",
                isSevere && "border-destructive/40 bg-destructive/[0.03]",
              )}
            >
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading text-base font-semibold text-foreground">
                      {allergy.allergen}
                    </span>
                    <StatusBadge tone="neutral" className="capitalize">
                      {allergy.type}
                    </StatusBadge>
                  </div>
                  <p className="text-sm text-muted-foreground">{allergy.reaction}</p>
                  <p className="text-xs text-muted-foreground">
                    Onset {formatDate(allergy.onsetDate)}
                  </p>
                </div>
                <StatusBadge
                  tone={severityTone(allergy.severity)}
                  dot
                  className="self-start sm:self-auto"
                >
                  {isSevere && <TriangleAlert className="size-3" />}
                  {capitalize(allergy.severity)}
                </StatusBadge>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
