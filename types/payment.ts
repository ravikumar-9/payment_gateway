export type PaymentStatus =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "timeout";

export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export interface PaymentPayload {
  id: string;
  cardNumber: string;
  name: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: "INR" | "USD";
}

export interface Transaction {
  id: string;
  amount: number;
  status: PaymentStatus;
  attempts: number;
  timestamp: number;
  currency: "INR" | "USD";
}