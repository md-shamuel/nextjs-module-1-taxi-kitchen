import { Black_Ops_One } from "next/font/google";
import ReviewCard from "../components/cards/ReviewCard";

const blackOpsOne = Black_Ops_One({
  weight: "400",
  subsets: ["latin"],
});

const getReviewData = async () => {
  const res = await fetch("https://taxi-kitchen-api.vercel.app/api/v1/reviews");
  const data = await res.json();
  return data.reviews || [];
};
export const metadata = {
  // title: "All foods ",
  title:{
  absolute:"Clients reviews"
  },
  description: "All reviews of clients",
};

const ReviewPage = async () => {
  const reviews = await getReviewData();

  return (
    <section
      className={`${blackOpsOne.className} mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-16 text-center sm:px-6`}
    >
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Customer Reviews
      </h1>

      <div className="mt-10 grid w-full grid-cols-1 gap-6 text-left sm:grid-cols-2">
        {reviews.map((rev) => (
          <ReviewCard key={rev.id} data={rev} />
        ))}
      </div>
    </section>
  );
};

export default ReviewPage;
