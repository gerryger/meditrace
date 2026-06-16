"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Check, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";

const MIN_PASSWORD_LENGTH = 12;

export default function SignupPage() {
  const t = useTranslations("auth");
  const tc = useTranslations("common");
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const passwordLongEnough = password.length >= MIN_PASSWORD_LENGTH;
  const passwordsMatch = confirm.length > 0 && password === confirm;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!passwordLongEnough) {
      toast.error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (!passwordsMatch) {
      toast.error("Passwords don't match.");
      return;
    }
    if (!acceptedTerms) {
      toast.error("Please accept the terms to continue.");
      return;
    }

    toast.success("Account created", {
      description: "You can now sign in to MediTrace.",
    });
    router.push("/login");
  }

  return (
    <section className="mx-auto flex min-h-[calc(100dvh-8rem)] w-full max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="mb-8 flex justify-center lg:hidden">
        <BrandLogo />
      </div>

      <Card className="shadow-lg shadow-primary/5">
        <CardHeader className="space-y-1.5 text-center">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            {t("signupTitle")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("signupSubtitle")}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Sari Wijaya"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <Input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+62 812-3456-7890"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("password")}</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 12 characters"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              <p
                className={cn(
                  "text-xs",
                  password.length === 0
                    ? "text-muted-foreground"
                    : passwordLongEnough
                      ? "text-success"
                      : "text-warning",
                )}
              >
                Use at least {MIN_PASSWORD_LENGTH} characters with a mix of letters,
                numbers, and symbols.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm password</Label>
              <Input
                id="confirm"
                type={showPassword ? "text" : "password"}
                name="confirm"
                autoComplete="new-password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                placeholder="Re-enter your password"
                required
              />
              {confirm.length > 0 && !passwordsMatch && (
                <p className="text-xs text-destructive">Passwords don't match.</p>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                className="mt-0.5 size-4 rounded border-border accent-primary"
              />
              <span>
                I agree to the{" "}
                <Link href="/about" className="font-medium text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/about" className="font-medium text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" className="w-full">
              {tc("signUp")}
            </Button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 px-3.5 py-3 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
            <span>{t("ssoNote")}</span>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("haveAccount")}{" "}
            <Link
              href="/login"
              className="font-medium text-primary transition-colors hover:text-primary/80"
            >
              {tc("signIn")}
            </Link>
          </p>
        </CardContent>
      </Card>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <Check className="size-3.5 text-success" /> Free to start · No credit card
        required
      </p>
    </section>
  );
}
