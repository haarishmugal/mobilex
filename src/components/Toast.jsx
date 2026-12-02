import { useCart } from "../context/useCart.js";

function Toast() {
  const { toast, dismissToast, openDrawer } = useCart();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[70] flex max-w-sm items-center gap-3 rounded-xl border border-[#17212b]/10 bg-[#17212b] px-4 py-3 text-sm text-white shadow-lg sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${
          toast.tone === "info" ? "bg-slate-400" : "bg-[#56bdc5]"
        }`}
      />
      <p className="flex-1 font-medium leading-5">{toast.message}</p>
      {toast.message.includes("cart") && (
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openDrawer();
          }}
          className="shrink-0 text-xs font-bold text-[#56bdc5] hover:underline"
        >
          View
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="shrink-0 text-slate-400 hover:text-white"
      >
        &#215;
      </button>
    </div>
  );
}

export default Toast;
