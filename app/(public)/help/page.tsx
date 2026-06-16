import Link from "next/link";
import { ArrowRight, LifeBuoy, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = {
  title: "Help",
};

const faqs = [
  {
    question: "How do I view my test results?",
    answer:
      "Open Health Record → Test Results from your dashboard. Each result shows its reference range, a trend chart over time, and a plain-language summary. Results are typically available within 24 hours of your sample being processed.",
  },
  {
    question: "How do I share my record with a new doctor?",
    answer:
      "Go to Record Sharing → Share Everywhere and generate a temporary code. Give the code (or link) to your provider — they'll see a read-only snapshot of your allergies, medications, conditions, and recent vitals. No account is required on their end, and the code expires automatically.",
  },
  {
    question: "Is my health data secure?",
    answer:
      "Yes. Your data is encrypted in transit and at rest, sign-in is handled securely by Keycloak, and we follow HIPAA-aware practices. You control which organizations are connected and can revoke any share code at any time.",
  },
  {
    question: "How do I add a family member?",
    answer:
      "Visit the Family section and send an invitation. You can grant full access, appointments-only access, or manage care for a minor child. Each person's access level is shown clearly and can be changed whenever you like.",
  },
  {
    question: "How do I message my care team?",
    answer:
      "Open Messages and start a new thread or reply to an existing one. Messages are routed to the right department — like Endocrinology or Pharmacy — and are usually reviewed within two business days.",
  },
  {
    question: "How do I change the language?",
    answer:
      "MediTrace supports English and Bahasa Indonesia. Switch languages from the menu in the top navigation or from Profile & Settings — your choice applies across the whole portal.",
  },
  {
    question: "How do prescription refills work?",
    answer:
      "From Health Record → Medications, select an active medication and choose Request refill. Your request is sent to your care team or pharmacy, and you'll get a notification once it's approved and ready for pickup.",
  },
  {
    question: "How do video visits work?",
    answer:
      "When you book a video visit, it appears in your Appointments with a join button. Complete eCheck-in beforehand, then join the secure call directly from the portal at your scheduled time — no extra app to download.",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      {/* Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <LifeBuoy className="size-3.5" />
          Help center
        </span>
        <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          How can we help?
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Answers to the questions patients ask us most. Can't find what you need? Reach
          out — we're happy to help.
        </p>
      </div>

      {/* Contact support */}
      <Card className="mt-10">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MessageSquare className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-lg font-semibold">Contact support</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Our team responds within one business day at{" "}
                <span className="font-medium text-foreground">support@meditrace.app</span>
                .
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="gap-2 sm:shrink-0">
            <a href="mailto:support@meditrace.app">
              <Mail className="size-4" /> Email us
            </a>
          </Button>
        </CardContent>
      </Card>

      {/* FAQ */}
      <div className="mt-12">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-4">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="font-heading text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Footer CTA */}
      <div className="mt-12 rounded-2xl border border-border bg-muted/40 p-6 text-center">
        <h2 className="font-heading text-xl font-semibold">Still have questions?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Create an account to explore the portal, or learn more about how MediTrace
          works.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="gap-2">
            <Link href="/signup">
              Get started free <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/how-it-works">See how it works</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
