import { Activity } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { vitals } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import { VitalsChart } from "./vitals-charts";

export default function VitalsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Vitals"
        description="Trends from your recent visits and home readings."
        icon={Activity}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {vitals.map((vital) => {
          const last = vital.readings[vital.readings.length - 1];
          return (
            <Card key={vital.kind}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="font-heading text-base">{vital.label}</CardTitle>
                  {last && (
                    <p className="text-xs text-muted-foreground">
                      Updated {formatDate(last.date)}
                    </p>
                  )}
                </div>
                <p className="font-heading text-2xl font-semibold tabular-nums text-foreground">
                  {vital.latest}
                  <span className="ml-1 text-sm font-normal text-muted-foreground">
                    {vital.unit}
                  </span>
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <VitalsChart readings={vital.readings} unit={vital.unit} />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
