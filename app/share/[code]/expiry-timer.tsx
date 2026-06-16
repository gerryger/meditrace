"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function format(totalSeconds: number) {
  const clamped = Math.max(0, totalSeconds);
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return [hours, minutes, seconds]
    .map((n) => n.toString().padStart(2, "0"))
    .join(":");
}

// Counts down from a fixed duration so the shared snapshot always shows a
// sensible "time remaining" regardless of the viewer's clock.
export function ExpiryTimer({ initialSeconds = 83642 }: { initialSeconds?: number }) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const expired = remaining <= 0;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
      <Clock className="size-3.5" />
      {expired ? (
        <span className="text-destructive">Link expired</span>
      ) : (
        <>
          Expires in{" "}
          <span className="tabular-nums text-foreground">{format(remaining)}</span>
        </>
      )}
    </span>
  );
}
