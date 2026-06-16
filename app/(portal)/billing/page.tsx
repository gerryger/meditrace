import Link from "next/link";
import {
  BadgeCheck,
  Calculator,
  ChevronRight,
  FileClock,
  Receipt,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge, billTone } from "@/components/shared/status-badge";
import { bills } from "@/lib/dummy-data";
import { formatCurrency, formatDate } from "@/lib/format";
import type { BillStatus } from "@/lib/types";

function billLabel(status: BillStatus) {
  if (status === "paid") return "Paid";
  if (status === "unpaid") return "Unpaid";
  return "Pending insurance";
}

export default function BillingPage() {
  const outstanding = bills.filter((b) => b.status !== "paid");
  const paid = bills.filter((b) => b.status === "paid");

  const balanceDue = outstanding.reduce((sum, b) => sum + b.amountPatient, 0);
  const unpaidCount = outstanding.length;
  const paidThisPeriod = paid.reduce((sum, b) => sum + b.amountTotal, 0);

  const sorted = [...bills].sort(
    (a, b) => +new Date(b.visitDate) - +new Date(a.visitDate),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing"
        description="Review balances, pay your bills, and see what insurance covered."
        icon={Receipt}
      >
        <Button asChild variant="outline" className="gap-2">
          <Link href="/billing/estimates">
            <Calculator className="size-4" /> Price estimates
          </Link>
        </Button>
      </PageHeader>

      {/* Summary strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Balance due"
          value={formatCurrency(balanceDue)}
          hint="Your responsibility across open bills"
          icon={Wallet}
          tone="warning"
        />
        <StatCard
          label="Unpaid bills"
          value={unpaidCount}
          hint="Awaiting payment or insurance"
          icon={FileClock}
          tone="danger"
        />
        <StatCard
          label="Paid this period"
          value={formatCurrency(paidThisPeriod)}
          hint={`Across ${paid.length} settled bill${paid.length === 1 ? "" : "s"}`}
          icon={BadgeCheck}
          tone="success"
        />
      </div>

      {/* Bills table */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-base">Statements</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead className="hidden sm:table-cell">Visit date</TableHead>
                <TableHead className="hidden text-right md:table-cell">Total</TableHead>
                <TableHead className="text-right">Your share</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>
                    <Link
                      href={`/billing/${bill.id}`}
                      className="font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {bill.provider}
                    </Link>
                    <p className="text-xs text-muted-foreground sm:hidden">
                      {formatDate(bill.visitDate)}
                    </p>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {formatDate(bill.visitDate)}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums text-muted-foreground md:table-cell">
                    {formatCurrency(bill.amountTotal)}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {formatCurrency(bill.amountPatient)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={billTone(bill.status)} dot>
                      {billLabel(bill.status)}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    {bill.status !== "paid" ? (
                      <Button asChild size="sm">
                        <Link href={`/billing/pay/${bill.id}`}>Pay now</Link>
                      </Button>
                    ) : (
                      <Button
                        asChild
                        size="sm"
                        variant="ghost"
                        className="gap-1 text-muted-foreground"
                      >
                        <Link href={`/billing/${bill.id}`}>
                          View <ChevronRight className="size-3.5" />
                        </Link>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
