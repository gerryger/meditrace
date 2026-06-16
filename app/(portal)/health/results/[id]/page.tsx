import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { StatusBadge, resultTone } from "@/components/shared/status-badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getResultById } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import type { ResultCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { TrendChart } from "./trend-chart";

const categoryLabels: Record<ResultCategory, string> = {
  lab: "Lab",
  imaging: "Imaging",
  pathology: "Pathology",
};

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function ReferenceBar({
  value,
  low,
  high,
  unit,
}: {
  value: number;
  low: number;
  high: number;
  unit?: string;
}) {
  const span = high - low || 1;
  const min = low - span * 0.4;
  const max = high + span * 0.4;
  const toPct = (n: number) => ((n - min) / (max - min)) * 100;
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const lowPct = clamp(toPct(low));
  const highPct = clamp(toPct(high));
  const valuePct = clamp(toPct(value));
  const inRange = value >= low && value <= high;
  const suffix = unit ? ` ${unit}` : "";

  return (
    <div className="mt-6">
      <div className="relative h-2.5 w-full rounded-full bg-muted">
        <div
          className="absolute inset-y-0 rounded-full bg-success/30"
          style={{ left: `${lowPct}%`, width: `${Math.max(0, highPct - lowPct)}%` }}
        />
        <div
          className={cn(
            "absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background shadow",
            inRange ? "bg-success" : "bg-warning",
          )}
          style={{ left: `${valuePct}%` }}
          aria-hidden
        />
      </div>
      <div className="mt-2 flex justify-between text-xs tabular-nums text-muted-foreground">
        <span>
          {low}
          {suffix}
        </span>
        <span>
          {high}
          {suffix}
        </span>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium tabular-nums text-foreground">{value}</dd>
    </div>
  );
}

export default function ResultDetailPage({ params }: { params: { id: string } }) {
  const result = getResultById(params.id);

  if (!result) {
    notFound();
  }

  const hasReference =
    result.numericValue !== undefined &&
    result.referenceLow !== undefined &&
    result.referenceHigh !== undefined;

  return (
    <div className="space-y-6">
      <Link
        href="/health/results"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to results
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {result.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {categoryLabels[result.category]} · Collected {formatDate(result.resultDate)}
          </p>
        </div>
        <StatusBadge tone={resultTone(result.status)} dot className="self-start">
          {capitalize(result.status)}
        </StatusBadge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Result</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-heading text-4xl font-semibold tabular-nums text-foreground">
                {result.value}
                {result.unit && (
                  <span className="ml-2 text-xl font-normal text-muted-foreground">
                    {result.unit}
                  </span>
                )}
              </p>
              {result.referenceLow !== undefined && result.referenceHigh !== undefined && (
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  Reference range: {result.referenceLow}–{result.referenceHigh}
                  {result.unit ? ` ${result.unit}` : ""}
                </p>
              )}
              {hasReference && (
                <ReferenceBar
                  value={result.numericValue!}
                  low={result.referenceLow!}
                  high={result.referenceHigh!}
                  unit={result.unit}
                />
              )}
            </CardContent>
          </Card>

          {result.trend && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-base">Trend over time</CardTitle>
              </CardHeader>
              <CardContent>
                <TrendChart
                  data={result.trend}
                  unit={result.unit}
                  referenceLow={result.referenceLow}
                  referenceHigh={result.referenceHigh}
                />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-border">
                <DetailRow label="Ordering provider" value={result.orderingProvider} />
                <DetailRow label="Result date" value={formatDate(result.resultDate)} />
                <DetailRow label="Category" value={categoryLabels[result.category]} />
                <DetailRow label="LOINC code" value={result.loincCode} />
              </dl>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Sparkles className="size-4 text-primary" />
                Plain-language explanation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-foreground">{result.summary}</p>
              <p className="text-xs text-muted-foreground">
                Generated by MediTrace AI · informational only
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
