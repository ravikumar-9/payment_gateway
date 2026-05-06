import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentStatus, Transaction } from "@/types/payment";

interface PaymentState {
  status: PaymentStatus;
  transactionId: string | null;
  attempts: number;
  history: Transaction[];

  startPayment: (id: string) => void;
  setStatus: (status: PaymentStatus) => void;
  incrementAttempts: () => void;
  addOrUpdateTransaction: (tx: Transaction) => void;
  resetPayment:()=>void
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set, get) => ({
      status: "idle",
      transactionId: null,
      attempts: 0,
      history: [],

      startPayment: (id) =>
        set({ transactionId: id, status: "processing", attempts: 1 }),

      setStatus: (status) => set({ status }),

      incrementAttempts: () =>
        set((s) => ({
          attempts: Math.min(s.attempts + 1, 3),
        })),

      addOrUpdateTransaction: (tx) => {
        const existing = get().history.find((t) => t.id === tx.id);

        if (existing) {
          set({
            history: get().history.map((t) => (t.id === tx.id ? tx : t)),
          });
        } else {
          set({ history: [tx, ...get().history] });
        }
      },
      resetPayment: () =>
        set({
          status: "idle",
          transactionId: null,
          attempts: 0,
        }),
    }),
    { name: "payment-storage" }
  )
);
