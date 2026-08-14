import Image from "next/image";
import Link from "next/link";

export function generateStaticParams() {
  return [{ foodId: '52959' }, { foodId: '52854' }, { foodId: '52855' }]
}

const getFood = async (foodId) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${foodId}`
  );
  const data = await res.json();
  return data.details;
};

export async function generateMetadata({ params }) {
  const { foodId } = await params;
  const food = await getFood(foodId);

  if (!food || !food.title) {
    return { title: "Food not found" };
  }

  return {
    title: food.title,
    description: food.category
      ? `${food.title} · ${food.category}`
      : food.title,
  };
}

const SingleFood = async ({ params }) => {
  const { foodId } = await params;
  const food = await getFood(foodId);
  if (!food || !food.title) {
    return (
      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">
          Food not found
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          We couldn&apos;t find the dish you&apos;re looking for.
        </p>
        <Link
          href="/foods"
          className="mt-6 rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
        >
          ← Back to menu
        </Link>
      </section>
    );
  }
  
  return (
    <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6">
      <Link
        href="/foods"
        className="text-sm font-medium text-slate-400 transition-colors hover:text-teal-300"
      >
        ← Back to menu
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <Image
            src={food.foodImg}
            alt={food.title}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            priority
            className="object-cover"
          />
        </div>

        <div className="flex flex-col">
          <span className="inline-flex w-fit rounded-full bg-teal-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-teal-300">
            {food.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-100">
            {food.title}
          </h1>
          {food.area && (
            <p className="mt-2 text-sm text-slate-400">
              Cuisine: {food.area}
            </p>
          )}
          <span className="mt-6 text-3xl font-semibold text-teal-400">
            ${(food.price / 100).toFixed(2)}
          </span>

          <div className="mt-8 flex items-center gap-3">
            <button className="flex-1 cursor-pointer rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400">
              Add to Cart
            </button>
            <Link
            prefetch={false}
              href="/foods"
              className="cursor-pointer rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500/40 hover:text-teal-300"
            >
              Keep Browsing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleFood;
