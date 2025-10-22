import React from "react";
import { CiBookmark } from "react-icons/ci";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    thumbnail_url,
    rating,
    total_view,
    details,
  } = news;

  const formattedDate = new Date(news.author.published_date).toLocaleDateString()

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300 rounded-2xl border border-gray-200 mb-5">
      {/* Author and Share */}
      <div className="flex bg-base-200 justify-between items-center px-5 pt-5 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-gray-800">
              {author?.name || "Unknown Author"}
            </h2>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div>
            <button className="btn btn-ghost btn-circle text-gray-500 hover:text-primary">
          <CiBookmark size={20}/>
        </button>
        <button className="btn btn-ghost btn-circle text-gray-500 hover:text-primary">
          <FaShareAlt size={15}/>
        </button>
        </div>
      </div>

      {/* News Content */}
      <div className="px-5 pt-4 pb-2">
        <h3 className="font-bold text-lg text-gray-900 hover:text-primary cursor-pointer">
          {title}
        </h3>
      </div>

      <figure className="px-5">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl h-48 w-full object-cover"
        />
      </figure>

      <div className="px-5 py-3">
        <p className="text-sm text-gray-600 line-clamp-3">
          {details.slice(0, 150)}...
        </p>
        <button className="text-primary font-semibold text-sm mt-2 hover:underline">
          <Link to={`/news-details/${id}`}>Read More</Link>
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 flex justify-between items-center px-5 py-3">
        <div className="flex items-center gap-2 text-yellow-500">
          {[...Array(Math.round(rating?.number || 0))].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 text-sm ml-1">
            {rating?.number?.toFixed(1) || "0.0"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <FaEye />
          <span className="text-sm">{total_view || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
