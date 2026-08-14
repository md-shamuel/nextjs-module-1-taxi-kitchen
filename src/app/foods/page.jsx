import FoodCard from "../components/cards/FoodCard";
import FoodSearch from "../components/FoodSearch";
import style from '@/app/foods/foods.module.css'
const getFoodData = async (search) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search ?? ""}`
    ,{next:{revalidate:10}}
  );
  const data = await res.json();
  return data.foods;
};

export const metadata = {
  title: "All foods ",
  // title:{
  //   default:"my jj fooddfsd",
  //   template:"%s | taxi foods kitchen"
  // },
  description: "All foods lists",
};

const FoodPages = async ({ searchParams }) => {
  const { search } = await searchParams;
  const foods = await getFoodData(search);

  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Our Menu
        </h1>
         <p className={`mt-3 text-slate-400 ${style.textColor}`}>
          Freshly made dishes, ready when you are.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-md">
        <FoodSearch defaultValue={search} />
      </div>

      {foods.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="text-lg font-semibold text-slate-100">
            No items found
          </p>
          <p className="text-sm text-slate-400">
            Try a different search term.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FoodPages;
