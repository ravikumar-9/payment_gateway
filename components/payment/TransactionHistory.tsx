"use client";

import { usePaymentStore } from "@/store/paymentStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const TransactionHistory = () => {
  const { history } = usePaymentStore();

  if (!history.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Transactions</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          No transactions yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Transactions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 max-h-105 overflow-y-auto pr-2">
        {history.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition"
          >
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground truncate max-w-45">
                {tx.id}
              </p>

              <p className="text-sm font-medium">
                {tx.currency || "INR"} {tx.amount}
              </p>

              <p className="text-xs text-muted-foreground">
                {new Date(tx.timestamp).toLocaleString()}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <Badge
                variant={
                  tx.status === "success"
                    ? "secondary"
                    : tx.status === "failed"
                    ? "destructive"
                    : tx.status === "timeout"
                    ? "outline"
                    : "outline"
                }
              >
                {tx.status}
              </Badge>

              <span className="text-xs text-muted-foreground">
                {Math.min(tx.attempts, 3)} attempts
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};