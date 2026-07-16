"use server";

import { bookingSchema, type BookingInput } from "@/lib/booking";
import { MockPaymentProvider } from "@/lib/payments";

export async function createBooking(input: BookingInput) {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const bookingId = `booking_${Date.now().toString(36)}`;
  const provider = new MockPaymentProvider();
  const session = await provider.createSession({
    bookingId,
    amount: null,
    currency: "SAR",
    customerEmail: parsed.data.email,
  });

  return {
    ok: true,
    booking: {
      id: bookingId,
      status: parsed.data.paymentMethod === "manual_transfer" ? "manual_pending" : "awaiting_payment",
      slotUtc: parsed.data.slotUtc,
      createdAt: new Date().toISOString(),
    },
    payment: session,
  };
}
