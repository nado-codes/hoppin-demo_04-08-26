import Link from "next/link";
import type { Currency } from "@/lib/currency";

export function buildCurrencyHref(currentParams: URLSearchParams, currency: Currency): string {
  const params = new URLSearchParams(currentParams);
  params.set("currency", currency);
  return `?${params.toString()}`;
}

export default function CurrencyToggle({
  currency,
  currentParams,
}: {
  currency: Currency;
  currentParams: URLSearchParams;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex rounded-lg bg-neutral-100 p-1 text-sm font-medium">
        <Link
          href={buildCurrencyHref(currentParams, "krw")}
          className={`rounded-md px-3 py-1 ${
            currency === "krw" ? "bg-white text-neutral-900 shadow" : "text-neutral-500"
          }`}
        >
          ₩ KRW
        </Link>
        <Link
          href={buildCurrencyHref(currentParams, "aud")}
          className={`rounded-md px-3 py-1 ${
            currency === "aud" ? "bg-white text-neutral-900 shadow" : "text-neutral-500"
          }`}
        >
          $ AUD
        </Link>
      </div>
      <span className="text-xs text-neutral-400">Indicative — your card rate will differ.</span>
    </div>
  );
}
