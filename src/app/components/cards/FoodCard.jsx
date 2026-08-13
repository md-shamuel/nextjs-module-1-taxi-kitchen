import Link from "next/link";

const FoodCard = ({ food }) => {
  return (
    <div className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-sm transition-all hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-500/10">
      <div className="relative h-44 w-full overflow-hidden bg-slate-800">
        <img
          src={food.foodImg}
          alt={food.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-teal-300 backdrop-blur-sm">
          {food.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-2 min-h-[3.5rem] text-lg font-semibold leading-snug text-slate-100">
          {food.title}
        </h2>
        <span className="mt-1 text-lg font-semibold text-teal-400">
          ${(food.price / 100).toFixed(2)}
        </span>

        <div className="mt-4 flex items-center gap-2 border-t border-slate-800 pt-4">
          <Link
            href={`/foods/${food.id}`}
            className="flex-1 cursor-pointer rounded-full border border-slate-700 px-4 py-2 text-center text-sm font-medium text-slate-200 transition-colors hover:border-teal-500/40 hover:text-teal-300"
          >
            View Details
          </Link>
          <button className="flex-1 cursor-pointer rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
