import Link from "next/link";
import { ArrowRight, Building2, Download, FileText, Share2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

const features = [
  {
    title: "Share Everywhere",
    description: "Generate a temporary code for any provider.",
    href: "/sharing/share-everywhere",
    icon: Share2,
  },
  {
    title: "Connected organizations",
    description: "Hospitals & clinics linked to your record.",
    href: "/sharing/connected",
    icon: Building2,
  },
  {
    title: "Request a copy",
    description: "Get a formal PDF of your record.",
    href: "/sharing/request-copy",
    icon: FileText,
  },
  {
    title: "Export your data",
    description: "Download a computer-readable FHIR bundle.",
    href: "/sharing/export",
    icon: Download,
  },
];

export default function SharingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Record Sharing"
        description="Control who can see your health record and take your data with you."
        icon={Share2}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="group flex h-full items-start gap-4 p-6 transition-shadow hover:shadow-md">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
              <ArrowRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
