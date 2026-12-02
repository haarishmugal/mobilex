import { Link } from "react-router-dom";

function Hero() {
  const highlights = [
    ["18+ Essentials", "Across 8 accessory categories"],
    ["MagSafe & USB-C", "Clear device compatibility tags"],
    ["Instant Cart", "Saved automatically in browser"],
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#e3e9ed] bg-white"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cce4e7] bg-[#eef8f9] px-3.5 py-1 text-xs font-bold uppercase tracking-[.14em] text-[#087e8b]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#087e8b]" />
            Phone accessories, made easy
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-.045em] text-[#17212b] sm:text-5xl lg:text-6xl">
            Everyday gear built for{" "}
            <span className="text-[#087e8b]">your phone.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#53616d] sm:text-lg">
            Explore MagSafe cases, GaN fast chargers, braided USB-C cables,
            screen guards, and wireless audio in one streamlined storefront.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/#products"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#087e8b] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#066b75] hover:shadow-md"
            >
              Shop all products
              <span aria-hidden="true" className="ml-2.5">
                &#8594;
              </span>
            </Link>
            <Link
              to="/#categories"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d5dfe3] bg-white px-6 text-sm font-bold text-[#17212b] transition-colors hover:border-[#087e8b] hover:text-[#087e8b]"
            >
              Browse categories
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e3e9ed] pt-6">
            {highlights.map(([title, sub]) => (
              <div key={title}>
                <dt className="text-xs font-extrabold text-[#17212b] sm:text-sm">
                  {title}
                </dt>
                <dd className="mt-0.5 text-[11px] leading-4 text-[#66737f] sm:text-xs">
                  {sub}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-w-0">
          <div className="overflow-hidden rounded-2xl border border-[#e3e9ed] bg-[#edf2f4] shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=1200&q=85"
              alt="Curated wireless audio and mobile accessories from MobileX"
              className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
            />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#e3e9ed] bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:mt-0">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#087e8b]">
                Featured Drop
              </p>
              <p className="text-sm font-bold text-[#17212b]">
                65W GaN Chargers &amp; MagSafe Gear
              </p>
            </div>
            <Link
              to="/#products"
              className="shrink-0 rounded-lg bg-[#17212b] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#087e8b]"
            >
              Explore
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
