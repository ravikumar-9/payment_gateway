import { PaymentFormValues } from "@/lib/schema";
import { usePaymentStore } from "@/store/paymentStore";

export const usePayment = () => {
  const store = usePaymentStore();

  const processPayment = async (payload: PaymentFormValues) => {
    const {
      startPayment,
      setStatus,
      incrementAttempts,
      transactionId,
      attempts,
      addOrUpdateTransaction,
    } = store;

    const id = transactionId || crypto.randomUUID();
    let currentAttempts = attempts;

    if (!transactionId) {
      startPayment(id); 
      currentAttempts = 1;
    } else {
      if (attempts >= 3) return;

      incrementAttempts();
      currentAttempts = attempts + 1;
    }
    setStatus("processing");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        body: JSON.stringify({ ...payload, id }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      const data = await res.json();

      setStatus(data.status);

      addOrUpdateTransaction({
        id,
        amount: payload.amount,
        status: data.status,
        attempts: currentAttempts,
        timestamp: Date.now(),
        currency:payload?.currency
      });

    } catch (e) {
      setStatus("timeout");
      addOrUpdateTransaction({
        id,
        amount: payload.amount,
        status: "timeout",
        attempts: currentAttempts,
        timestamp: Date.now(),
        currency:payload?.currency
      });
    }
  };

  return { processPayment };
};