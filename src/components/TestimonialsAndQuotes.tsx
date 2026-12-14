import { useState } from 'react';
import { Star } from 'lucide-react';
import { QUOTES, REVIEWS } from '../data/catalog';

export function TestimonialsAndQuotes() {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const activeQuote = QUOTES[activeQuoteIdx];

  return (
    <section
      id="reviews"
      data-reveal-section
      className="bg-[#F7F4ED] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Customer Reviews */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
            Customer Reviews
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
            Trusted by Families,{' '}
            <span className="italic text-[#8C6B32]">Parishes &amp; Stockists</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-14px_rgba(10,10,10,0.14)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C9A86A] text-[#C9A86A]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-neutral-500">{review.product}</span>
                </div>

                <p className="mt-4 text-sm leading-[1.6] text-neutral-700">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-6 border-t border-black/8 pt-4">
                <p className="font-display text-sm font-bold text-[#0A0A0A]">{review.author}</p>
                <p className="text-xs text-neutral-500">
                  {review.role} · {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Mission Quotes */}
        <div className="mt-12 rounded-[24px] bg-white p-7 sm:p-12 shadow-[0_12px_36px_-14px_rgba(10,10,10,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68344]">
            In Our Words — What Drives the Work
          </p>

          <blockquote className="mt-5 font-display text-2xl font-extrabold leading-snug tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl text-balance">
            {activeQuote.quote}
          </blockquote>

          <p className="mt-4 text-sm font-medium text-neutral-600">
            {activeQuote.label} · <span className="text-[#8A6D3B]">{activeQuote.source}</span>
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {QUOTES.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveQuoteIdx(idx)}
                aria-pressed={idx === activeQuoteIdx}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 hover:scale-[1.03] cursor-pointer ${
                  idx === activeQuoteIdx
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-[#F8F6F1] text-[#0A0A0A] hover:bg-[#E7E2D8]'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
