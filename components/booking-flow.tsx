"use client";

import { useMemo, useState, useTransition } from "react";
import { createBooking } from "@/lib/actions";
import { availableSlotsUtc, bookingSchema, formatSlot, timeZones, type BookingInput, type TimeZone } from "@/lib/booking";
import { brand, packages, programs } from "@/lib/content";
import { contentCommon, t, type Locale } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";

const labels = {
  en: ["Program", "Package", "Time", "Lead", "Review", "Payment", "Confirm"],
  fr: ["Programme", "Offre", "Horaire", "Contact", "Revision", "Paiement", "Confirmation"],
  ar: ["البرنامج", "الباقة", "الوقت", "البيانات", "المراجعة", "الدفع", "التأكيد"],
};

type Draft = Partial<BookingInput>;

export function BookingFlow({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    preferredLanguage: locale,
    timeZone: "Asia/Riyadh",
    paymentMethod: "mock_card",
  });
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredPackages = useMemo(
    () => packages.filter((item) => !draft.program || item.program === draft.program || item.id === "consultation"),
    [draft.program],
  );

  function next() {
    if (step === 0 && !draft.program) return setErrors({ program: ["Choose a program."] });
    if (step === 1 && !draft.packageId) return setErrors({ packageId: ["Choose a package."] });
    if (step === 2 && !draft.slotUtc) return setErrors({ slotUtc: ["Choose a time."] });
    setErrors({});
    setStep((value) => Math.min(value + 1, labels[locale].length - 1));
  }

  function submit() {
    const parsed = bookingSchema.safeParse(draft);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setStep(3);
      return;
    }
    startTransition(async () => {
      const result = await createBooking(parsed.data);
      if (!result.ok || !result.booking) {
        setErrors(result.errors ?? {});
        return;
      }
      trackEvent("consultation_booked", { program: parsed.data.program });
      setConfirmation(result.booking.id);
      setStep(6);
    });
  }

  return (
    <div className="booking-shell">
      <aside className="booking-steps" aria-label="Booking progress">
        <ol>
          {labels[locale].map((item, index) => (
            <li key={item} className={index === step ? "active" : ""}>
              {index + 1}. {item}
            </li>
          ))}
        </ol>
      </aside>

      <section className="rule-card">
        {step === 0 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "اختر البرنامج" : locale === "fr" ? "Choisir le programme" : "Choose a program"}</h2>
            <div className="option-grid">
              {programs.map((program) => (
                <button
                  key={program.slug}
                  className={`option-button ${draft.program === program.slug ? "selected" : ""}`}
                  type="button"
                  onClick={() => {
                    setDraft({ ...draft, program: program.slug });
                    trackEvent("booking_started", { program: program.slug });
                  }}
                >
                  <strong>{t(program.name, locale)}</strong>
                  <span>{t(program.kicker, locale)}</span>
                </button>
              ))}
            </div>
            {errors.program ? <p className="error">{errors.program[0]}</p> : null}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "اختر الباقة" : locale === "fr" ? "Choisir l'offre" : "Choose a package"}</h2>
            <div className="option-grid">
              {filteredPackages.map((item) => (
                <button
                  key={item.id}
                  className={`option-button ${draft.packageId === item.id ? "selected" : ""}`}
                  type="button"
                  onClick={() => setDraft({ ...draft, packageId: item.id })}
                >
                  <strong>{t(item.name, locale)}</strong>
                  <span>{item.features.map((feature) => t(feature, locale)).join(" / ")}</span>
                </button>
              ))}
            </div>
            {errors.packageId ? <p className="error">{errors.packageId[0]}</p> : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "اختر الوقت" : locale === "fr" ? "Choisir l'horaire" : "Choose date and time"}</h2>
            <label className="field">
              <span>{locale === "ar" ? "المنطقة الزمنية" : locale === "fr" ? "Fuseau horaire" : "Timezone"}</span>
              <select value={draft.timeZone} onChange={(event) => setDraft({ ...draft, timeZone: event.target.value as TimeZone })}>
                {timeZones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </label>
            <div className="option-grid">
              {availableSlotsUtc.map((slot) => (
                <button
                  key={slot}
                  className={`option-button ${draft.slotUtc === slot ? "selected" : ""}`}
                  type="button"
                  onClick={() => setDraft({ ...draft, slotUtc: slot })}
                >
                  {formatSlot(slot, draft.timeZone ?? "Asia/Riyadh", locale)}
                </button>
              ))}
            </div>
            <p className="notice">
              {locale === "ar"
                ? "تخزن المواعيد بصيغة UTC لتجنب التعارض. هذه خانات تجريبية ويمكن ربطها لاحقا ب Google Calendar او Cal.com."
                : locale === "fr"
                  ? "Les horaires sont stockes en UTC pour eviter les conflits. Ces creneaux sont en mode sandbox et prets pour Google Calendar ou Cal.com."
                  : "Times are stored in UTC to prevent conflicts. These are sandbox slots ready for Google Calendar or Cal.com integration."}
            </p>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "بيانات التواصل" : locale === "fr" ? "Informations de contact" : "Lead information"}</h2>
            <div className="form-grid">
              {[
                ["firstName", locale === "ar" ? "الاسم" : locale === "fr" ? "Prenom" : "First name", "given-name"],
                ["lastName", locale === "ar" ? "اللقب" : locale === "fr" ? "Nom" : "Last name", "family-name"],
                ["email", locale === "ar" ? "البريد الالكتروني" : "Email", "email"],
                ["phone", locale === "ar" ? "واتساب / الهاتف" : locale === "fr" ? "WhatsApp / telephone" : "WhatsApp / phone", "tel"],
                ["country", locale === "ar" ? "الدولة" : locale === "fr" ? "Pays" : "Country", "country-name"],
                ["city", locale === "ar" ? "المدينة" : locale === "fr" ? "Ville" : "City", "address-level2"],
              ].map(([key, label, autoComplete]) => (
                <label className="field" key={key}>
                  <span>{label}</span>
                  <input
                    autoComplete={autoComplete}
                    inputMode={key === "phone" ? "tel" : undefined}
                    type={key === "email" ? "email" : "text"}
                    value={String(draft[key as keyof Draft] ?? "")}
                    onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}
                  />
                  {errors[key] ? <span className="error">{errors[key]?.[0]}</span> : null}
                </label>
              ))}
              <label className="field">
                <span>{locale === "ar" ? "لغة التدريب المفضلة" : locale === "fr" ? "Langue preferee" : "Preferred language"}</span>
                <select value={draft.preferredLanguage} onChange={(event) => setDraft({ ...draft, preferredLanguage: event.target.value as Locale })}>
                  <option value="en">English</option>
                  <option value="fr">Francais</option>
                  <option value="ar">العربية</option>
                </select>
              </label>
            </div>
            <label className="field">
              <span>{locale === "ar" ? "هدف التدريب" : locale === "fr" ? "Objectif coaching" : "Coaching goal"}</span>
              <textarea value={draft.goal ?? ""} onChange={(event) => setDraft({ ...draft, goal: event.target.value })} />
              {errors.goal ? <span className="error">{errors.goal[0]}</span> : null}
            </label>
            <label className="field">
              <span>{locale === "ar" ? "ملاحظات اختيارية" : locale === "fr" ? "Notes optionnelles" : "Optional notes"}</span>
              <textarea value={draft.notes ?? ""} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} />
            </label>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "راجع الحجز" : locale === "fr" ? "Verifier la reservation" : "Review booking"}</h2>
            <p><strong>Program:</strong> {draft.program}</p>
            <p><strong>Package:</strong> {draft.packageId}</p>
            <p><strong>Time:</strong> {draft.slotUtc ? formatSlot(draft.slotUtc, draft.timeZone ?? "Asia/Riyadh", locale) : ""}</p>
            <p><strong>Client:</strong> {draft.firstName} {draft.lastName} / {draft.email}</p>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="stack">
            <h2 className="display h3">{locale === "ar" ? "طريقة الدفع" : locale === "fr" ? "Methode de paiement" : "Payment method"}</h2>
            {[
              ["mock_card", "Sandbox hosted checkout"],
              ["manual_transfer", "Manual bank transfer / WhatsApp confirmation"],
              ["whatsapp", "Confirm with WhatsApp"],
            ].map(([value, label]) => (
              <button
                className={`option-button ${draft.paymentMethod === value ? "selected" : ""}`}
                key={value}
                type="button"
                onClick={() => setDraft({ ...draft, paymentMethod: value as BookingInput["paymentMethod"] })}
              >
                {label}
              </button>
            ))}
            <p className="notice">
              {locale === "ar"
                ? "الدفع الحقيقي يحتاج مزودا معتمدا وحسابا تجاريا. لا تخزن المنصة بيانات البطاقات."
                : locale === "fr"
                  ? "Le paiement reel necessite un prestataire valide et un compte marchand. Aucune donnee carte n'est stockee."
                  : "Production payments require a verified provider and merchant account. Card data is never stored here."}
            </p>
          </div>
        ) : null}

        {step === 6 ? (
          <div className="stack" aria-live="polite">
            <h2 className="display h3">{locale === "ar" ? "تم انشاء الحجز" : locale === "fr" ? "Reservation creee" : "Booking created"}</h2>
            <p>{confirmation ? `Reference: ${confirmation}` : ""}</p>
            <a className="button button-primary" href={`${brand.whatsappUrl}?text=${encodeURIComponent("Hi Khayri, I completed the booking flow.")}`}>
              WhatsApp
            </a>
          </div>
        ) : null}

        <div className="hero-actions">
          {step > 0 && step < 6 ? (
            <button className="button button-secondary" type="button" onClick={() => setStep((value) => value - 1)}>
              {locale === "ar" ? "رجوع" : locale === "fr" ? "Retour" : "Back"}
            </button>
          ) : null}
          {step < 4 ? (
            <button className="button button-primary" type="button" onClick={next}>
              {locale === "ar" ? "التالي" : locale === "fr" ? "Continuer" : "Continue"}
            </button>
          ) : null}
          {step === 4 ? (
            <button className="button button-primary" type="button" onClick={() => setStep(5)}>
              {locale === "ar" ? "اختيار الدفع" : locale === "fr" ? "Choisir paiement" : "Choose payment"}
            </button>
          ) : null}
          {step === 5 ? (
            <button className="button button-primary" type="button" onClick={submit} disabled={isPending}>
              {isPending ? "..." : contentCommon[locale].book}
            </button>
          ) : null}
        </div>
      </section>
    </div>
  );
}
