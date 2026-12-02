import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { findOrderByRef, loadOrders } from "../services/orderService.js";
import { formatPrice } from "../utils/formatPrice.js";
import { useDocumentTitle } from "../utils/seo.js";

const STAGES = [
  { title: "Order placed", copy: "Preview order recorded and verified." },
  { title: "Packed", copy: "Items quality-checked and sealed." },
  { title: "Dispatched", copy: "Handed over to courier partner." },
  { title: "Delivered", copy: "Delivered to shipping address." },
];

function TrackOrder() {
  useDocumentTitle(
    "Track Order | MobileX",
    "Look up your MobileX demo order status and GST invoice breakdown."
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("order") || "MX-DEMO01";
  const [query, setQuery] = useState(initialQuery);
  const [selectedOrder, setSelectedOrder] = useState(() =>
    findOrderByRef(initialQuery)
  );
  const [notFound, setNotFound] = useState(false);

  const recentOrders = loadOrders().slice(0, 4);

  const handleLookup = (event) => {
    event.preventDefault();
    const cleaned = query.trim().toUpperCase();
    const match = findOrderByRef(cleaned);
    if (match) {
      setSelectedOrder(match);
      setNotFound(false);
      setSearchParams({ order: match.orderRef }, { replace: true });
    } else {
      setSelectedOrder(null);
      setNotFound(true);
    }
  };

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/#products"
          className="text-sm font-semibold text-[#087e8b] hover:underline"
        >
          &#8592; Back to store
        </Link>

        <div className="mt-5 border-b border-[#e3e9ed] pb-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            Order lookup
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
            Track your order
          </h1>
          <p className="mt-2 text-sm text-[#66737f]">
            Enter a preview order ID from checkout or try{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("MX-DEMO01");
                setSelectedOrder(findOrderByRef("MX-DEMO01"));
                setNotFound(false);
              }}
              className="font-bold text-[#087e8b] underline"
            >
              MX-DEMO01
            </button>
            .
          </p>
        </div>

        <form
          onSubmit={handleLookup}
          className="mt-6 flex flex-col gap-3 rounded-xl border border-[#e3e9ed] bg-white p-4 shadow-2xs sm:flex-row"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID (e.g. MX-DEMO01)"
            aria-label="Order reference ID"
            className="h-11 flex-1 rounded-lg border border-[#dce4e8] px-3 text-sm uppercase outline-none focus:border-[#087e8b]"
          />
          <button
            type="submit"
            className="h-11 rounded-lg bg-[#087e8b] px-6 text-sm font-bold text-white hover:bg-[#066b75]"
          >
            Track order
          </button>
        </form>

        {recentOrders.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#66737f]">
            <span>Saved orders:</span>
            {recentOrders.map((order) => (
              <button
                key={order.orderRef}
                type="button"
                onClick={() => {
                  setQuery(order.orderRef);
                  setSelectedOrder(order);
                  setNotFound(false);
                  setSearchParams({ order: order.orderRef }, { replace: true });
                }}
                className="rounded-md border border-[#dce4e8] bg-white px-2.5 py-1 font-bold text-[#17212b] hover:border-[#087e8b] hover:text-[#087e8b]"
              >
                {order.orderRef}
              </button>
            ))}
          </div>
        )}

        {notFound && (
          <div className="mt-6 rounded-xl border border-[#e3e9ed] bg-white p-6 text-center">
            <p className="font-bold text-[#17212b]">Order ID not found</p>
            <p className="mt-1 text-sm text-[#66737f]">
              Only orders placed in this browser session or MX-DEMO01 are stored
              locally in demo mode.
            </p>
          </div>
        )}

        {selectedOrder && (
          <section className="mt-6 space-y-6 rounded-2xl border border-[#e3e9ed] bg-white p-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e9ed] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#087e8b]">
                  Reference #{selectedOrder.orderRef}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#17212b]">
                  {selectedOrder.customer?.fullName || "Customer"} ·{" "}
                  {selectedOrder.customer?.city || ""}
                </h2>
              </div>
              <span className="rounded-full bg-[#eef8f9] px-3 py-1 text-xs font-bold text-[#087e8b]">
                {selectedOrder.mode === "live-razorpay"
                  ? "Live order"
                  : "Demo preview"}
              </span>
            </div>

            <ol className="grid gap-3 sm:grid-cols-4">
              {STAGES.map((stage, idx) => {
                const done = idx <= (selectedOrder.statusIndex ?? 0);
                return (
                  <li
                    key={stage.title}
                    className={`rounded-xl border p-3.5 ${
                      done
                        ? "border-[#087e8b] bg-[#eef8f9]"
                        : "border-[#e3e9ed] bg-[#f8fafb] opacity-70"
                    }`}
                  >
                    <p className="text-xs font-extrabold text-[#17212b]">
                      {done ? "✓ " : `${idx + 1}. `}
                      {stage.title}
                    </p>
                    <p className="mt-1 text-xs text-[#53616d]">{stage.copy}</p>
                  </li>
                );
              })}
            </ol>

            <div className="grid gap-6 border-t border-[#e3e9ed] pt-5 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-[#17212b]">Items</h3>
                <ul className="mt-3 divide-y divide-[#e3e9ed]">
                  {selectedOrder.summary?.verifiedItems?.map((item) => (
                    <li
                      key={`${item.id}-${item.selectedVariant}`}
                      className="flex justify-between gap-3 py-2.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#17212b]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#66737f]">
                          {item.selectedVariant} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-[#17212b]">
                        {formatPrice(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#e3e9ed] bg-[#f8fafb] p-4 text-sm">
                <h3 className="font-bold text-[#17212b]">
                  Invoice Summary (Demo GST)
                </h3>
                <dl className="mt-3 space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-[#66737f]">Subtotal</dt>
                    <dd className="font-semibold">
                      {formatPrice(selectedOrder.summary?.subtotal || 0)}
                    </dd>
                  </div>
                  {(selectedOrder.summary?.discountAmount || 0) > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <dt>Discount ({selectedOrder.summary.promoCode})</dt>
                      <dd className="font-semibold">
                        -{formatPrice(selectedOrder.summary.discountAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#66737f]">Shipping</dt>
                    <dd className="font-semibold">
                      {selectedOrder.summary?.shippingCost === 0
                        ? "Free"
                        : formatPrice(selectedOrder.summary?.shippingCost || 0)}
                    </dd>
                  </div>
                  {(selectedOrder.summary?.codFee || 0) > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-[#66737f]">COD handling fee</dt>
                      <dd className="font-semibold">
                        {formatPrice(selectedOrder.summary.codFee)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-[#66737f]">
                    <dt>Included GST (18%)</dt>
                    <dd>{formatPrice(selectedOrder.summary?.includedGst || 0)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#e3e9ed] pt-2 text-base font-extrabold text-[#17212b]">
                    <dt>Total</dt>
                    <dd>{formatPrice(selectedOrder.summary?.total || 0)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default TrackOrder;
