import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Heart,
  Languages,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "About",
};

const values = [
  {
    icon: Heart,
    title: "Calm by design",
    body: "Health information is stressful enough. We design for clarity and reassurance, never clutter.",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA-aware",
    body: "Privacy and security are built in from the start, with practices aligned to HIPAA standards.",
  },
  {
    icon: Globe2,
    title: "FHIR-aligned",
    body: "Your data follows open HL7 FHIR standards, so it's portable and truly yours.",
  },
  {
    icon: Languages,
    title: "Built for the region",
    body: "Bahasa Indonesia and English, Rupiah billing, and WhatsApp notifications out of the box.",
  },
];

const standards = [
  "HL7 FHIR R4",
  "SMART on FHIR",
  "ICD-10",
  "LOINC",
  "RxNorm",
  "SNOMED CT",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / mission */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" />
            Our mission
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            All of your health, in one calm place.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            MediTrace exists to give people a clear, trustworthy view of their own
            health — and the confidence that comes with it.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Most people's health records are scattered across hospitals, clinics, and
            labs — locked in systems that rarely talk to each other. When it matters
            most, the full picture is hard to find.
          </p>
          <p>
            We started MediTrace to change that. By connecting to providers through open
            standards, we bring results, medications, conditions, and visits together
            into a single record that's calm to read and simple to share.
          </p>
          <p>
            We're <span className="font-medium text-foreground">Southeast-Asia-first</span>,
            beginning in Indonesia, because the people here deserve modern, respectful
            health technology designed for their languages, providers, and everyday life
            — not adapted as an afterthought.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              What we value
            </h2>
            <p className="mt-3 text-muted-foreground">
              The principles behind every decision we make.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((value) => (
              <Card key={value.title} className="p-6">
                <CardContent className="flex items-start gap-4 p-0">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <value.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{value.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{value.body}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
            <Lock className="size-4" /> Built on trusted standards
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
            Open, interoperable, and yours
          </h2>
          <p className="mt-3 text-muted-foreground">
            MediTrace speaks the same language as the healthcare systems you already
            use, so your data stays portable and accurate.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {standards.map((standard) => (
            <span
              key={standard}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
            >
              <ShieldCheck className="size-4 text-success" />
              {standard}
            </span>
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
            Join us on the journey
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Create your free account and experience health records the way they should
            be.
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
