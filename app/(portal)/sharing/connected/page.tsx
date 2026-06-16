import Link from "next/link";
import { ArrowLeft, Building2, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { connectedOrgs } from "@/lib/dummy-data";
import { formatDate } from "@/lib/format";
import type { ConnectedOrg } from "@/lib/types";
import { LinkOrgButton, UnlinkButton } from "./unlink-button";

function orgTone(status: ConnectedOrg["status"]): Tone {
  switch (status) {
    case "connected":
      return "success";
    case "syncing":
      return "info";
    case "error":
      return "danger";
    default:
      return "neutral";
  }
}

export default function ConnectedOrgsPage() {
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
        title="Connected Organizations"
        description="Hospitals and clinics linked to your MediTrace record via SMART on FHIR / OAuth2."
        icon={Building2}
      >
        <LinkOrgButton />
      </PageHeader>

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {connectedOrgs.map((org) => (
            <div
              key={org.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Building2 className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-foreground">{org.name}</p>
                    <StatusBadge tone={orgTone(org.status)} dot className="capitalize">
                      {org.status}
                    </StatusBadge>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" /> {org.location}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Linked {formatDate(org.linkedAt)} ·{" "}
                    <span className="tabular-nums">{org.recordCount}</span> records
                    shared
                  </p>
                </div>
              </div>
              <div className="sm:pl-4">
                <UnlinkButton orgName={org.name} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <p>
          Connections use{" "}
          <span className="font-medium text-foreground">SMART on FHIR</span> with{" "}
          <span className="font-medium text-foreground">OAuth2</span>. MediTrace
          never stores another organization&apos;s credentials — you can revoke
          access at any time.
        </p>
      </div>
    </div>
  );
}
