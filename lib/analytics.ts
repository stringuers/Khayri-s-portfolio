export type AnalyticsEvent =
  | "page_view"
  | "program_view"
  | "pricing_view"
  | "booking_started"
  | "lead_submitted"
  | "checkout_started"
  | "payment_completed"
  | "whatsapp_clicked"
  | "consultation_booked";

export function trackEvent(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("killa:analytics", { detail: { event, payload } }));
}
