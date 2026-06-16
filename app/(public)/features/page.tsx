import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRight,
  Bell,
  CalendarDays,
  CreditCard,
  FileText,
  FlaskConical,
  HeartPulse,
  MessageSquare,
  Pill,
  Share2,
  ShieldAlert,
  Sparkles,
  Syringe,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Features",
};

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

type FeatureGroup = {
  eyebrow: string;
  title: string;
  description: string;
  features: Feature[];
};

const groups: FeatureGroup[] = [
  {
    eyebrow: "Your health record",
    title: "Everything in your chart, organized and clear",
    description:
      "Labs, imaging, medications, and history — gathered from every clinic into one calm, readable place.",
    features: [
      {
        icon: FlaskConical,
        title: "Results & imaging",
        body: "View labs and imaging with reference ranges, trend charts, and plain-language context.",
      },
      {
        icon: Pill,
        title: "Medications",
        body: "Track active and past prescriptions, doses, refills remaining, and interaction warnings.",
      },
      {
        icon: ShieldAlert,
        title: "Allergies",
        body: "Keep drug, food, and environmental allergies front and center for every provider.",
      },
      {
        icon: Syringe,
        title: "Immunizations",
        body: "A complete vaccine history with what's completed and what's coming due.",
      },
      {
        icon: HeartPulse,
        title: "Conditions",
        body: "Your active and resolved diagnoses with ICD-10 codes and managing providers.",
      },
      {
        icon: Activity,
        title: "Vitals",
        body: "Blood pressure, weight, BMI, and heart rate tracked over time at a glance.",
      },
      {
        icon: FileText,
        title: "Documents",
        body: "Download visit summaries, lab reports, and a full copy of your record as a PDF.",
      },
    ],
  },
  {
    eyebrow: "Care & connection",
    title: "Stay connected to your care team",
    description:
      "Book visits, join video appointments, and message providers — without the phone tag.",
    features: [
      {
        icon: CalendarDays,
        title: "Appointments",
        body: "Browse availability, book in a few taps, and complete eCheck-in before you arrive.",
      },
      {
        icon: Video,
        title: "Video visits",
        body: "Join secure telehealth appointments right from the portal, no extra apps required.",
      },
      {
        icon: MessageSquare,
        title: "Secure messaging",
        body: "Thread-based conversations with your providers and pharmacy, with read receipts.",
      },
      {
        icon: CreditCard,
        title: "Billing",
        body: "Review itemized statements, see insurance breakdowns, and pay your balance online.",
      },
      {
        icon: Users,
        title: "Family & proxy access",
        body: "Manage care for children and loved ones with the right level of access for each person.",
      },
      {
        icon: Bell,
        title: "Notifications",
        body: "Get reminders by email, push, and WhatsApp — so nothing important slips by.",
      },
    ],
  },
  {
    eyebrow: "Sharing & ownership",
    title: "Share your record on your terms",
    description:
      "You decide who sees what, and for how long. Bring your full history to any new provider.",
    features: [
      {
        icon: Share2,
        title: "Share Everywhere",
        body: "Generate a temporary code so any provider can view a read-only snapshot — then it expires.",
      },
      {
        icon: HeartPulse,
        title: "Connected organizations",
        body: "Link hospitals and clinics via SMART on FHIR and keep records in sync automatically.",
      },
      {
        icon: FileText,
        title: "PDF copy",
        body: "Export a clean, printable copy of your health record whenever you need one.",
      },
      {
        icon: ArrowRight,
        title: "FHIR export",
        body: "Download your data as standards-based HL7 FHIR R4 resources you fully own.",
      },
    ],
  },
];

const aiFeatures: Feature[] = [
  {
    icon: FlaskConical,
    title: "Plain-language results",
    body: "AI translates lab values into clear, reassuring explanations you can actually understand.",
  },
  {
    icon: MessageSquare,
    title: "Message draft assist",
    body: "Get help writing a clear message to your care team — you stay in control of every word.",
  },
  {
    icon: Sparkles,
    title: "Health summary",
    body: "A concise, up-to-date overview of your conditions, medications, and recent activity.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" />
            Features
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Everything your health needs, in one calm place
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            From your first lab result to your next video visit, MediTrace brings your
            records, your care team, and your family together — securely.
          </p>
        </div>
      </section>

      {/* Feature groups */}
      {groups.map((group, index) => (
        <section
          key={group.title}
          className={index % 2 === 1 ? "border-y border-border bg-muted/30" : ""}
        >
          <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                {group.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
                {group.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{group.description}</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.features.map((feature) => (
                <Card
                  key={feature.title}
                  className="p-6 transition-shadow hover:shadow-md"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{feature.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* AI enhancements */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
            <Sparkles className="size-4" /> AI enhancements
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
            Thoughtful AI that helps you understand
          </h2>
          <p className="mt-3 text-muted-foreground">
            Optional, transparent assistance — never a replacement for your clinician's
            advice.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((feature) => (
            <Card
              key={feature.title}
              className="border-primary/15 bg-primary/[0.03] p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{feature.body}</p>
            </Card>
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
            Ready to bring your health together?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Create your free account and connect your first organization in minutes.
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
