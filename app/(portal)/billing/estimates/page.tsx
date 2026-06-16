"use client";

import { useState } from "react";
import { Calculator, Info, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { formatCurrency } from "@/lib/format";

const PROCEDURES = [
  { key: "office-visit", label: "Office visit", base: 750_000 },
  { key: "lipid-panel", label: "Lipid panel", base: 600_000 },
  { key: "mri-knee", label: "MRI — knee", base: 4_500_000 },
  { key: "physical-therapy", label: "Physical therapy session", base: 450_000 },
  { key: "chest-xray", label: "Chest X-Ray", base: 1_200_000 },
] as const;

// Typical share the patient pays once insurance is applied (~70% covered).
const INSURED_PATIENT_SHARE = 0.3;

function roundToNearest(value: number, step = 10_000) {
  return Math.round(value / step) * step;
}

export default function PriceEstimatesPage() {
  const [selectedKey, setSelectedKey] = useState<string>("");
  const [withInsurance, setWithInsurance] = useState(false);

  const procedure = PROCEDURES.find((p) => p.key === selectedKey);

  let low = 0;
  let high = 0;
  if (procedure) {
    low = roundToNearest(procedure.base * 0.85);
    high = roundToNearest(procedure.base * 1.15);
    if (withInsurance) {
      low = roundToNearest(low * INSURED_PATIENT_SHARE);
      high = roundToNearest(high * INSURED_PATIENT_SHARE);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Price Estimates"
        description="Get a ballpark cost for common services before your visit."
        icon={Calculator}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Estimator controls */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">Estimate a procedure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="procedure">Procedure or service</Label>
              <Select value={selectedKey} onValueChange={setSelectedKey}>
                <SelectTrigger id="procedure" aria-label="Procedure or service">
                  <SelectValue placeholder="Select a procedure" />
                </SelectTrigger>
                <SelectContent>
                  {PROCEDURES.map((p) => (
                    <SelectItem key={p.key} value={p.key}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-3">
              <div className="space-y-0.5">
                <Label htmlFor="with-insurance" className="cursor-pointer">
                  Estimate with insurance
                </Label>
                <p className="text-xs text-muted-foreground">
                  Show your likely out-of-pocket cost
                </p>
              </div>
              <Switch
                id="with-insurance"
                checked={withInsurance}
                onCheckedChange={setWithInsurance}
                aria-label="Estimate with insurance"
              />
            </div>
          </CardContent>
        </Card>

        {/* Estimate result */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">Estimated cost</CardTitle>
          </CardHeader>
          <CardContent>
            {procedure ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Stethoscope className="size-4" />
                    <span>{procedure.label}</span>
                  </div>
                  <p className="font-heading text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                    {formatCurrency(low)} – {formatCurrency(high)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {withInsurance
                      ? "Estimated out-of-pocket after typical insurance coverage (~70%)."
                      : "Estimated full price before insurance."}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2.5 text-sm">
                  <span className="text-muted-foreground">Typical full price</span>
                  <span className="font-medium tabular-nums">
                    {formatCurrency(procedure.base)}
                  </span>
                </div>

                <div className="flex items-start gap-2 rounded-lg bg-info/10 px-3 py-2.5 text-xs text-info">
                  <Info className="mt-0.5 size-4 shrink-0" />
                  <span>
                    Estimates are not a guarantee of cost. Your final bill depends on your
                    plan, the provider, and services actually performed.
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Calculator className="size-6" />
                </span>
                <p className="text-sm text-muted-foreground">
                  Select a procedure to see an estimated price range.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
