"use client";

import { useRouter } from "next/navigation";

export default function RequestBookingButton({ confirmHrefBase }: { confirmHrefBase: string }) {
  const router = useRouter();

  function handleClick() {
    const ref = `HP-${Date.now().toString(36).toUpperCase()}`;
    router.push(`${confirmHrefBase}&ref=${ref}`);
  }

  return (
    <button
      onClick={handleClick}
      className="w-full rounded-lg bg-emerald-700 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
    >
      Request booking
    </button>
  );
}
