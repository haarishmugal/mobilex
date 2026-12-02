import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center bg-[#f8fafb] px-4 py-14">
      <div className="max-w-md rounded-2xl border border-[#e3e9ed] bg-white p-8 text-center shadow-2xs">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#17212b]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#66737f]">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#087e8b] px-6 text-sm font-bold text-white hover:bg-[#066b75]"
        >
          Back to MobileX home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
