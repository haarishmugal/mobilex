import { Link } from "react-router-dom";
import { useDocumentTitle } from "../utils/seo.js";

const POLICY_CONTENT = {
  "shipping-returns": {
    eyebrow: "Store policy template",
    title: "Shipping & Returns",
    summary:
      "Draft fulfillment, dispatch, and 7-day replacement policy ready for your business details before launch.",
    sections: [
      {
        heading: "Order Dispatch & Delivery",
        body: "Orders placed before 2:00 PM IST are scheduled for dispatch within 24–48 business hours. Metro PIN codes typically arrive in 2–3 business days; rest-of-India deliveries take 3–7 business days. Free demo shipping applies on eligible orders above ₹999.",
      },
      {
        heading: "Returns & Replacements",
        body: "Defective, damaged-in-transit, or wrong-model items are eligible for a 7-day replacement or refund from the delivery date. Customers should retain original packaging and share an unboxing photo/video via our Support page.",
      },
      {
        heading: "Cancellations",
        body: "Orders can be cancelled before dispatch from the Track Order or Support desk. Once handed over to the courier, cancellation follows the return/RTO process.",
      },
    ],
  },
  warranty: {
    eyebrow: "Product coverage template",
    title: "Warranty & Quality",
    summary:
      "Standard warranty terms for MobileX chargers, cables, power banks, and audio accessories (subject to approved supplier terms).",
    sections: [
      {
        heading: "Electronics Coverage",
        body: "GaN chargers, braided cables, power banks, and audio products include coverage against manufacturing defects once supplier warranty terms are finalized in docs/commerce-launch-inputs.md.",
      },
      {
        heading: "Exclusions",
        body: "Physical breakage, liquid damage outside stated IPX ratings, unauthorized repairs, and normal wear-and-tear on phone cases or screen protectors are excluded.",
      },
    ],
  },
  privacy: {
    eyebrow: "Privacy template",
    title: "Privacy Policy",
    summary:
      "How browser storage, analytics consent, and checkout information are handled.",
    sections: [
      {
        heading: "Local Browser Storage",
        body: "This storefront saves your shopping cart, wishlist, device selection, and demo order history locally in your browser so your session persists across refreshes.",
      },
      {
        heading: "Analytics & Consent",
        body: "Optional storefront events (such as product views and add-to-cart actions) only trigger after explicit consent. Personal data and payment credentials are never included in analytics payloads.",
      },
      {
        heading: "Payments & Security",
        body: "Live payment processing requires an external PCI-compliant gateway (such as Razorpay) configured via environment variables on the server; card/UPI secrets are never stored in the browser.",
      },
    ],
  },
  terms: {
    eyebrow: "Terms template",
    title: "Terms of Service",
    summary:
      "Storefront terms template to finalize with your legal business name and GSTIN prior to launch.",
    sections: [
      {
        heading: "Business Entity Details (To Be Completed)",
        body: "Legal Entity: [MobileX Registered Business Name] · GSTIN: [To Be Configured] · Support Email: [support@mobilex.example]. Update these fields before enabling live checkout.",
      },
      {
        heading: "Pricing & Compatibility",
        body: "All prices are listed in INR. Customers should confirm exact phone model compatibility listed on each product detail page prior to ordering.",
      },
    ],
  },
};

function PolicyPage({ type }) {
  const doc = POLICY_CONTENT[type] || POLICY_CONTENT.terms;

  useDocumentTitle(`${doc.title} | MobileX`, doc.summary);

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/#products"
          className="text-sm font-semibold text-[#087e8b] hover:underline"
        >
          &#8592; Back to store
        </Link>

        <article className="mt-5 rounded-2xl border border-[#e3e9ed] bg-white p-6 shadow-2xs sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            {doc.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b]">
            {doc.title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#53616d]">{doc.summary}</p>

          <aside
            className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950"
            role="note"
          >
            <strong>Launch template:</strong> Review and replace placeholder
            business policies and registration details before going live.
          </aside>

          <div className="mt-7 space-y-6 border-t border-[#e3e9ed] pt-6">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-[#17212b]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#53616d]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}

export default PolicyPage;
