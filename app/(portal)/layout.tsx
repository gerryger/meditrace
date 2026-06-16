import { Sidebar } from "@/components/layout/sidebar";
import { TopNav } from "@/components/layout/top-nav";
import { ProxyBanner } from "@/components/layout/proxy-banner";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-muted/30">
      <Sidebar />
      <div className="lg:pl-[260px]">
        <TopNav />
        <ProxyBanner />
        <main className="mx-auto w-full max-w-[1280px] animate-fade-in px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
