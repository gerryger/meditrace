import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  Languages,
  Lock,
  MessageSquare,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";

const features = [
  {
    icon: FlaskConical,
    title: "Test results, explained",
    body: "View labs and imaging with trend charts and plain-language AI summaries.",
  },
  {
    icon: CalendarDays,
    title: "Appointments & video visits",
    body: "Book in a few taps, complete eCheck-in, and join secure video visits.",
  },
  {
    icon: MessageSquare,
    title: "Message your care team",
    body: "Thread-based secure messaging with your providers and pharmacy.",
  },
  {
    icon: Share2,
    title: "Share Everywhere",
    body: "Generate a temporary code so any provider can view your record — safely.",
  },
  {
    icon: Users,
    title: "Family & proxy access",
    body: "Manage care for children and loved ones from one trusted account.",
  },
  {
    icon: Languages,
    title: "Built for Southeast Asia",
    body: "Bahasa Indonesia and English, with WhatsApp notifications out of the box.",
  },
];

const steps = [
  {
    title: "Connect your records",
    body: "Link your hospitals and clinics through secure SMART on FHIR authorization.",
  },
  {
    title: "See everything in one place",
    body: "Results, medications, visits, and bills — organized and always up to date.",
  },
  {
    title: "Share on your terms",
    body: "Give providers temporary access with a code that expires automatically.",
  },
];

export default function LandingPage() {
  const t = useTranslations("landing");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--primary)/0.10),transparent)]"
        />
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="size-3.5" />
              {t("heroBadge")}
            </span>
            <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.07]">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {t("heroSubtitle")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/signup">
                  {t("heroCtaPrimary")} <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/how-it-works">{t("heroCtaSecondary")}</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-success" /> HIPAA-aware
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-4 text-success" /> Encrypted end-to-end
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-success" /> FHIR R4
              </span>
            </div>
          </div>

          {/* Hero preview */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/10 via-transparent to-success/10 blur-2xl"
            />
            <Card className="space-y-4 p-5 shadow-xl shadow-primary/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Good morning,</p>
                  <p className="font-heading text-lg font-semibold">Sari Wijaya</p>
                </div>
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Activity className="size-5" />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">Next appointment</p>
                  <p className="mt-1 text-sm font-semibold">Tomorrow · 9:30 AM</p>
                  <p className="text-xs text-muted-foreground">Dr. Amelia Tan</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">Blood pressure</p>
                  <p className="mt-1 text-sm font-semibold tabular-nums">122/78</p>
                  <p className="text-xs text-success">Normal range</p>
                </div>
              </div>
              <div className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Hemoglobin A1c</p>
                  <StatusBadge tone="success" dot>
                    Normal
                  </StatusBadge>
                </div>
                <div className="mt-3 flex items-end gap-1.5">
                  {[5.9, 5.7, 5.6, 5.5, 5.4].map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-primary/70"
                      style={{ height: `${(v - 5.2) * 60}px` }}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              {t("featuresTitle")}
            </h2>
            <p className="mt-3 text-muted-foreground">{t("featuresSubtitle")}</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card
                key={f.title}
                className="p-6 transition-shadow hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,hsl(var(--primary-foreground)/0.15),transparent)]"
          />
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary-foreground">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            {t("ctaSubtitle")}
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 gap-2">
            <Link href="/signup">
              {t("heroCtaPrimary")} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
