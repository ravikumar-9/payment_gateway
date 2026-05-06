"use client";

import { useEffect, useRef } from "react";
import { usePaymentStore } from "@/store/paymentStore";
import { usePayment } from "@/hooks/usePayment";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";

export const StatusScreen = () => {
  const {
    status,
    attempts,
    transactionId,
    history,
    resetPayment,
  } = usePaymentStore();

  const { processPayment } = usePayment();

  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    focusRef.current?.focus();
  }, [status]);

  const latestTx = history.find((tx) => tx.id === transactionId);

  const safeAttempts = Math.min(attempts, 3);

  const canRetry =
    (status === "failed" || status === "timeout") &&
    safeAttempts < 3;

  const handleRetry = () => {
    if (!latestTx || !canRetry) return;

    processPayment({
      id: latestTx.id, 
      amount: latestTx.amount,
    });
  };

  const handleNewPayment = () => {
    resetPayment();
  };

  if (status === "idle") {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Enter your payment details to begin.
        </CardContent>
      </Card>
    );
  }

  if (status === "processing") {
    return (
      <Card>
        <CardContent
          ref={focusRef}
          tabIndex={-1}
          className="p-6 flex flex-col items-center gap-4 text-center"
        >
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="font-medium">Processing payment...</p>
          <p className="text-sm text-muted-foreground">
            Please do not refresh or close the tab
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === "success") {
    return (
      <Card>
        <CardContent
          ref={focusRef}
          tabIndex={-1}
          className="p-6 flex flex-col items-center gap-4 text-center"
        >
          <CheckCircle className="w-10 h-10 text-green-500" />

          <h2 className="text-lg font-semibold">
            Payment Successful
          </h2>

          <Badge variant="secondary">
            Transaction ID: {transactionId}
          </Badge>

          <p className="text-sm text-muted-foreground">
            Your payment was processed successfully.
          </p>

          <Button onClick={handleNewPayment}>
            Make Another Payment
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (status === "failed") {
    return (
      <Card>
        <CardContent
          ref={focusRef}
          tabIndex={-1}
          className="p-6 flex flex-col items-center gap-4 text-center"
        >
          <XCircle className="w-10 h-10 text-red-500" />

          <h2 className="text-lg font-semibold">
            Payment Failed
          </h2>

          <p className="text-sm text-muted-foreground">
            Something went wrong. Please try again.
          </p>

          <Badge variant="outline">
            Attempt {safeAttempts} of 3
          </Badge>

          {canRetry ? (
            <Button onClick={handleRetry}>
              Retry Payment
            </Button>
          ) : (
            <>
              <p className="text-sm text-red-500">
                Payment failed after 3 attempts.
              </p>
              <Button onClick={handleNewPayment}>
                Start New Payment
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    );
  }

  if (status === "timeout") {
    return (
      <Card>
        <CardContent
          ref={focusRef}
          tabIndex={-1}
          className="p-6 flex flex-col items-center gap-4 text-center"
        >
          <AlertTriangle className="w-10 h-10 text-yellow-500" />

          <h2 className="text-lg font-semibold">
            Request Timed Out
          </h2>

          <p className="text-sm text-muted-foreground">
            The server is taking too long to respond.
          </p>

          <Badge variant="outline">
            Attempt {safeAttempts} of 3
          </Badge>

          {canRetry ? (
            <Button onClick={handleRetry}>
              Retry Payment
            </Button>
          ) : (
            <>
              <p className="text-sm text-red-500">
                Maximum retry attempts reached.
              </p>
              <Button onClick={handleNewPayment}>
                Start New Payment
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    );
  }

  return null;
};