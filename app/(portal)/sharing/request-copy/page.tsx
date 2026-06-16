"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/shared/page-header";

const dateRanges = [
  { value: "3m", label: "Last 3 months" },
  { value: "6m", label: "Last 6 months" },
  { value: "12m", label: "Last 12 months" },
  { value: "all", label: "All time" },
];

const categories = [
  { id: "labs", label: "Lab results", defaultOn: true },
  { id: "medications", label: "Medications", defaultOn: true },
  { id: "notes", label: "Visit notes", defaultOn: true },
  { id: "immunizations", label: "Immunizations", defaultOn: false },
  { id: "billing", label: "Billing", defaultOn: false },
];

export default function RequestCopyPage() {
  const [range, setRange] = useState("6m");
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((c) => [c.id, c.defaultOn])),
  );

  const toggle = (id: string) =>
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleSubmit = () => {
    toast.success("Request submitted — we'll notify you when your PDF is ready");
  };

  return (
    <div className="space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2 gap-1 text-muted-foreground"
      >
        <Link href="/sharing">
          <ArrowLeft className="size-4" /> Record Sharing
        </Link>
      </Button>

      <PageHeader
        title="Request a copy"
        description="Request a formal PDF copy of your medical record for your own files or to share offline."
        icon={FileText}
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="font-heading text-base">Request details</CardTitle>
          <CardDescription>
            Choose the time period and the categories of information to include.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="date-range">Date range</Label>
            <Select value={range} onValueChange={setRange}>
              <SelectTrigger id="date-range" className="sm:max-w-xs">
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                {dateRanges.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Include in copy</Label>
            <div className="divide-y divide-border rounded-xl border border-border">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <Label
                    htmlFor={`cat-${category.id}`}
                    className="cursor-pointer font-normal"
                  >
                    {category.label}
                  </Label>
                  <Switch
                    id={`cat-${category.id}`}
                    checked={selected[category.id]}
                    onCheckedChange={() => toggle(category.id)}
                  />
                </div>
              ))}
            </div>
          </div>

          <Button onClick={handleSubmit} className="gap-2">
            <FileText className="size-4" /> Request copy
          </Button>
        </CardContent>
      </Card>

      <div className="flex max-w-2xl items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
        <p>
          Your copy is generated as a PDF with your provider&apos;s official
          letterhead. Once ready, it&apos;s delivered to your email and made
          available in-app under your documents.
        </p>
      </div>
    </div>
  );
}
