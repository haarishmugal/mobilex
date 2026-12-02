import Reveal from "./Reveal.jsx";

const pillars = [
  {
    title: "Curated Compatibility",
    copy: "Filter instantly by MagSafe, iPhone, Android, or universal USB-C power standards.",
    icon: (
      <path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    ),
  },
  {
    title: "Variant & Spec Clarity",
    copy: "Inspect wattage ratings, materials, and finishes before adding items to your cart.",
    icon: (
      <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    ),
  },
  {
    title: "Persistent Cart & Wishlist",
    copy: "Your saved items, cart variants, and demo promo codes stay ready in your browser.",
    icon: (
      <path d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
    ),
  },
];

function WhyChooseUs() {
  return (
    <section
      id="about"
      className="border-t border-[#e3e9ed] bg-white px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            Why MobileX
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#17212b] sm:text-3xl">
            A straightforward way to shop accessories
          </h2>
        </Reveal>

        <ul className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {pillars.map(({ title, copy, icon }, index) => (
            <Reveal key={title} delay={index * 60}>
              <li className="h-full rounded-xl border border-[#e3e9ed] bg-[#f8fafb] p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#eef8f9] text-[#087e8b]">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    {icon}
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#17212b]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#66737f]">{copy}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyChooseUs;
