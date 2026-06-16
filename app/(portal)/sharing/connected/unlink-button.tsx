"use client";

import { Plus, Unlink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function LinkOrgButton() {
  return (
    <Button
      className="gap-1.5"
      onClick={() =>
        toast.success("Organization linked", {
          description: "We'll begin securely syncing records via SMART on FHIR.",
        })
      }
    >
      <Plus className="size-4" /> Link organization
    </Button>
  );
}

export function UnlinkButton({ orgName }: { orgName: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5"
      onClick={() =>
        toast("Organization unlinked", {
          description: `${orgName} no longer shares records with MediTrace.`,
        })
      }
    >
      <Unlink className="size-3.5" /> Unlink
    </Button>
  );
}
