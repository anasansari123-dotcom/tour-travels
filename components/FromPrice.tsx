"use client";

import { useLang, useStore } from "./Providers";
import { WalletIcon } from "./Icons";
import { formatINR } from "@/lib/i18n";

/** Approximate "Starting from ₹X*" price set by the owner in /admin. Always labelled as an estimate. */
export function FromPrice({ amount, compact }: { amount: number; compact?: boolean }) {
  const { t } = useLang();
  if (compact) {
    return <small className="from-price from-price-compact">{t("startingFrom")} <strong>{formatINR(amount)}*</strong></small>;
  }
  return (
    <p className="from-price">
      <WalletIcon size={15} /> <span>{t("startingFrom")} <strong>{formatINR(amount)}*</strong> <small>{t("perPerson")} · {t("approxPrice")}</small></span>
    </p>
  );
}

/** Price line on a Delhi tour card: the starting price from /admin, or "On enquiry". */
export function DelhiTourPrice({ slug }: { slug: string }) {
  const { settings } = useStore();
  const { t, pick } = useLang();
  const amount = settings.delhiPrices?.[slug];
  if (!amount) return <>{pick("On enquiry", "पूछताछ पर")}</>;
  return <>{t("startingFrom")} <strong>{formatINR(amount)}*</strong> {t("perPerson")} <small className="muted">({t("approxPrice")})</small></>;
}
