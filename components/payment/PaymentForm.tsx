"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentSchema, PaymentFormValues } from "@/lib/schema";
import { formatCardNumber, formatExpiry } from "@/lib/formatters";
import { detectCardType } from "@/lib/cardUtils";
import { usePayment } from "@/hooks/usePayment";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CardPreview } from "./CardPreview";
import { usePaymentStore } from "@/store/paymentStore";
import { useEffect } from "react";

export function PaymentForm() {
  const { processPayment } = usePayment();
  const { status } = usePaymentStore();

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      amount: 0,
      currency: "INR",
    },
  });

  const cardNumber = form.watch("cardNumber") || "";
  const cardType = detectCardType(cardNumber.replace(/\s/g, ""));

  const onSubmit = (data: PaymentFormValues) => {
    processPayment(data);
  };

  useEffect(() => {
    if (status === "success") {
      form.reset();
    }
  }, [status]);

  return (
    <Card className="w-full border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Payment Details</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <CardPreview watch={form.watch} />

        <form
          id="payment-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <FieldGroup className="space-y-4">

            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Cardholder Name</FieldLabel>
                  <Input
                    {...field}
                    placeholder="John Doe"
                    className="h-11"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="cardNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Card Number</FieldLabel>
                  <Input
                    value={field.value || ""}
                    onChange={(e) =>
                      field.onChange(formatCardNumber(e.target.value))
                    }
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    className="h-11 tracking-wider"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="expiry"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Expiry</FieldLabel>
                    <Input
                      value={field.value || ""}
                      onChange={(e) =>
                        field.onChange(formatExpiry(e.target.value))
                      }
                      placeholder="MM/YY"
                      inputMode="numeric"
                      className="h-11"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="cvv"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>CVV</FieldLabel>
                    <Input
                      {...field}
                      placeholder={cardType === "amex" ? "1234" : "123"}
                      inputMode="numeric"
                      maxLength={cardType === "amex" ? 4 : 3}
                      className="h-11"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="amount"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Amount</FieldLabel>
                    <Input
                      type="number"
                      placeholder="999.00"
                      value={field.value || ""}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value))
                      }
                      className="h-11"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="currency"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Currency</FieldLabel>
                    <select
                      {...field}
                      className="h-11 w-full border rounded-md px-3 bg-background"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                    </select>
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </form>

        <Button
          type="submit"
          form="payment-form"
          disabled={!form.formState.isValid}
          className="w-full h-11 text-base font-medium"
        >
          Pay Now
        </Button>
      </CardContent>
    </Card>
  );
}