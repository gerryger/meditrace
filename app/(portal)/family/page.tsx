import Link from "next/link";
import { ChevronRight, ShieldCheck, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";
import { familyMembers } from "@/lib/dummy-data";
import { initials } from "@/lib/format";
import type { ProxyAccess } from "@/lib/types";

const accessMeta: Record<ProxyAccess, { label: string; tone: Tone }> = {
  full: { label: "Full access", tone: "primary" },
  "read-only": { label: "Read-only", tone: "neutral" },
  "appointments-only": { label: "Appointments only", tone: "info" },
};

export default function FamilyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Family"
        description="Manage proxy access for the people you care for and switch into their portal when granted."
        icon={Users}
      >
        <Button asChild>
          <Link href="/family/add">
            <UserPlus className="size-4" /> Add family member
          </Link>
        </Button>
      </PageHeader>

      <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>
          Proxy access is granted with consent and every view of a linked record
          is recorded in an access audit log.
        </span>
      </div>

      <div className="grid gap-3">
        {familyMembers.map((member) => {
          const meta = accessMeta[member.accessLevel];
          return (
            <Link
              key={member.id}
              href={`/family/${member.id}`}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
            >
              <Avatar className="size-12">
                <AvatarImage src={member.avatarUrl} alt={member.name} />
                <AvatarFallback>{initials(member.name)}</AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-foreground">{member.name}</p>
                  {member.isMinor && <StatusBadge tone="warning">Minor</StatusBadge>}
                </div>
                <p className="truncate text-sm text-muted-foreground">
                  {member.relationship} · <span className="tabular-nums">{member.age}</span> yrs
                </p>
                {member.isMinor && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Auto-granted full proxy
                  </p>
                )}
              </div>

              <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
