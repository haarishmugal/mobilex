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
      className="relative overflow-hidden bg-gray-50 px-4 py-16 sm:py-20 lg:px-8"
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================= HEADING ================= */}

        <div className="mx-auto mb-12 max-w-2xl text-center">

          {/* Small Label */}

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">

            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Explore Our Store
            </span>

          </div>

          {/* Heading */}

          <h2 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Shop By{" "}
            <span className="text-blue-600">
              Category
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Find everything you need to upgrade, protect and
            power your mobile devices.
          </p>

        </div>


        {/* ================= CATEGORY GRID ================= */}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >

              {/* Blue Hover Background */}

              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blue-50 opacity-0 transition duration-300 group-hover:opacity-100" />


              {/* ================= ICON ================= */}

              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-3xl shadow-sm transition duration-300 group-hover:scale-110 group-hover:bg-blue-50">

                <span className="transition duration-300 group-hover:scale-110">
                  {category.icon}
                </span>

              </div>


              {/* ================= NAME ================= */}

              <h3 className="relative text-sm font-black text-gray-900 transition duration-300 group-hover:text-blue-600 sm:text-base">
                {category.name}
              </h3>


              {/* ================= DESCRIPTION ================= */}

              <p className="relative mt-2 text-xs leading-5 text-gray-500">
                {category.description}
              </p>


              {/* ================= PRODUCT COUNT ================= */}

              <div className="relative mt-4 border-t border-gray-100 pt-3">

                <p className="text-[11px] font-bold text-gray-400 transition duration-300 group-hover:text-blue-500">
                  {category.count}
                </p>

              </div>


              {/* ================= ARROW ================= */}

              <div className="mt-3 flex items-center justify-center">

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-50 text-sm text-gray-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  →
                </span>

              </div>

            </button>
          ))}

        </div>


        {/* ================= BOTTOM FEATURE ================= */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-sm sm:flex-row">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-xl">
              ✨
            </div>

            <div>

              <p className="text-sm font-bold text-gray-900">
                Quality Accessories For Every Device
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Carefully selected products at great prices.
              </p>

            </div>

          </div>


          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-xs font-bold text-white transition duration-300 hover:bg-blue-600"
          >
            View All Products

            <span>
              →
            </span>

          </a>

        </div>

      </div>
    </section>
  );
}

export default CategorySection;