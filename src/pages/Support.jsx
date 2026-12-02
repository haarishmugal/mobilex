import { useState } from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "../utils/seo.js";

function Support() {
  useDocumentTitle(
    "Support & Contact | MobileX",
    "Get help with orders, device compatibility, warranty, and returns."
  );

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    orderRef: "",
    topic: "compatibility",
    message: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#products"
          className="text-sm font-semibold text-[#087e8b] hover:underline"
        >
          &#8592; Back to store
        </Link>

        <div className="mt-5 border-b border-[#e3e9ed] pb-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            Customer care
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
            Support &amp; Compatibility Help
          </h1>
          <p className="mt-2 text-sm text-[#66737f]">
            Ask about phone model fit, bulk corporate orders, or warranty claims.
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <div className="rounded-xl border border-[#e3e9ed] bg-white p-5 shadow-2xs">
              <h2 className="text-base font-bold text-[#17212b]">
                Support Channels (Template)
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase text-[#66737f]">
                    Email
                  </dt>
                  <dd className="font-semibold text-[#17212b]">
                    support@mobilex.example
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase text-[#66737f]">
                    WhatsApp Desk
                  </dt>
                  <dd className="font-semibold text-[#17212b]">
                    +91 90000 00000 (Mon–Sat, 10 AM – 6 PM IST)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase text-[#66737f]">
                    Order Lookup
                  </dt>
                  <dd>
                    <Link
                      to="/track-order"
                      className="font-semibold text-[#087e8b] hover:underline"
                    >
                      Track an existing order &#8594;
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rounded-xl border border-[#e3e9ed] bg-white p-6 shadow-2xs">
            {submitted ? (
              <div className="py-8 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Preview logged
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#17212b]">
                  Inquiry preview received
                </h2>
                <p className="mt-2 text-sm text-[#53616d]">
                  Connect your helpdesk or email API (Resend / Freshdesk) to
                  deliver messages to your support inbox in production.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      orderRef: "",
                      topic: "compatibility",
                      message: "",
                    });
                  }}
                  className="mt-5 rounded-xl bg-[#087e8b] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#066b75]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-[#17212b]">
                  Send a message
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-bold uppercase text-[#66737f]">
                    Your name
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b]"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase text-[#66737f]">
                    Email
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b]"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-bold uppercase text-[#66737f]">
                    Topic
                    <select
                      value={form.topic}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, topic: e.target.value }))
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#dce4e8] bg-white px-3 text-sm font-normal text-[#17212b]"
                    >
                      <option value="compatibility">Device compatibility</option>
                      <option value="order">Order / Delivery</option>
                      <option value="warranty">Warranty / Replacement</option>
                      <option value="bulk">Bulk / B2B order</option>
                    </select>
                  </label>
                  <label className="block text-xs font-bold uppercase text-[#66737f]">
                    Order ID (optional)
                    <input
                      type="text"
                      value={form.orderRef}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, orderRef: e.target.value }))
                      }
                      placeholder="MX-..."
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b]"
                    />
                  </label>
                </div>

                <label className="block text-xs font-bold uppercase text-[#66737f]">
                  Message
                  <textarea
                    required
                    rows="4"
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#dce4e8] p-3 text-sm font-normal text-[#17212b]"
                  />
                </label>

                <button
                  type="submit"
                  className="min-h-11 w-full rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]"
                >
                  Submit inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Support;
