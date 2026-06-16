import { Settings } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { patient } from "@/lib/dummy-data";
import { initials } from "@/lib/format";
import { ProfileTabs } from "./profile-tabs";
import { SaveButton } from "./save-button";

export default function ProfilePage() {
  const fullName = `${patient.firstName} ${patient.lastName}`;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        description="Manage your personal information and account preferences."
        icon={Settings}
      />
      <ProfileTabs />

      <Card className="rounded-xl">
        <CardHeader>
          <CardTitle className="font-heading text-base">Personal information</CardTitle>
          <CardDescription>
            Keep your contact details up to date so your care team can reach you. Official
            records are maintained by your clinic.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={patient.avatarUrl} alt={fullName} />
              <AvatarFallback className="text-base font-medium">
                {initials(fullName)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-0.5">
              <p className="font-medium">{fullName}</p>
              <p className="text-sm text-muted-foreground tabular-nums">
                MRN {patient.mrn}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input id="firstName" name="firstName" defaultValue={patient.firstName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last name</Label>
              <Input id="lastName" name="lastName" defaultValue={patient.lastName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of birth</Label>
              <Input id="dob" name="dob" type="date" defaultValue={patient.dob} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Input id="gender" name="gender" defaultValue={patient.gender} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" defaultValue={patient.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" defaultValue={patient.phone} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                name="address"
                rows={2}
                defaultValue={patient.address}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t border-border pt-6">
          <SaveButton message="Profile updated" />
        </CardFooter>
      </Card>
    </div>
  );
}
