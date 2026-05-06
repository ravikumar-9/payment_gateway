import { z } from "zod";
import { detectCardType } from "./cardUtils";

export const paymentSchema = z.object({
  name: z.string().min(2, "Name required"),

  cardNumber: z
    .string()
    .min(16)
    .transform((val) => val.replace(/\s/g, ""))
    .refine((val) => val.length === 16, "Card must be 16 digits"),

  expiry: z
    .string()
    .regex(/^\d{2}\/\d{2}$/, "Invalid format")
    .refine((val) => {
      const [mm, yy] = val.split("/").map(Number);
      const now = new Date();
      const exp = new Date(2000 + yy, mm);
      return exp > now;
    }, "Card expired"),

  cvv: z.string(),

  amount: z.number().positive(),

  currency: z.enum(["INR", "USD"]),
})
.refine((data) => {
  const type = detectCardType(data.cardNumber);
  return type === "amex"
    ? data.cvv.length === 4
    : data.cvv.length === 3;
}, {
  message: "Invalid CVV length",
  path: ["cvv"],
});

export type PaymentFormValues = z.infer<typeof paymentSchema>;