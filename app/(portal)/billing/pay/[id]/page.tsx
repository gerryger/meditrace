"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/shared/empty-state";
import { getBillById } from "@/lib/dummy-data";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

const LARGE_AMOUNT = 1_000_000;

export default function PayBillPage({ params }: { params: { id: string } }) {
  const bill = getBillById(params.id);
  const [paid, setPaid] = useState(false);

  if (!bill) {
    return (
      <div className="space-y-6">
        <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
          <Link href="/billing">
            <ArrowLeft className="size-4" /> Back to billing
          </Link>
        </Button>
        <EmptyState
          icon={Receipt}
          title="Bill not found"
          description="We couldn't find a statement to pay. It may have been removed."
          action={
            <Button asChild>
              <Link href="/billing">Back to billing</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const amount = bill.amountPatient;
  const isLarge = amount >= LARGE_AMOUNT;

  function handlePay(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success("Payment successful (demo)");
    setPaid(true);
  }

  function handlePaymentPlan() {
    toast("Payment plan request received (demo)", {
      description: "Our billing team would normally follow up to set this up.",
    });
  }

  if (paid) {
    return (
      <div className="mx-auto max-w-lg space-y-6">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="size-7" />
            </span>
            <div className="space-y-1">
              <h1 className="font-heading text-xl font-semibold tracking-tight">
                Payment successful
              </h1>
              <p className="text-sm text-muted-foreground">
                A receipt for your payment to {bill.provider} has been sent to your email.
              </p>
            </div>
            <p className="font-heading text-3xl font-semibold tracking-tight tabular-nums">
              {formatCurrency(amount)}
            </p>
            <div className="flex w-full flex-col gap-2 sm:flex-row">
              <Button asChild variant="outline" className="flex-1">
                <Link href={`/billing/${bill.id}`}>View bill</Link>
              </Button>
              <Button asChild className="flex-1">
                <Link href="/billing">Back to billing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
        <Link href={`/billing/${bill.id}`}>
          <ArrowLeft className="size-4" /> Back to bill
        </Link>
      </Button>

      <div className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Pay your bill</h1>
        <p className="text-sm text-muted-foreground">{bill.provider}</p>
      </div>

      {/* Amount due */}
      <Card>
        <CardContent className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <p className="text-sm text-muted-foreground">Amount due</p>
            <p className="font-heading text-3xl font-semibold tracking-tight tabular-nums text-foreground">
              {formatCurrency(amount)}
            </p>
          </div>
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CreditCard className="size-6" />
          </span>
        </CardContent>
      </Card>

      {/* Card form */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-base">Card details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePay} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardholder">Cardholder name</Label>
              <Input
                id="cardholder"
                name="cardholder"
                placeholder="Sari Wijaya"
                autoComplete="cc-name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card number</Label>
              <Input
                id="cardNumber"
                name="cardNumber"
                placeholder="4242 4242 4242 4242"
                inputMode="numeric"
                autoComplete="cc-number"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                <Input
                  id="expiry"
                  name="expiry"
                  placeholder="08/28"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input
                  id="cvc"
                  name="cvc"
                  placeholder="123"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  required
                />
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
              <span>
                Demo only — no card is charged. Real payments would be processed securely
                through Stripe or a local gateway such as Midtrans or Xendit.
              </span>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2">
              <CreditCard className="size-4" />
              Pay {formatCurrency(amount)}
            </Button>
          </form>

          {isLarge && (
            <>
              <Separator className="my-4" />
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CalendarClock className="size-4" />
                  <span>Prefer to spread this out?</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handlePaymentPlan}
                >
                  Set up a payment plan
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
