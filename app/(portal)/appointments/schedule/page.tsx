"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const reasons = [
  "Follow-up visit",
  "New symptom or concern",
  "Annual physical / check-up",
  "Medication review",
  "Lab results discussion",
];

const specialties = [
  "Internal Medicine",
  "Endocrinology",
  "Dermatology",
  "Nutrition",
  "Cardiology",
];

const providers = [
  { name: "Dr. Amelia Tan", focus: "Endocrinology · Internal Medicine" },
  { name: "Dr. Rudi Hartono", focus: "Internal Medicine" },
  { name: "Dr. Rina Kusuma", focus: "Dermatology" },
  { name: "Maya Putri, RD", focus: "Nutrition" },
];

const slots = [
  "Mon, Jun 22 · 9:00 AM",
  "Mon, Jun 22 · 11:30 AM",
  "Tue, Jun 23 · 2:00 PM",
  "Wed, Jun 24 · 10:15 AM",
  "Thu, Jun 25 · 4:30 PM",
  "Fri, Jun 26 · 8:45 AM",
];

const steps = [
  { n: 1, label: "Visit details" },
  { n: 2, label: "Pre-visit" },
  { n: 3, label: "Confirm" },
];

function ToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-label={label}
      />
    </div>
  );
}

export default function ScheduleAppointmentPage() {
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [provider, setProvider] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [insuranceConfirmed, setInsuranceConfirmed] = useState(false);
  const [shareRecords, setShareRecords] = useState(true);

  const ready = Boolean(reason && specialty && provider);

  function reset() {
    setStep(1);
    setReason("");
    setSpecialty("");
    setProvider("");
    setSelectedSlot("");
    setSymptoms("");
    setInsuranceConfirmed(false);
    setShareRecords(true);
  }

  function handleAddToCalendar() {
    toast("Calendar event ready", {
      description: "An .ics file would download in a real app.",
    });
  }

  function handleConfirm() {
    toast.success("Appointment booked", {
      description: `${provider} · ${selectedSlot}`,
    });
    reset();
  }

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1 text-muted-foreground">
          <Link href="/appointments">
            <ArrowLeft className="size-4" />
            Back to appointments
          </Link>
        </Button>
      </div>

      <div className="flex items-start gap-3">
        <span className="mt-0.5 hidden size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
          <CalendarPlus className="size-5" />
        </span>
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Schedule an appointment
          </h1>
          <p className="text-sm text-muted-foreground">
            Three quick steps to book your next visit.
          </p>
        </div>
      </div>

      {/* Stepper */}
      <div className="space-y-3">
        <div className="flex items-center">
          {steps.map((s, i) => (
            <Fragment key={s.n}>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                    step >= s.n
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {step > s.n ? <Check className="size-4" /> : s.n}
                </span>
                <span
                  className={cn(
                    "hidden text-sm font-medium sm:inline",
                    step >= s.n ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span className="mx-3 h-px flex-1 bg-border" />
              )}
            </Fragment>
          ))}
        </div>
        <Progress value={(step / steps.length) * 100} />
      </div>

      <Card>
        {step === 1 && (
          <>
            <CardHeader>
              <CardTitle className="font-heading text-base">Visit details</CardTitle>
              <CardDescription>
                Tell us why you&apos;re coming in and pick a time that works.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for visit</Label>
                  <Select value={reason} onValueChange={setReason}>
                    <SelectTrigger id="reason">
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      {reasons.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty">Specialty</Label>
                  <Select value={specialty} onValueChange={setSpecialty}>
                    <SelectTrigger id="specialty">
                      <SelectValue placeholder="Select a specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="provider">Provider</Label>
                  <Select value={provider} onValueChange={setProvider}>
                    <SelectTrigger id="provider">
                      <SelectValue placeholder="Select a provider" />
                    </SelectTrigger>
                    <SelectContent>
                      {providers.map((p) => (
                        <SelectItem key={p.name} value={p.name}>
                          {p.name} — {p.focus}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-medium">Available times</h3>
                  {!ready && (
                    <span className="text-xs text-muted-foreground">
                      Choose a reason, specialty &amp; provider first
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slots.map((s) => (
                    <Button
                      key={s}
                      type="button"
                      variant={selectedSlot === s ? "default" : "outline"}
                      disabled={!ready}
                      onClick={() => {
                        setSelectedSlot(s);
                        setStep(2);
                      }}
                      className="justify-start gap-2"
                    >
                      <Clock className="size-4" />
                      {s}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Button asChild variant="ghost">
                  <Link href="/appointments">Cancel</Link>
                </Button>
                <Button
                  disabled={!selectedSlot}
                  onClick={() => setStep(2)}
                  className="gap-1"
                >
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {step === 2 && (
          <>
            <CardHeader>
              <CardTitle className="font-heading text-base">Pre-visit questionnaire</CardTitle>
              <CardDescription>
                Help your provider prepare for your visit.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Describe your symptoms or reason in detail</Label>
                <Textarea
                  id="symptoms"
                  rows={4}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. Occasional dizziness over the past two weeks, usually in the morning…"
                />
                <p className="text-xs text-muted-foreground">
                  Optional — but the more detail, the better.
                </p>
              </div>

              <div className="space-y-4 rounded-xl border border-border p-4">
                <ToggleRow
                  label="My insurance on file is current"
                  description="We'll verify coverage before your visit."
                  checked={insuranceConfirmed}
                  onCheckedChange={setInsuranceConfirmed}
                />
                <Separator />
                <ToggleRow
                  label="Share recent vitals & medications"
                  description="Give your provider access to your latest records for this visit."
                  checked={shareRecords}
                  onCheckedChange={setShareRecords}
                />
              </div>

              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={() => setStep(1)} className="gap-1">
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="gap-1">
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {step === 3 && (
          <>
            <CardHeader>
              <CardTitle className="font-heading text-base">Review &amp; confirm</CardTitle>
              <CardDescription>
                Please confirm the details below before booking.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <dl className="divide-y divide-border rounded-xl border border-border">
                {[
                  { term: "Reason", detail: reason || "—" },
                  { term: "Specialty", detail: specialty || "—" },
                  { term: "Provider", detail: provider || "—" },
                  { term: "Date & time", detail: selectedSlot || "—" },
                  { term: "Symptoms", detail: symptoms || "Not provided" },
                  {
                    term: "Insurance",
                    detail: insuranceConfirmed ? "Confirmed current" : "Not confirmed",
                  },
                ].map((row) => (
                  <div
                    key={row.term}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="text-sm text-muted-foreground">{row.term}</dt>
                    <dd className="text-sm font-medium text-foreground sm:text-right">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <Button
                variant="outline"
                onClick={handleAddToCalendar}
                className="w-full gap-2 sm:w-auto"
              >
                <Download className="size-4" />
                Add to calendar (.ics)
              </Button>

              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={() => setStep(2)} className="gap-1">
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
                <Button onClick={handleConfirm} className="gap-2">
                  <CheckCircle2 className="size-4" />
                  Confirm booking
                </Button>
              </div>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
