import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import {
  INDEXED_JUSTDIAL_REVIEWS,
  PLATFORM_RATINGS,
  REVIEW_THEMES,
} from '../data/gymData';

type ReviewFilter = 'all' | 'with-notes' | 'five-star' | 'mid-star' | 'one-star';
type SortOrder = 'highest' | 'lowest';

const FILTER_TABS: { id: ReviewFilter; label: string }[] = [
  { id: 'all', label: 'All (13)' },
  { id: 'with-notes', label: 'With Notes (6)' },
  { id: 'five-star', label: '5 Stars (9)' },
  { id: 'mid-star', label: '3–4 Stars (2)' },
  { id: 'one-star', label: '1 Star (2)' },
];

function StarRow({ rating }: { rating: number }) {
  const filledCount = Math.round(rating);
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          className={`w-3.5 h-3.5 ${
            index <= filledCount
              ? 'fill-[#e84e1b] text-[#e84e1b]'
              : 'fill-transparent text-[#cbd5e1]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('highest');

  const filteredReviews = useMemo(() => {
    const base = INDEXED_JUSTDIAL_REVIEWS.filter((review) => {
      if (filter === 'with-notes') return review.note !== null;
      if (filter === 'five-star') return review.rating === 5;
      if (filter === 'mid-star') return review.rating >= 3 && review.rating <= 4;
      if (filter === 'one-star') return review.rating === 1;
      return true;
    });

    return [...base].sort((a, b) => {
      if (sortOrder === 'highest') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return (b.note ? 1 : 0) - (a.note ? 1 : 0);
      }
      if (a.rating !== b.rating) return a.rating - b.rating;
      return (b.note ? 1 : 0) - (a.note ? 1 : 0);
    });
  }, [filter, sortOrder]);

  // Repeat short result sets so each marquee half is wide enough to fill the strip.
  const marqueeItems = useMemo(() => {
    if (filteredReviews.length === 0) return [];
    const repeatCount = Math.max(1, Math.ceil(6 / filteredReviews.length));
    return Array.from({ length: repeatCount }, () => filteredReviews).flat();
  }, [filteredReviews]);

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-[#f1f3f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top split: Platform ratings breakdown + Key review themes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="eyebrow">Verified Directory Consensus · 499 Combined Ratings</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] text-[#0f172a]">
                Rated 4.8 Across Raipur&apos;s Major Fitness Directories.
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                Consistent high scores across Google Maps, LyfSkills, CGWebs, magicpin, and
                Justdial reflect day-to-day maintenance, supportive coaching, and fair neighborhood
                pricing.
              </p>
            </div>

            <div className="pt-4 border-t border-[#dce3ec] space-y-3">
              <h3 className="text-sm font-semibold text-[#0f172a]">
                Key Member Review Themes
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1e293b]">
                {REVIEW_THEMES.map((theme) => (
                  <li key={theme} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#e84e1b] font-mono text-xs mt-1 shrink-0"
                    >
                      —
                    </span>
                    <span className="leading-relaxed">{theme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Platform Breakdown Table */}
          <div className="lg:col-span-7 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#dce3ec] bg-white flex items-center justify-between gap-4">
              <h3 className="text-base font-semibold text-[#0f172a]">
                Platform Ratings Breakdown
              </h3>
              <span className="text-xs font-mono text-[#64748b]">Scale: 5.0 max</span>
            </div>

            <div className="divide-y divide-[#dce3ec]">
              {PLATFORM_RATINGS.map((item) => {
                const widthPct = Math.round((item.rating / item.maxRating) * 100);
                return (
                  <div
                    key={item.platform}
                    className="px-6 py-4 grid grid-cols-12 items-center gap-4 bg-white"
                  >
                    <div className="col-span-5 sm:col-span-4">
                      <p className="text-sm font-semibold text-[#0f172a]">{item.platform}</p>
                      <p className="text-xs text-[#64748b] tabular-nums">{item.countLabel}</p>
                    </div>

                    <div className="col-span-4 sm:col-span-5">
                      <div
                        className="h-2 w-full bg-[#eef2f6] rounded-full overflow-hidden"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full bg-[#e84e1b] rounded-full"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="col-span-3 text-right font-mono text-sm sm:text-base font-semibold text-[#0f172a] tabular-nums">
                      {item.rating.toFixed(1)}{' '}
                      <span className="text-xs text-[#64748b] font-normal">/ 5</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom: Filterable Indexed Individual Reviews (Justdial) */}
        <div className="pt-10 border-t border-[#dce3ec] space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f172a]">
                Indexed Individual Reviews (Justdial)
              </h3>
              <p className="text-sm text-[#475569]">
                Complete, unfiltered log of 13 indexed Justdial member reviews — including both
                5-star endorsements and lower ratings. Hover the strip to pause.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter segmented control */}
              <div
                role="tablist"
                aria-label="Filter Justdial reviews"
                className="inline-flex items-center gap-1 p-1 bg-[#eef2f6] border border-[#dce3ec] rounded-md overflow-x-auto max-w-full"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(tab.id)}
                      className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e84e1b] ${
                        isActive
                          ? 'bg-[#e84e1b] text-white font-semibold'
                          : 'text-[#475569] hover:text-[#0f172a]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Sort selector */}
              <button
                type="button"
                onClick={() =>
                  setSortOrder((prev) => (prev === 'highest' ? 'lowest' : 'highest'))
                }
                className="px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#0f172a] bg-[#eef2f6] hover:bg-[#eef2f6] border border-[#dce3ec] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
              >
                Sort: {sortOrder === 'highest' ? 'Highest Rated' : 'Lowest Rated'}
              </button>
            </div>
          </div>

          {/* Review cards marquee — two identical halves make the loop seamless */}
          <div className="review-marquee">
            <div className="review-marquee-track">
              {[0, 1].map((half) => (
                <div
                  key={half}
                  className="flex items-stretch"
                  aria-hidden={half === 1 ? 'true' : undefined}
                >
                  {marqueeItems.map((review, index) => (
                    <article
                      key={`${review.id}-${index}`}
                      className="w-[300px] sm:w-[340px] shrink-0 mr-5 bg-[#ffffff] border border-[#dce3ec] rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold text-[#0f172a] truncate">
                              {review.author}
                            </h4>
                            <p className="text-xs text-[#64748b] mt-0.5">
                              {review.source} · {review.timeframe}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#0f172a] tabular-nums shrink-0">
                            {review.rating.toFixed(1)} / 5
                          </span>
                        </div>

                        <StarRow rating={review.rating} />

                        <p
                          className={`text-sm leading-relaxed ${
                            review.note ? 'text-[#1e293b]' : 'text-[#64748b] italic'
                          }`}
                        >
                          {review.note ?? 'Rating submitted without written commentary.'}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
