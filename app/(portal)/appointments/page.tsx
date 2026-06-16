import Link from "next/link";
import { CalendarDays, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { AppointmentsTabs } from "./appointments-tabs";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        description="Review upcoming and past visits, check in, or schedule a new appointment."
        icon={CalendarDays}
      >
        <Button asChild>
          <Link href="/appointments/schedule">
            <CalendarPlus className="size-4" />
            Schedule appointment
          </Link>
        </Button>
      </PageHeader>

      <AppointmentsTabs />
    </div>
  );
}
