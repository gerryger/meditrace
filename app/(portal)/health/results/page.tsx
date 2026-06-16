import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronRight, Clock, FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, resultTone } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { testResults } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import type { ResultCategory } from "@/lib/types";

const categoryLabels: Record<ResultCategory, string> = {
  lab: "Lab",
  imaging: "Imaging",
  pathology: "Pathology",
};

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function ResultsPage() {
  const results = [...testResults].sort(
    (a, b) => +new Date(b.resultDate) - +new Date(a.resultDate),
  );
  const normalCount = results.filter((r) => r.status === "normal").length;
  const reviewCount = results.filter(
    (r) => r.status === "abnormal" || r.status === "critical",
  ).length;
  const pendingCount = results.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Test Results"
        description="Lab, imaging, and pathology results from your care team."
        icon={FlaskConical}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Normal"
          value={normalCount}
          hint="Within reference range"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          label="Needs review"
          value={reviewCount}
          hint="Outside reference range"
          icon={AlertTriangle}
          tone="warning"
        />
        <StatCard
          label="Pending"
          value={pendingCount}
          hint="Awaiting results"
          icon={Clock}
          tone="info"
        />
      </div>

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {results.map((result) => (
            <Link
              key={result.id}
              href={`/health/results/${result.id}`}
              className="flex flex-col gap-3 p-4 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FlaskConical className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{result.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {categoryLabels[result.category]} · {result.orderingProvider}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-sm tabular-nums text-muted-foreground">
                  {formatDate(result.resultDate)}
                </span>
                <StatusBadge tone={resultTone(result.status)} dot>
                  {capitalize(result.status)}
                </StatusBadge>
                <ChevronRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
