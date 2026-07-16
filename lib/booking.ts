import { z } from "zod";
import type { Locale } from "@/lib/i18n";

export const timeZones = ["Asia/Riyadh", "Africa/Tunis"] as const;
export type TimeZone = (typeof timeZones)[number];

export const bookingSchema = z.object({
  program: z.string().min(1, "Choose a program."),
  packageId: z.string().min(1, "Choose a package."),
  slotUtc: z.string().datetime("Choose a valid time."),
  firstName: z.string().min(2, "Enter your first name."),
  lastName: z.string().min(2, "Enter your last name."),
  email: z.string().email("Enter a valid email."),
  phone: z.string().min(7, "Enter a valid WhatsApp or phone number."),
  country: z.string().min(2, "Enter your country."),
  city: z.string().min(2, "Enter your city."),
  goal: z.string().min(8, "Describe your coaching goal."),
  preferredLanguage: z.enum(["en", "fr", "ar"]),
  notes: z.string().max(800).optional(),
  timeZone: z.enum(timeZones),
  paymentMethod: z.enum(["mock_card", "manual_transfer", "whatsapp"]),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const availableSlotsUtc = [
  "2026-07-16T14:00:00.000Z",
  "2026-07-16T17:00:00.000Z",
  "2026-07-17T08:00:00.000Z",
  "2026-07-18T15:30:00.000Z",
  "2026-07-20T16:00:00.000Z",
];

export function formatSlot(slotUtc: string, timeZone: TimeZone, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    timeZoneName: "short",
  }).format(new Date(slotUtc));
}
