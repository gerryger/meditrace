import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarClock,
  CalendarDays,
  CreditCard,
  Receipt,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge, billTone } from "@/components/shared/status-badge";
import { getBillById } from "@/lib/dummy-data";
import { formatCurrency, formatDate } from "@/lib/format";
import type { BillStatus } from "@/lib/types";

function billLabel(status: BillStatus) {
  if (status === "paid") return "Paid";
  if (status === "unpaid") return "Unpaid";
  return "Pending insurance";
}

export default function BillDetailPage({ params }: { params: { id: string } }) {
  const bill = getBillById(params.id);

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
          description="We couldn't find a statement with that reference. It may have been removed."
          action={
            <Button asChild>
              <Link href="/billing">Back to billing</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const isPaid = bill.status === "paid";

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
        <Link href="/billing">
          <ArrowLeft className="size-4" /> Back to billing
        </Link>
      </Button>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="size-4" />
            <span>Statement</span>
          </div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {bill.provider}
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" />
            <span>Visit on {formatDate(bill.visitDate)}</span>
          </div>
        </div>
        <StatusBadge tone={billTone(bill.status)} dot className="self-start">
          {billLabel(bill.status)}
        </StatusBadge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Itemized charges */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-heading text-base">Itemized charges</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bill.lineItems.map((item) => (
                  <TableRow key={item.code}>
                    <TableCell className="font-medium">{item.description}</TableCell>
                    <TableCell className="tabular-nums text-muted-foreground">
                      {item.code}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(item.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="font-heading text-base">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total charges</span>
                <span className="tabular-nums">{formatCurrency(bill.amountTotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Insurance covered</span>
                <span className="tabular-nums text-success">
                  -{formatCurrency(bill.amountInsurance)}
                </span>
              </div>
            </div>

            <Separator />

            <div className="space-y-1">
              <span className="text-sm text-muted-foreground">Your responsibility</span>
              <p className="font-heading text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                {formatCurrency(bill.amountPatient)}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-muted/40 px-3 py-2 text-sm">
              <CalendarClock className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Due by</span>
              <span className="ml-auto font-medium tabular-nums">
                {formatDate(bill.dueDate)}
              </span>
            </div>

            {!isPaid ? (
              <Button asChild size="lg" className="w-full gap-2">
                <Link href={`/billing/pay/${bill.id}`}>
                  <CreditCard className="size-4" />
                  Pay {formatCurrency(bill.amountPatient)}
                </Link>
              </Button>
            ) : (
              <p className="text-center text-sm font-medium text-success">
                This bill has been paid in full.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
