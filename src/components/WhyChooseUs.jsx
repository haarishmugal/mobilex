function WhyChooseUs() {
  const details = [
    ["Browse", "Filter by product category."],
    ["Compare", "See listed prices and product details."],
    ["Save", "Your cart stays in this browser."],
  ];

  return <section id="about" className="border-t border-[#e3e9ed] bg-white px-4 py-10 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <h2 className="text-xl font-extrabold tracking-tight text-[#17212b] sm:text-2xl">A straightforward way to shop</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3 sm:gap-6">
        {details.map(([title, copy]) => <li key={title} className="border-l-2 border-[#087e8b] pl-3">
          <h3 className="text-sm font-bold text-[#17212b]">{title}</h3>
          <p className="mt-1 text-sm text-[#66737f]">{copy}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}

export default WhyChooseUs;
