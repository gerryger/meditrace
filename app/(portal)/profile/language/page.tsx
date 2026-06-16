"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { Check, Globe, Languages, Settings } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ProfileTabs } from "../profile-tabs";

const languages = [
  { code: "en", label: "English", region: "Default" },
  { code: "id", label: "Bahasa Indonesia", region: "Indonesia" },
] as const;

export default function LanguagePage() {
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function selectLocale(code: string) {
    if (code === locale) return;
    document.cookie = `NEXT_LOCALE=${code};path=/;max-age=31536000;samesite=lax`;
    startTransition(() => router.refresh());
    toast.success("Language updated");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Settings"
        description="Choose the language used across your patient portal."
        icon={Settings}
      />
      <ProfileTabs />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-base">
            <Languages className="size-4 text-primary" /> Display language
          </CardTitle>
          <CardDescription>
            This also sets your patient language preference, which your care team uses for
            messages and printed documents.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {languages.map((language) => {
            const active = locale === language.code;
            return (
              <button
                key={language.code}
                type="button"
                onClick={() => selectLocale(language.code)}
                aria-pressed={active}
                disabled={isPending}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60",
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/40 hover:bg-muted/50",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    active
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <Globe className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{language.label}</span>
                  <span className="block text-sm text-muted-foreground">
                    {language.region}
                  </span>
                </span>
                {active && <Check className="size-5 shrink-0 text-primary" />}
              </button>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
