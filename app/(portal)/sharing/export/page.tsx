"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FileJson, Info } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";

type ExportStatus = "idle" | "generating" | "ready";

export default function ExportPage() {
  const [status, setStatus] = useState<ExportStatus>("idle");
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleRequest = () => {
    setStatus("generating");
    setProgress(0);
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 10;
        if (next >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setStatus("ready");
          return 100;
        }
        return next;
      });
    }, 250);
  };

  const handleDownload = () => {
    toast.success("Downloading export.zip", {
      description: "Your FHIR R4 Bundle is on its way.",
    });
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
        title="Export your data"
        description="Download a complete, computer-readable copy of your health record."
        icon={Download}
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <FileJson className="size-4 text-primary" /> FHIR R4 Bundle
          </CardTitle>
          <CardDescription>
            Your export is packaged as a FHIR R4 Bundle — a ZIP archive of JSON
            files you can import into any compatible health app.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {status === "generating" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Generating export…</span>
                <span className="font-medium tabular-nums text-foreground">
                  {progress}%
                </span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          {status === "ready" && (
            <div className="rounded-xl border border-success/25 bg-success/10 px-4 py-3 text-sm text-success">
              Your export is ready. The download link is valid for 7 days.
            </div>
          )}

          {status === "ready" ? (
            <Button onClick={handleDownload} className="gap-2">
              <Download className="size-4" /> Download export.zip
            </Button>
          ) : (
            <Button
              onClick={handleRequest}
              disabled={status === "generating"}
              className="gap-2"
            >
              <FileJson className="size-4" />
              {status === "generating" ? "Preparing…" : "Request export"}
            </Button>
          )}
        </CardContent>
      </Card>

      <div className="flex max-w-2xl items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        <p>
          The bundle follows the FHIR R4 standard so your data stays portable.
          For privacy, the download link expires after 7 days — request a fresh
          export anytime.
        </p>
      </div>
    </div>
  );
}
