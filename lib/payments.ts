import type { Currency } from "@/lib/i18n";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded"
  | "manual_pending"
  | "manual_confirmed";

export type PaymentSession = {
  id: string;
  provider: "saudi" | "tunisia" | "manual" | "mock";
  status: PaymentStatus;
  redirectUrl?: string;
  currency: Currency;
  amount: number | null;
};

export interface PaymentProvider {
  createSession(input: {
    bookingId: string;
    amount: number | null;
    currency: Currency;
    customerEmail: string;
  }): Promise<PaymentSession>;
  verifyWebhook(payload: unknown, signature: string | null): Promise<PaymentStatus>;
}

export class MockPaymentProvider implements PaymentProvider {
  async createSession(input: {
    bookingId: string;
    amount: number | null;
    currency: Currency;
    customerEmail: string;
  }) {
    return {
      id: `mock_${input.bookingId}`,
      provider: "mock" as const,
      status: input.amount === 0 ? ("paid" as const) : ("pending" as const),
      redirectUrl: `/en/checkout?booking=${encodeURIComponent(input.bookingId)}`,
      currency: input.currency,
      amount: input.amount,
    };
  }

  async verifyWebhook() {
    return "paid" as const;
  }
}

export const providerSetupNotes = [
  "Saudi providers to verify: Moyasar, PayTabs, HyperPay. Confirm mada, Apple Pay, settlement, fees, and business eligibility.",
  "Tunisia providers to verify: Konnect, Flouci, ClicToPay / Monetique Tunisie. Confirm currency support and account eligibility.",
  "Use hosted checkout or provider SDK. Never store payment card data in this application.",
  "Webhook verification must update payment and booking state server-side; browser redirects are not trusted.",
];
