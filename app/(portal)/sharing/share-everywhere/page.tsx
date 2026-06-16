"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Ban,
  Clock,
  Copy,
  Eye,
  RefreshCw,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/page-header";
import { shareCodes } from "@/lib/dummy-data";

const shareCode = shareCodes[0];

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(
    { length: 6 },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("");
}

function formatRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds]
    .map((n) => n.toString().padStart(2, "0"))
    .join(":");
}

export default function ShareEverywherePage() {
  const [code, setCode] = useState(shareCode.code);
  const [remaining, setRemaining] = useState<string | null>(null);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const expiresAt = new Date(shareCode.expiresAt).getTime();

    const tick = () => {
      const diff = expiresAt - Date.now();
      setRemaining(formatRemaining(diff));
      setExpired(diff <= 0);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code).catch(() => {});
    toast.success("Code copied to clipboard");
  };

  const handleGenerate = () => {
    setCode(randomCode());
    toast.success("New code generated — the previous one is no longer valid");
  };

  const handleRevoke = () => {
    toast("Share code revoked", {
      description: "Providers can no longer access your record with this code.",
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
        title="Share Everywhere"
        description="Give any provider one-time, read-only access to your record — no account required."
        icon={Share2}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Code card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-heading text-base">
              Your share code
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-4 rounded-xl bg-muted/40 px-6 py-8">
              <div
                className="font-heading text-4xl font-semibold tracking-[0.3em] tabular-nums text-foreground sm:text-5xl"
                aria-label={`Share code ${code.split("").join(" ")}`}
              >
                {code}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4" />
                {remaining === null ? (
                  <span>Calculating…</span>
                ) : expired ? (
                  <span className="font-medium text-destructive">Expired</span>
                ) : (
                  <span>
                    Expires in{" "}
                    <span className="font-medium tabular-nums text-foreground">
                      {remaining}
                    </span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button onClick={handleCopy} className="gap-2">
                <Copy className="size-4" /> Copy code
              </Button>
              <Button onClick={handleGenerate} variant="outline" className="gap-2">
                <RefreshCw className="size-4" /> Generate new code
              </Button>
              <Button onClick={handleRevoke} variant="destructive" className="gap-2">
                <Ban className="size-4" /> Revoke
              </Button>
            </div>

            <Separator />

            <div className="flex items-center gap-3 rounded-lg bg-muted/40 px-4 py-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Eye className="size-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Accessed {shareCode.accessedCount}{" "}
                  {shareCode.accessedCount === 1 ? "time" : "times"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Since this code was generated.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* How it works */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">How it works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <ol className="space-y-4">
              {[
                {
                  title: "Provider opens the link",
                  body: (
                    <>
                      They visit{" "}
                      <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                        meditrace.app/share/{code}
                      </span>{" "}
                      — no login needed.
                    </>
                  ),
                },
                {
                  title: "They see a read-only summary",
                  body: "Your allergies, medications, conditions, and recent vitals.",
                },
                {
                  title: "They can leave a note",
                  body: "Providers can add a note that flows back to your care team.",
                },
                {
                  title: "Access ends automatically",
                  body: "The code stops working once it expires or you revoke it.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{step.title}</p>
                    <p className="mt-0.5">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
