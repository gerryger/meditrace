"use client";

import { UserCog, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAccountStore } from "@/store/account";

export function ProxyBanner() {
  const viewing = useAccountStore((s) => s.viewing);
  const reset = useAccountStore((s) => s.reset);

  if (viewing.isSelf) return null;

  return (
    <div className="border-b border-warning/30 bg-warning/10 px-4 py-2 sm:px-6">
      <div className="mx-auto flex max-w-[1280px] items-center gap-2 text-sm">
        <UserCog className="size-4 shrink-0 text-warning" />
        <span className="text-foreground">
          You are viewing <strong>{viewing.name}</strong>&apos;s record via proxy access.
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto h-7 gap-1"
          onClick={reset}
        >
          Exit <X className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
