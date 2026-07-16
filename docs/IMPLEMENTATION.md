# KILLA Performance Implementation Notes

## Architecture

- Frontend: Next.js App Router, React, TypeScript, CSS/Tailwind token layer.
- Content: centralized TypeScript data in `lib/content.ts`, shaped for migration to Sanity, Strapi, or PostgreSQL-backed admin.
- Booking: client-side multi-step UX with server-action validation via Zod. Slots are stored as UTC strings and rendered in `Asia/Riyadh` or `Africa/Tunis`.
- Payments: `PaymentProvider` interface with `MockPaymentProvider`. Production providers must use hosted checkout and verified webhooks.
- Database: `prisma/schema.prisma` documents the production PostgreSQL model.
- Analytics: event abstraction in `lib/analytics.ts`; load GA4, Meta Pixel, and TikTok Pixel only after consent.

## Environment Variables

```env
DATABASE_URL=
NEXT_PUBLIC_SITE_URL=https://killaperformance.com
MOYASAR_API_KEY=
MOYASAR_WEBHOOK_SECRET=
PAYTABS_PROFILE_ID=
PAYTABS_SERVER_KEY=
HYPERPAY_ENTITY_ID=
KONNECT_API_KEY=
FLOUCI_APP_TOKEN=
CLICTOPAY_MERCHANT_ID=
EMAIL_PROVIDER_API_KEY=
WHATSAPP_BUSINESS_TOKEN=
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
```

Never commit real secrets. Do not store card data.

## Content Still Required

- Approved KILLA Performance logo.
- Professional hero, portrait, Hyrox, coaching, class, and results photography.
- Verified Hyrox race or simulation data.
- Client transformations with explicit consent.
- Final SAR and TND prices.
- Professional AR/FR/EN translation and legal review.
