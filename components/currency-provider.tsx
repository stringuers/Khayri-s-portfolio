"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { Currency } from "@/lib/i18n";

type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window === "undefined") return "SAR";
    const stored = window.localStorage.getItem("killa-currency");
    return stored === "SAR" || stored === "TND" ? stored : "SAR";
  });

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    window.localStorage.setItem("killa-currency", next);
  };

  const value = useMemo(() => ({ currency, setCurrency }), [currency]);
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const value = useContext(CurrencyContext);
  if (!value) throw new Error("useCurrency must be used inside CurrencyProvider");
  return value;
}
