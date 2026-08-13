import Link from "next/link";

const Page = () => {
  return (
    <section className="flex flex-1 items-center justify-center px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1 text-sm text-teal-300">
          Open now · Fast delivery
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-100 sm:text-6xl">
          Welcome to <span className="text-teal-400">Taxi Kitchen</span>
        </h1>

        <p className="mt-4 text-lg text-slate-400">
          Hearty meals, made fast, delivered fresh — straight to your door.
          Browse our menu and taste the difference.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/foods"
            className="rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
          >
            View Foods
          </Link>
          <Link
            href="/reviews"
            className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800"
          >
            See Reviews
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Page;
