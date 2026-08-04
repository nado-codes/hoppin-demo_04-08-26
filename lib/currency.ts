export type Currency = "krw" | "aud";

// Indicative rate only — see the "Indicative — your card rate will differ."
// note shown wherever this is used. Not fetched, not updated.
export const KRW_TO_AUD_RATE = 0.0011;

export function formatCurrency(amountKrw: number, currency: Currency): string {
  if (currency === "krw") {
    return `₩${Math.round(amountKrw).toLocaleString("en-US")}`;
  }
  const aud = amountKrw * KRW_TO_AUD_RATE;
  return `$${aud.toLocaleString("en-US", { maximumFractionDigits: 0 })} AUD`;
}
