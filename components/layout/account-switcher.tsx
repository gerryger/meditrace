"use client";

import { Check, ChevronsUpDown, UserCog } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { accountOptions, useAccountStore } from "@/store/account";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export function AccountSwitcher() {
  const viewing = useAccountStore((s) => s.viewing);
  const setViewing = useAccountStore((s) => s.setViewing);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 max-w-[220px] justify-start gap-2 px-2.5"
        >
          <Avatar className="size-6">
            <AvatarImage src={viewing.avatarUrl} alt="" />
            <AvatarFallback className="text-[0.65rem]">
              {initials(viewing.name)}
            </AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-col items-start leading-tight">
            <span className="truncate text-sm font-medium">{viewing.name}</span>
            {!viewing.isSelf && (
              <span className="text-[0.7rem] text-warning">Proxy view</span>
            )}
          </span>
          <ChevronsUpDown className="ml-auto size-4 shrink-0 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          <UserCog className="size-3.5" />
          Viewing record for
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {accountOptions.map((account) => (
          <DropdownMenuItem
            key={account.id}
            onClick={() => setViewing(account)}
            className="gap-2"
          >
            <Avatar className="size-7">
              <AvatarImage src={account.avatarUrl} alt="" />
              <AvatarFallback className="text-[0.7rem]">
                {initials(account.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{account.name}</span>
              <span className="text-xs text-muted-foreground">
                {account.isSelf ? "You" : "Family member"}
              </span>
            </div>
            <Check
              className={cn(
                "ml-auto size-4 text-primary",
                viewing.id === account.id ? "opacity-100" : "opacity-0",
              )}
            />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
