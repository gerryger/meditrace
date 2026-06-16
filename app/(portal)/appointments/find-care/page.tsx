"use client";

import { toast } from "sonner";
import { Clock, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge, type Tone } from "@/components/shared/status-badge";

type FacilityType = "Urgent Care" | "ER" | "Clinic";

const typeTone: Record<FacilityType, Tone> = {
  ER: "danger",
  "Urgent Care": "warning",
  Clinic: "info",
};

const facilities: {
  id: string;
  name: string;
  type: FacilityType;
  distanceKm: number;
  open: boolean;
  hours: string;
  address: string;
}[] = [
  {
    id: "fac-001",
    name: "MediTrace Urgent Care Kemang",
    type: "Urgent Care",
    distanceKm: 1.2,
    open: true,
    hours: "Open until 10:00 PM",
    address: "Jl. Kemang Raya No. 30, Jakarta Selatan",
  },
  {
    id: "fac-002",
    name: "RS Pondok Indah — Emergency",
    type: "ER",
    distanceKm: 3.4,
    open: true,
    hours: "Open 24 hours",
    address: "Jl. Metro Duta Kav. UE, Jakarta Selatan",
  },
  {
    id: "fac-003",
    name: "Siloam Hospitals TB Simatupang",
    type: "ER",
    distanceKm: 5.1,
    open: true,
    hours: "Open 24 hours",
    address: "Jl. RA Kartini No. 8, Jakarta Selatan",
  },
  {
    id: "fac-004",
    name: "Klinik Pratama Kebayoran",
    type: "Clinic",
    distanceKm: 2.0,
    open: false,
    hours: "Opens 8:00 AM",
    address: "Jl. Kebayoran Baru No. 12, Jakarta Selatan",
  },
  {
    id: "fac-005",
    name: "Puskesmas Kebayoran Lama",
    type: "Clinic",
    distanceKm: 2.8,
    open: true,
    hours: "Open until 6:00 PM",
    address: "Jl. Ciledug Raya No. 5, Jakarta Selatan",
  },
];

export default function FindCarePage() {
  function handleDirections(name: string) {
    toast("Opening directions", { description: name });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Find Care"
        description="Locate the nearest urgent care, emergency room, or clinic when you need care now."
        icon={MapPin}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Map panel */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted text-center lg:aspect-auto lg:h-[28rem]">
            <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin className="size-7" />
            </span>
            <div className="space-y-1">
              <p className="font-heading text-base font-semibold">Map view</p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Showing care options near Jl. Kemang Raya, Jakarta Selatan.
              </p>
            </div>
          </div>
        </div>

        {/* Facility list */}
        <div className="space-y-3">
          {facilities.map((facility) => (
            <Card key={facility.id}>
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading font-medium text-foreground">{facility.name}</h3>
                    <StatusBadge tone={typeTone[facility.type]}>{facility.type}</StatusBadge>
                    <StatusBadge tone={facility.open ? "success" : "neutral"} dot>
                      {facility.open ? "Open" : "Closed"}
                    </StatusBadge>
                  </div>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="size-3.5" />
                    {facility.hours}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {facility.address}
                  </p>
                  <p className="text-sm font-medium tabular-nums text-foreground">
                    {facility.distanceKm.toFixed(1)} km away
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0 gap-1.5"
                  onClick={() => handleDirections(facility.name)}
                >
                  <Navigation className="size-4" />
                  Get directions
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
