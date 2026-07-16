import type { Locale, LocalizedString } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function SectionTitle({
  eyebrow,
  title,
  body,
  locale,
}: {
  eyebrow: LocalizedString;
  title: LocalizedString;
  body?: LocalizedString;
  locale: Locale;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{t(eyebrow, locale)}</p>
        <h2 className="display h2">{t(title, locale)}</h2>
      </div>
      {body ? <p className="copy">{t(body, locale)}</p> : null}
    </div>
  );
}
