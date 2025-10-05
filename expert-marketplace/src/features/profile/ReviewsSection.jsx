import React, { useState } from "react";
import Rating from "../../shared/ui/Rating";
import Avatar from "../../shared/ui/Avatar";
import Button from "../../shared/ui/Button";

const filterOptions = [
  "Most Recent",
  "Highest Rated",
  "Lowest Rated",
  "Most Helpful",
];

function ReviewsSection({ expert, reviews }) {
  const [filter, setFilter] = useState(filterOptions[0]);
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const filteredReviews = reviews.slice(0, page * pageSize);

  // Star distribution mock
  const starDist = [
    { stars: 5, percent: 80 },
    { stars: 4, percent: 15 },
    { stars: 3, percent: 3 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold mb-6">Client Testimonials</h3>
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <Rating value={expert.rating} readonly size="lg" />
          <span className="text-lg font-bold mt-2">{expert.reviewCount} reviews</span>
        </div>
        <div className="flex-1">
          {starDist.map((dist) => (
            <div key={dist.stars} className="flex items-center gap-2 mb-2">
              <span className="text-yellow-400 font-bold">{dist.stars}★</span>
              <div className="flex-1 h-3 bg-gray-200 rounded">
                <div className="h-3 rounded bg-vibrant-teal" style={{ width: `${dist.percent}%` }} />
              </div>
              <span className="text-gray-500 text-xs">{dist.percent}%</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border rounded px-2 py-1">
          {filterOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <Button variant="accent" size="sm">Write a Review</Button>
      </div>
      <div className="flex flex-col gap-6">
        {filteredReviews.map((r) => (
          <div key={r.id} className="bg-gray-50 rounded-lg p-4 shadow flex gap-4">
            <Avatar name={r.reviewerName} size="sm" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{r.reviewerName}</span>
                <span className="text-gray-500 text-xs">{r.reviewerTitle}</span>
                {r.verified && <span className="bg-vibrant-teal text-white text-xs px-2 py-1 rounded-full ml-2">Verified</span>}
              </div>
              <div className="flex items-center gap-2">
                <Rating value={r.rating} readonly size="sm" />
                <span className="text-gray-400 text-xs">{r.date}</span>
              </div>
              <p className="text-gray-700 mt-2">{r.text}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-gray-500">Helpful ({Math.floor(Math.random() * 20)})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredReviews.length < reviews.length && (
        <div className="flex justify-center mt-6">
          <Button variant="primary" size="md" onClick={() => setPage(page + 1)}>Load More</Button>
        </div>
      )}
    </section>
  );
}

export default ReviewsSection;
