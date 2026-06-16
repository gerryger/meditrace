"use client";

import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function RefillButton({ medicationName }: { medicationName?: string }) {
  return (
    <Button
      size="sm"
      variant="outline"
      className="gap-1.5"
      onClick={() => toast.success("Refill request sent to your care team")}
    >
      <RefreshCw className="size-3.5" />
      Request refill
      {medicationName ? <span className="sr-only"> for {medicationName}</span> : null}
    </Button>
  );
}
