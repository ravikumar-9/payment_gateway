"use client";

import { PaymentForm } from "../components/payment/PaymentForm";
import { TransactionHistory } from "../components/payment/TransactionHistory";
import { StatusScreen } from "../components/payment/StatusScreen";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
        <h1 className="text-2xl md:text-3xl font-semibold mb-6">
          Payment Gateway
        </h1>
        <div className="grid gap-6 md:grid-cols-2 items-start">
          <div className="space-y-6">
            <PaymentForm />
          </div>
          <div className="space-y-6 md:sticky md:top-6">
            <StatusScreen />
            <TransactionHistory />
          </div>
        </div>
      </div>
    </main>
  );
}
