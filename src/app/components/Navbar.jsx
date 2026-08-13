import Link from "next/link";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500 text-lg font-bold text-slate-950 transition-transform group-hover:scale-105">
            🚕
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-100">
            Taxi Kitchen
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/foods"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            Foods
          </Link>
          <Link
            href="/reviews"
            className="rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
          >
            Reviews
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
