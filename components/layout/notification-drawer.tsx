"use client";

import { useState } from "react";
import {
  Bell,
  CalendarDays,
  CreditCard,
  FlaskConical,
  MessageSquare,
  Pill,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { notifications } from "@/lib/dummy-data";
import { relativeTime } from "@/lib/format";
import type { NotificationType } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconFor: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  result: FlaskConical,
  appointment: CalendarDays,
  message: MessageSquare,
  billing: CreditCard,
  prescription: Pill,
  sharing: Share2,
};

const toneFor: Record<NotificationType, string> = {
  result: "bg-success/10 text-success",
  appointment: "bg-info/10 text-info",
  message: "bg-primary/10 text-primary",
  billing: "bg-warning/10 text-warning",
  prescription: "bg-success/10 text-success",
  sharing: "bg-primary/10 text-primary",
};

export function NotificationDrawer() {
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
          className="relative"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[0.6rem] font-semibold text-destructive-foreground tabular-nums">
              {unread}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-4 text-left">
          <SheetTitle className="font-heading">Notifications</SheetTitle>
          <SheetDescription>
            {unread > 0 ? `${unread} unread updates` : "You're all caught up"}
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1">
          <ul className="divide-y divide-border">
            {notifications.map((n) => {
              const Icon = iconFor[n.type];
              return (
                <li
                  key={n.id}
                  className={cn(
                    "flex gap-3 px-6 py-4 transition-colors hover:bg-muted/50",
                    !n.read && "bg-primary/[0.03]",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full",
                      toneFor[n.type],
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">{n.title}</p>
                      {!n.read && (
                        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground/70">
                      {relativeTime(n.createdAt)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
        <div className="border-t border-border p-3">
          <Button variant="ghost" className="w-full text-sm">
            Mark all as read
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
