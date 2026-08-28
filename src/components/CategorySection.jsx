import Reveal from "./Reveal.jsx";

const categories = [
  {
    id: 1,
    name: "Phone Cases",
    icon: "📱",
    description: "Stylish & protective",
    count: "120+ Products",
  },
  {
    id: 2,
    name: "Audio",
    icon: "🎧",
    description: "Earbuds & headphones",
    count: "80+ Products",
  },
  {
    id: 3,
    name: "Chargers",
    icon: "⚡",
    description: "Fast charging",
    count: "65+ Products",
  },
  {
    id: 4,
    name: "Power Banks",
    icon: "🔋",
    description: "Power anywhere",
    count: "45+ Products",
  },
  {
    id: 5,
    name: "Cables",
    icon: "🔗",
    description: "Strong & durable",
    count: "70+ Products",
  },
  {
    id: 6,
    name: "Screen Protectors",
    icon: "🛡️",
    description: "Protect your screen",
    count: "55+ Products",
  },
];

function CategorySection() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#f7f5f0] px-4 py-20 sm:py-24 lg:px-8"
    >
      {/* =====================================================
          BACKGROUND DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* =================================================
            SECTION HEADER
        ================================================= */}

        <div className="mx-auto mb-14 max-w-2xl text-center">

          {/* Small Label */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
              Explore Our Store
            </span>
          </div>

          {/* Heading */}

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
            Shop By{" "}
            <span className="italic">
              Category
            </span>
          </h2>

          {/* Decorative Line */}

          <div className="mx-auto mt-5 h-px w-16 bg-[#171717]" />

          {/* Description */}

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            Find everything you need to upgrade, protect and
            power your mobile devices.
          </p>

        </div>

        {/* =================================================
            CATEGORY GRID
        ================================================= */}

        <Reveal className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="group relative overflow-hidden rounded-[1.5rem] border border-black/5 bg-white p-5 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-black/10 hover:shadow-[0_25px_60px_rgba(0,0,0,0.10)] sm:p-6"
            >

              {/* =================================================
                  HOVER BACKGROUND
              ================================================= */}

              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#f1eee7] opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

              {/* =================================================
                  ICON
              ================================================= */}

              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f7f5f0] text-3xl shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#171717] group-hover:shadow-lg">

                <span className="transition-all duration-500 group-hover:scale-110 group-hover:grayscale">
                  {category.icon}
                </span>

              </div>

              {/* =================================================
                  CATEGORY NAME
              ================================================= */}

              <h3 className="relative font-serif text-base font-bold text-[#171717] transition-colors duration-300 group-hover:text-gray-600 sm:text-lg">
                {category.name}
              </h3>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p className="relative mt-2 text-xs leading-5 text-gray-500">
                {category.description}
              </p>

              {/* =================================================
                  PRODUCT COUNT
              ================================================= */}

              <div className="relative mt-5 border-t border-black/5 pt-4">

                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400 transition-colors duration-300 group-hover:text-[#171717]">
                  {category.count}
                </p>

              </div>

              {/* =================================================
                  ARROW
              ================================================= */}

              <div className="relative mt-4 flex justify-center">

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white text-sm text-gray-400 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-white">
                  →
                </span>

              </div>

            </button>
          ))}

        </Reveal>

        {/* =================================================
            BOTTOM FEATURE
        ================================================= */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-[1.5rem] border border-black/5 bg-white px-6 py-6 shadow-sm transition-all duration-300 hover:shadow-lg sm:flex-row sm:px-8">

          {/* Left */}

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-transform duration-300 hover:scale-110">
              ✦
            </div>

            <div>

              <p className="font-serif text-base font-bold text-[#171717] sm:text-lg">
                Quality Accessories For Every Device
              </p>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Carefully selected products at great prices.
              </p>

            </div>

          </div>

          {/* Button */}

          <a
            href="#products"
            className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
          >
            <span>
              View All Products
            </span>

            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default CategorySection;