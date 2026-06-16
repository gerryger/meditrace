"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Blocks, Languages, Shield, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/profile", label: "Profile", icon: User, exact: true },
  { href: "/profile/security", label: "Security", icon: Shield, exact: false },
  {
    href: "/profile/notifications",
    label: "Notifications",
    icon: Bell,
    exact: false,
  },
  { href: "/profile/language", label: "Language", icon: Languages, exact: false },
  {
    href: "/profile/connected-apps",
    label: "Connected Apps",
    icon: Blocks,
    exact: false,
  },
] as const;

export function ProfileTabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Profile settings"
      className="flex flex-wrap gap-1 rounded-xl border border-border bg-card p-1 lg:gap-1.5"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = tab.exact
          ? pathname === tab.href
          : pathname === tab.href || pathname.startsWith(`${tab.href}/`);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
