import Reveal from "./Reveal.jsx";

const categories = [
  {
    id: 1,
    name: "Phone Cases",
    description: "Stylish & protective",
    count: "120+ Products",
    image:
      "https://images.unsplash.com/photo-1601593346740-925612772716?w=900&q=85",
  },
  {
    id: 2,
    name: "Audio",
    description: "Earbuds & headphones",
    count: "80+ Products",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900&q=85",
  },
  {
    id: 3,
    name: "Chargers",
    description: "Fast charging",
    count: "65+ Products",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&q=85",
  },
  {
    id: 4,
    name: "Power Banks",
    description: "Power anywhere",
    count: "45+ Products",
    image:
      "https://images.unsplash.com/photo-1609592424277-8c7d6a5e9c7d?w=900&q=85",
  },
  {
    id: 5,
    name: "Cables",
    description: "Strong & durable",
    count: "70+ Products",
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=900&q=85",
  },
  {
    id: 6,
    name: "Screen Protectors",
    description: "Protect your screen",
    count: "55+ Products",
    image:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=900&q=85",
  },
];

function CategorySection() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#f7f5f0] px-4 py-16 sm:py-20 lg:px-8 lg:py-24"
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

        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">

          {/* Label */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm sm:px-5 sm:py-2.5">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-600 sm:text-xs">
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

        </Reveal>


        {/* =================================================
            CATEGORY GRID
        ================================================= */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">

          {categories.map((category, index) => (

            <Reveal
              key={category.id}
              delay={index * 80}
              className="h-full"
            >

              <button
                type="button"
                className="group relative flex h-full min-h-[220px] w-full overflow-hidden rounded-[1.5rem] border border-white/50 bg-[#171717] text-left shadow-[0_10px_35px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.16)] sm:min-h-[260px]"
              >

                {/* =================================================
                    CATEGORY IMAGE
                ================================================= */}

                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />


                {/* =================================================
                    IMAGE OVERLAY
                ================================================= */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5 transition-all duration-500 group-hover:from-black/90 group-hover:via-black/40" />


                {/* =================================================
                    TOP ARROW
                ================================================= */}

                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-sm text-[#171717] shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-[#171717] group-hover:text-white sm:right-4 sm:top-4 sm:h-9 sm:w-9">
                  ↗
                </div>


                {/* =================================================
                    CATEGORY CONTENT
                ================================================= */}

                <div className="relative z-10 mt-auto w-full p-4 sm:p-5">

                  {/* Small label */}

                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-[9px]">
                    Collection
                  </p>


                  {/* Name */}

                  <h3 className="mt-1 font-serif text-lg font-bold leading-tight text-white sm:text-xl">
                    {category.name}
                  </h3>


                  {/* Description */}

                  <p className="mt-1 text-[10px] leading-4 text-white/70 sm:text-xs">
                    {category.description}
                  </p>


                  {/* Product Count */}

                  <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">

                    <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/60 sm:text-[9px]">
                      {category.count}
                    </span>

                    <span className="translate-x-0 text-xs text-white/60 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>

                  </div>

                </div>

              </button>

            </Reveal>

          ))}

        </div>


        {/* =================================================
            BOTTOM FEATURE
        ================================================= */}

        <Reveal className="mt-10 sm:mt-14">

          <div className="flex flex-col items-center justify-between gap-5 rounded-[1.5rem] border border-black/5 bg-white px-5 py-5 shadow-sm transition-all duration-300 hover:shadow-lg sm:flex-row sm:px-8 sm:py-6">

            {/* Left */}

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-transform duration-300 hover:scale-110">
                ✦
              </div>

              <div>

                <p className="font-serif text-sm font-bold text-[#171717] sm:text-lg">
                  Quality Accessories For Every Device
                </p>

                <p className="mt-1 text-[10px] text-gray-500 sm:text-sm">
                  Carefully selected products at great prices.
                </p>

              </div>

            </div>


            {/* Button */}

            <a
              href="#products"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#171717] px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl sm:w-auto"
            >
              <span>
                View All Products
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

          </div>

        </Reveal>

      </div>
    </section>
  );
}

export default CategorySection;