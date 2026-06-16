"use client";

import { UserCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAccountStore } from "@/store/account";

export function SwitchViewButton({
  id,
  name,
  avatarUrl,
}: {
  id: string;
  name: string;
  avatarUrl: string;
}) {
  const setViewing = useAccountStore((state) => state.setViewing);

  function handleSwitch() {
    setViewing({ id, name, avatarUrl, isSelf: false });
    toast.success(`Now viewing ${name}'s record`);
  }

  return (
    <Button onClick={handleSwitch} className="gap-2">
      <UserCheck className="size-4" />
      Switch to this member&apos;s portal
    </Button>
  );
}
