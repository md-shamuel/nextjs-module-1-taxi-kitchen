import { FoodGridSkeleton } from "../components/skeletons/Skeletons";

const Loading = () => {
  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Our Menu
        </h1>
        <p className="mt-3 text-slate-400">
          Freshly made dishes, ready when you are.
        </p>
      </div>

      <FoodGridSkeleton />
    </section>
  );
};

export default Loading;
