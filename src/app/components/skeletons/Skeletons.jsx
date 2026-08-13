const FoodCardSkeleton = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <div className="h-44 w-full animate-pulse bg-slate-800" />
      <div className="flex flex-1 flex-col p-5">
        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-800" />
        <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-slate-800" />
        <div className="mt-2 h-5 w-14 animate-pulse rounded bg-slate-800" />
        <div className="mt-4 flex items-center gap-2 border-t border-slate-800 pt-4">
          <div className="h-9 flex-1 animate-pulse rounded-full bg-slate-800" />
          <div className="h-9 flex-1 animate-pulse rounded-full bg-slate-800" />
        </div>
      </div>
    </div>
  );
};

const FoodGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <FoodCardSkeleton key={i} />
      ))}
    </div>
  );
};

export { FoodCardSkeleton, FoodGridSkeleton };
export default FoodGridSkeleton;
