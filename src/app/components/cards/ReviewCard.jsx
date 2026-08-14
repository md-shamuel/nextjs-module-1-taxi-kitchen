import Image from "next/image";
import React from "react";

const ReviewCard = ({ data }) => {
  const { user, photo, rating, review, likes, date } = data;

  return (
    <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center gap-3">
        <Image
          src={photo}
          alt={user}
          width={48}
          height={48}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-slate-100">{user}</p>
          <p className="text-xs text-slate-500">
            {new Date(date).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="mt-3 text-teal-400" aria-label={`${rating} out of 5 stars`}>
        {"★".repeat(rating)}
        <span className="text-slate-700">{"★".repeat(5 - rating)}</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">{review}</p>

      {likes?.length > 0 && (
        <p className="mt-4 text-xs text-slate-500">
          {likes.length} {likes.length === 1 ? "person" : "people"} found this helpful
        </p>
      )}
    </div>
  );
};

export default ReviewCard;
