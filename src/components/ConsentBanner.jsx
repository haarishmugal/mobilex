import { useState } from "react";
import { Link } from "react-router-dom";
import { getAnalyticsConsent, setAnalyticsConsent } from "../utils/analytics.js";

function ConsentBanner() {
  const [consent, setConsent] = useState(() => getAnalyticsConsent());

  if (consent !== "unset") return null;

  const choose = (choice) => {
    setAnalyticsConsent(choice);
    setConsent(choice);
  };

  return (
    <aside
      aria-label="Privacy and analytics preferences"
      className="fixed bottom-4 left-4 z-[55] max-w-sm rounded-2xl border border-[#e3e9ed] bg-white p-4 shadow-xl sm:bottom-6 sm:left-6"
    >
      <p className="text-xs font-extrabold uppercase tracking-wider text-[#087e8b]">
        Privacy preferences
      </p>
      <p className="mt-1.5 text-xs leading-5 text-[#53616d]">
        MobileX uses browser storage for your cart and wishlist. Allow anonymous
        storefront analytics (no personal or payment data)?{" "}
        <Link to="/privacy" className="font-semibold text-[#087e8b] underline">
          Privacy notice
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="flex-1 rounded-lg bg-[#087e8b] px-3 py-2 text-xs font-bold text-white hover:bg-[#066b75]"
        >
          Allow
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="flex-1 rounded-lg border border-[#dce4e8] px-3 py-2 text-xs font-bold text-[#17212b] hover:border-[#087e8b]"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}

export default ConsentBanner;
