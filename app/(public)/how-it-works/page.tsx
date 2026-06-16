import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Eye,
  FileCheck2,
  Link2,
  LayoutDashboard,
  PenLine,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "How it works",
};

const steps = [
  {
    icon: Link2,
    title: "Connect your records",
    body: "Link your hospitals and clinics through secure SMART on FHIR authorization. You sign in once at each organization, and MediTrace pulls in your history — no paperwork, no faxing.",
  },
  {
    icon: LayoutDashboard,
    title: "See everything in one place",
    body: "Results, medications, conditions, visits, and bills land in a single, organized record that stays up to date as new information arrives from each connected provider.",
  },
  {
    icon: Share2,
    title: "Share on your terms",
    body: "Need a new doctor to see your history? Generate a Share Everywhere code. It gives read-only access for a short window, then expires automatically — no account required on their end.",
  },
];

const shareSteps = [
  {
    icon: Eye,
    title: "Provider opens a link",
    body: "They visit a simple link with your one-time code — no login, no app to install.",
  },
  {
    icon: FileCheck2,
    title: "They see a read-only snapshot",
    body: "Allergies, active medications, active conditions, and recent vitals — view only.",
  },
  {
    icon: PenLine,
    title: "They can write back a note",
    body: "Providers can leave a note that flows straight to your care team.",
  },
  {
    icon: Clock,
    title: "The code expires",
    body: "Access ends automatically when the code expires, or the moment you revoke it.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Share2 className="size-3.5" />
            How it works
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Connect once. See everything. Share securely.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            MediTrace gathers your records from every clinic into one place — then puts
            you in control of exactly who can see them.
          </p>
        </div>
      </section>

      {/* Numbered steps */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground tabular-nums">
                  {index + 1}
                </span>
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-5" />
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Share Everywhere explainer */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                <Share2 className="size-4" /> Share Everywhere
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
                A safer way to share your record
              </h2>
              <p className="mt-3 text-muted-foreground">
                When you see a new provider, you don't have to start from scratch.
                Generate a temporary code, and they can pull up a focused, read-only
                snapshot of what matters most — your allergies, current medications,
                active conditions, and latest vitals.
              </p>
              <p className="mt-3 text-muted-foreground">
                There's no account for them to create and nothing left behind. When the
                code expires or you revoke it, the door closes.
              </p>
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
                <span>
                  Read-only by default. Providers can leave a note, but they can never
                  edit your record.
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {shareSteps.map((step) => (
                <Card key={step.title} className="p-5">
                  <CardContent className="p-0">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <step.icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{step.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,hsl(var(--primary-foreground)/0.15),transparent)]"
          />
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary-foreground">
            Get your whole story in one place
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            It takes minutes to connect your first organization and start sharing
            securely.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 gap-2">
            <Link href="/signup">
              Get started free <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
