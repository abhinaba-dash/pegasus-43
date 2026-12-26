import content from '@/content.json';

export default function Reviews() {
  return (
    <section aria-labelledby="reviews" className="mt-11">
      <h2 id="reviews" className="font-display text-[1.75rem] leading-[1.15] font-black">Reviews</h2>
      {content.reviews.length === 0 && <p className="mt-2">No reviews yet.</p>}
      <ul className="mt-2">
        {content.reviews.map((review, i) => (
          <li key={i} className="border-b border-hair py-4">
            <p className="flex items-center gap-2.5 text-lg leading-normal">
              <span aria-hidden="true">{'★'.repeat(review.rating) + '☆'.repeat(5 - review.rating)}</span>
              <span className="sr-only">{review.rating} out of 5 stars</span>
              {review.sample && <span className="rounded bg-off px-2 py-0.5 text-[0.8125rem]">Sample</span>}
            </p>
            <h3 className="mt-1 font-bold">{review.title}</h3>
            <p>{review.text}</p>
            <p className="mt-1.5 text-sm leading-normal text-soft">
              {review.name}, bought {review.size}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
