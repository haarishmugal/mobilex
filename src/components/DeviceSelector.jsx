import { useCart } from "../context/useCart.js";

const DEVICES = [
  { id: "all", label: "All devices" },
  { id: "iphone", label: "iPhone 15 / 16" },
  { id: "magsafe", label: "MagSafe" },
  { id: "android", label: "Samsung / Android" },
  { id: "usbc", label: "Universal USB-C" },
];

function DeviceSelector({ onSelect }) {
  const { selectedDevice, setSelectedDevice } = useCart();

  const handleChoose = (id) => {
    setSelectedDevice(id);
    if (onSelect) onSelect(id);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#cce4e7] bg-[#eef8f9] px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#087e8b] text-xs font-bold text-white">
          &#128241;
        </span>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087e8b]">
            Shop for your phone
          </p>
          <p className="text-xs text-[#53616d]">
            Filter or highlight accessories compatible with your device
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Select your device"
        className="flex flex-wrap gap-1.5"
      >
        {DEVICES.map((device) => (
          <button
            key={device.id}
            type="button"
            aria-pressed={selectedDevice === device.id}
            onClick={() => handleChoose(device.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              selectedDevice === device.id
                ? "border-[#087e8b] bg-[#087e8b] text-white"
                : "border-[#cce4e7] bg-white text-[#17212b] hover:border-[#087e8b]"
            }`}
          >
            {device.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DeviceSelector;
