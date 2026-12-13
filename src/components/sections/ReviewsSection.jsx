import React from 'react';
import { MdStar } from 'react-icons/md';

import useReviews from '../../useReviews';

// Not a credential — it only builds the "see all reviews" link.
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID;

const Stars = ({ rating }) => (
  <span className="flex text-[#E8A100]" role="img" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <MdStar key={i} size={20} className={i < rating ? '' : 'text-outline-variant'} aria-hidden="true" />
    ))}
  </span>
);

const ReviewsSection = () => {
  const data = useReviews();
  const reviews = data?.reviews?.filter((r) => r.text) ?? [];

  // Nothing to show means no section at all.
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-24">
          <h2 className="display text-5xl text-ink">What homeowners say</h2>
          {data.rating && (
            <>
              <p className="display mt-6 text-8xl text-primary">{data.rating.toFixed(1)}</p>
              <Stars rating={Math.round(data.rating)} />
              <p className="mt-1 text-on-surface-variant">{data.total} reviews on Google</p>
            </>
          )}
          <a
            href={`https://search.google.com/local/reviews?placeid=${PLACE_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="state btn btn-outlined mt-6"
          >
            Read them on Google
          </a>
        </div>

        <ul className="columns-1 gap-4 sm:columns-2">
          {reviews.map((review, i) => (
            <li key={i} className="mb-4 break-inside-avoid rounded-xl border border-outline-variant bg-white p-6">
              <Stars rating={review.rating} />
              <blockquote className="mt-3 leading-relaxed">{review.text}</blockquote>
              <p className="mt-4 text-sm">
                <span className="font-bold">{review.name}</span>
                <span className="text-on-surface-variant">, {review.date}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ReviewsSection;
