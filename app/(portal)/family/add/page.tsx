"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ShieldCheck, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";

export default function AddFamilyMemberPage() {
  const [relationship, setRelationship] = useState("");
  const [accessLevel, setAccessLevel] = useState("");

  const isMinor = relationship === "Child";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success(isMinor ? "Dependent added" : "Invitation sent");
  }

  return (
    <div className="space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2 w-fit gap-1 text-muted-foreground"
      >
        <Link href="/family">
          <ArrowLeft className="size-4" /> Back to Family
        </Link>
      </Button>

      <PageHeader
        title="Add family member"
        description="Invite an adult proxy or add a dependent child to your account."
        icon={UserPlus}
      />

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-base">Member details</CardTitle>
            <CardDescription>
              Minors are automatically granted full proxy to their guardian.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                name="fullName"
                placeholder="e.g. Budi Wijaya"
                autoComplete="name"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="relationship">Relationship</Label>
                <Select value={relationship} onValueChange={setRelationship}>
                  <SelectTrigger id="relationship">
                    <SelectValue placeholder="Select relationship" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Spouse">Spouse</SelectItem>
                    <SelectItem value="Child">Child</SelectItem>
                    <SelectItem value="Parent">Parent</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of birth</Label>
                <Input id="dob" name="dob" type="date" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email{" "}
                <span className="font-normal text-muted-foreground">
                  {isMinor ? "(optional for minors)" : "(for adult proxy invite)"}
                </span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accessLevel">Access level</Label>
              <Select value={accessLevel} onValueChange={setAccessLevel}>
                <SelectTrigger id="accessLevel">
                  <SelectValue placeholder="Select access level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full access</SelectItem>
                  <SelectItem value="read-only">Read-only</SelectItem>
                  <SelectItem value="appointments-only">Appointments only</SelectItem>
                </SelectContent>
              </Select>
              {isMinor && (
                <p className="text-xs text-muted-foreground">
                  Children are auto-granted full proxy to the guardian regardless of
                  this selection.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex items-start gap-2 rounded-xl border border-info/25 bg-info/10 px-4 py-3 text-sm">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-info" />
          <span className="text-muted-foreground">
            You&apos;ll be asked to verify with MFA to grant proxy access.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit">
            <UserPlus className="size-4" /> Send invitation
          </Button>
          <Button asChild variant="ghost">
            <Link href="/family">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
