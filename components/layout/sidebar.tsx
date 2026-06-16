import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link
          href="/dashboard"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo />
        </Link>
      </div>
      <ScrollArea className="flex-1 px-4 py-6">
        <SidebarNav />
      </ScrollArea>
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-start gap-2.5 rounded-lg bg-success/10 p-3">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
          <div>
            <p className="text-xs font-semibold text-foreground">
              Protected health data
            </p>
            <p className="mt-0.5 text-[0.7rem] leading-snug text-muted-foreground">
              Encrypted and access-logged. HIPAA-aware by design.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
