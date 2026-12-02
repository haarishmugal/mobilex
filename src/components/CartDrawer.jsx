import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { getCartUpsells } from "../services/orderService.js";
import { formatPrice } from "../utils/formatPrice.js";

function CartDrawer() {
  const {
    isDrawerOpen,
    closeDrawer,
    cartItems,
    cartCount,
    cartTotal,
    amountToFreeShipping,
    freeShippingThreshold,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const upsells = useMemo(() => getCartUpsells(cartItems, 2), [cartItems]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const progress = Math.min(
    100,
    Math.round((cartTotal / freeShippingThreshold) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-[#17212b]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={closeDrawer}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e3e9ed] px-5 py-4">
          <div>
            <h2
              id="cart-drawer-title"
              className="text-lg font-extrabold text-[#17212b]"
            >
              Your cart ({cartCount})
            </h2>
            <p className="text-xs text-[#66737f]">Saved automatically in browser</p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="grid h-9 w-9 place-items-center rounded-lg border border-[#e3e9ed] text-lg font-bold text-[#17212b] hover:border-[#087e8b]"
          >
            &#215;
          </button>
        </div>

        {cartItems.length > 0 && (
          <div className="border-b border-[#e3e9ed] bg-[#f8fafb] px-5 py-3">
            <p className="text-xs font-semibold text-[#17212b]">
              {amountToFreeShipping === 0
                ? "Free demo shipping unlocked!"
                : `Add ${formatPrice(amountToFreeShipping)} more for free demo shipping`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dce4e8]">
              <div
                className="h-full rounded-full bg-[#087e8b] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-base font-bold text-[#17212b]">
                Your cart is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#66737f]">
                Add chargers, cases, or earbuds from the catalog to preview your
                order here.
              </p>
              <Link
                to="/#products"
                onClick={closeDrawer}
                className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-3">
                {cartItems.map((item) => (
                  <li
                    key={item.cartKey}
                    className="flex gap-3 rounded-xl border border-[#e3e9ed] p-3"
                  >
                    <Link
                      to={`/product/${item.id}`}
                      onClick={closeDrawer}
                      className="h-18 w-18 shrink-0 overflow-hidden rounded-lg bg-[#edf2f4]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeDrawer}
                          className="line-clamp-1 text-sm font-bold text-[#17212b] hover:text-[#087e8b]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="text-xs font-semibold text-[#66737f] hover:text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#66737f]">
                        {item.selectedVariant}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex h-8 items-center rounded-lg border border-[#dce4e8]">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.cartKey)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="h-8 w-8 text-sm font-bold hover:bg-[#f3f7f8]"
                          >
                            &#8722;
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.cartKey)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="h-8 w-8 text-sm font-bold hover:bg-[#f3f7f8]"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm font-extrabold text-[#17212b]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {upsells.length > 0 && (
                <div className="rounded-xl border border-[#e3e9ed] bg-[#f8fafb] p-3.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#087e8b]">
                    Frequently paired with
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {upsells.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex items-center gap-2.5 rounded-lg bg-white p-2 border border-[#e3e9ed]"
                      >
                        <img
                          src={rec.image}
                          alt={rec.name}
                          className="h-11 w-11 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-[#17212b]">
                            {rec.name}
                          </p>
                          <p className="text-xs font-semibold text-[#66737f]">
                            {formatPrice(rec.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(rec, rec.variants?.[0]?.label, {
                              silent: true,
                            })
                          }
                          className="shrink-0 rounded-lg bg-[#eef8f9] px-2.5 py-1.5 text-xs font-bold text-[#087e8b] hover:bg-[#087e8b] hover:text-white"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-[#e3e9ed] bg-[#f8fafb] p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#66737f]">Subtotal</span>
              <span className="text-lg font-extrabold text-[#17212b]">
                {formatPrice(cartTotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#66737f]">
              Apply promo codes and preview shipping in cart or checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#dce4e8] bg-white px-4 text-sm font-bold text-[#17212b] hover:border-[#087e8b] hover:text-[#087e8b]"
              >
                View cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#087e8b] px-4 text-sm font-bold text-white hover:bg-[#066b75]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
