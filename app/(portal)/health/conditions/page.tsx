import { HeartPulse } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { conditions } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import type { Condition } from "@/lib/types";

function ConditionCard({ condition }: { condition: Condition }) {
  const isActive = condition.status === "active";
  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-heading text-base font-semibold text-foreground">
              {condition.name}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              ICD-10 {condition.icd10Code}
            </p>
          </div>
          <StatusBadge tone={isActive ? "info" : "neutral"} dot className="capitalize">
            {condition.status}
          </StatusBadge>
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="space-y-0.5">
            <dt className="text-xs text-muted-foreground">Managing provider</dt>
            <dd className="font-medium">{condition.managingProvider}</dd>
          </div>
          <div className="space-y-0.5">
            <dt className="text-xs text-muted-foreground">Onset</dt>
            <dd className="font-medium tabular-nums">{formatDate(condition.onsetDate)}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

export default function ConditionsPage() {
  const active = conditions.filter((c) => c.status === "active");
  const resolved = conditions.filter((c) => c.status === "resolved");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Conditions"
        description="Health conditions and diagnoses tracked by your care team."
        icon={HeartPulse}
      />

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-lg font-semibold tracking-tight">Active</h2>
          <span className="text-sm text-muted-foreground tabular-nums">
            {active.length}
          </span>
        </div>
        {active.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {active.map((condition) => (
              <ConditionCard key={condition.id} condition={condition} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={HeartPulse}
            title="No active conditions"
            description="You have no conditions currently being managed."
          />
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-lg font-semibold tracking-tight">Resolved</h2>
          <span className="text-sm text-muted-foreground tabular-nums">
            {resolved.length}
          </span>
        </div>
        {resolved.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {resolved.map((condition) => (
              <ConditionCard key={condition.id} condition={condition} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={HeartPulse}
            title="No resolved conditions"
            description="Resolved conditions will appear here once closed by your provider."
          />
        )}
      </section>
    </div>
  );
}
