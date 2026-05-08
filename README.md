# 💳 Payment Gateway UI (Frontend Assignment)

A production-grade **Payment Gateway UI simulation** built with **Next.js (App Router), TypeScript, Zustand, React Hook Form, and Zod**.

This project demonstrates real-world payment flow handling including **validation, retries, timeouts, idempotency, and transaction history persistence** — without using any third-party payment SDKs.

## Key Features

###Payment Form

* Real-time validation using **React Hook Form + Zod**
* Field-level error handling (onChange / onBlur)
* Submit button disabled until form is valid
* Currency support: **INR / USD**

###  Card Handling

* Auto-format card number (`XXXX XXXX XXXX XXXX`)
* Card type detection (Visa / Mastercard / Amex)
* Dynamic CVV validation (3 or 4 digits based on card type)
* Expiry validation (rejects past dates)

### 🪪 Card Preview

* Live updating card UI
* Displays card number, name, expiry, and card type

### Payment Lifecycle

Supports full lifecycle:

* `idle`
* `processing`
* `success`
* `failed`
* `timeout`

### Gateway Simulation

* Implemented via **Next.js API Route (`/api/pay`)**
* Randomized responses:

  * Success (~60%)
  * Failure (~25%)
  * Timeout (~15%, delayed response)

### Timeout Handling

* Uses **AbortController**
* Cancels request after **6 seconds**
* Handles delayed server response gracefully

### Retry Logic

* Max **3 retry attempts**
* Displays attempt count (e.g., `Attempt 2 of 3`)
* Retry uses the **same transaction ID + payload** (idempotency)
* Retry disabled after 3 failures

### Transaction History

* Stores all transactions with:

  * ID
  * Amount
  * Status
  * Attempts
  * Timestamp
* Persisted via **localStorage (Zustand persist)**
* Updates existing transaction instead of duplicating

### ♻️ Idempotency

* Each payment uses a unique `transactionId`
* Retries reuse the same ID
* Prevents duplicate transactions

---

## Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **State Management:** Zustand + Persist Middleware
* **Form Handling:** React Hook Form
* **Validation:** Zod
* **UI:** ShadCN + Tailwind CSS
* **Icons:** Lucide React

---

## Project Structure

```
app/
  api/pay/route.ts

components/
  PaymentForm.tsx
  CardPreview.tsx
  StatusScreen.tsx
  TransactionHistory.tsx

hooks/
  usePayment.ts

store/
  paymentStore.ts

utils/
  cardUtils.ts

lib/
  schema.ts

types/
  payment.ts
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/ravikumar-9/payment_gateway.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:3000
```

---

## Important Implementation Details

### State Management

Zustand is used to manage:

* Payment lifecycle state
* Retry attempts
* Transaction history
* Stored payload for retries

### Retry + Idempotency

* Payload is stored in global state
* Retry reuses the same payload + transactionId
* Ensures consistency and avoids duplication

### Timeout Handling

```ts
const controller = new AbortController();
setTimeout(() => controller.abort(), 6000);
```

###  Validation Strategy

* Zod handles schema validation
* React Hook Form manages form state
* CVV validation is dynamic based on card type

---

## ⚠️ Assumptions

* Only basic card formats are supported (no Luhn check)
* Mock gateway simulates real-world latency and failures
* No backend persistence (frontend-only simulation)
* Currency conversion is not implemented


---

##  Edge Cases Handled

* Prevent double submission
* Handle slow network / timeout
* Limit retries to 3
* Maintain consistent transaction history
* Handle partial failures gracefully

---

## Author

**Ravi Kumar Devasani**

---

## 📌 Final Notes

This project focuses on **real-world payment UX and frontend architecture**, emphasizing:

* State management design
* Failure handling
* User experience during async operations
* Clean and maintainable code structure

