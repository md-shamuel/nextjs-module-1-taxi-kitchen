"use client";
import { useRouter, useSearchParams } from "next/navigation";

const FoodSearch = ({ defaultValue }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.search.value.trim();

    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    router.push(`/foods?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        name="search"
        defaultValue={defaultValue}
        placeholder="Search for a dish..."
        className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500/40 focus:outline-none"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-full bg-teal-500 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
      >
        Search
      </button>
    </form>
  );
};

export default FoodSearch;
