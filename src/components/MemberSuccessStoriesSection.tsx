import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MEMBER_SUCCESS_STORIES,
  type SuccessStoryCategory,
} from '../data/gymData';
import type { PageId } from '../types/navigation';

interface MemberSuccessStoriesSectionProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

const STORY_FILTERS: ('All Stories' | SuccessStoryCategory)[] = [
  'All Stories',
  'Fat Loss',
  'Strength & Gain',
  'Group Fitness',
];

export function MemberSuccessStoriesSection({
  onNavigate,
  onSelectProgramForTrial,
}: MemberSuccessStoriesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All Stories' | SuccessStoryCategory>(
    'All Stories'
  );

  const visibleStories =
    activeFilter === 'All Stories'
      ? MEMBER_SUCCESS_STORIES
      : MEMBER_SUCCESS_STORIES.filter((story) => story.category === activeFilter);

  return (
    <section
      id="member-success-stories"
      aria-labelledby="success-stories-heading"
      className="py-16 lg:py-24 bg-[#eef2f6] border-b border-[#dce3ec]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Goal Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#dce3ec]">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Member Success Stories · Before &amp; After Highlights</p>
            <h2
              id="success-stories-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0f172a] [text-wrap:balance]"
            >
              Real Consistency. Measurable Before &amp; After Progress.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              See how neighborhood members from Amlihdih, New Rajendra Nagar, and Tikrapara turned
              structured morning and evening batches into lasting fat loss, strength, and mobility
              gains.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter success stories by training goal"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEEF3] rounded-md self-start lg:self-end"
          >
            {STORY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b] ${
                    isActive
                      ? 'bg-white text-[#0f172a] shadow-xs'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Before / After Story List — one full-width row per member */}
        <ol className="space-y-4">
          {visibleStories.map((story) => (
            <li key={story.id}>
              <article className="bg-white border border-[#e84e1b] hover:border-[#cf3f10] rounded-md p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-colors duration-150">
                {/* Left column: member identity + headline outcome */}
                <div className="lg:col-span-4 space-y-3 lg:border-r lg:border-[#dce3ec] lg:pr-6">
                  <p className="text-xs font-mono text-[#64748b] tabular-nums">
                    {story.index}. {story.category} · {story.duration}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-tight text-[#0f172a]">
                    {story.memberName}
                  </h3>
                  <p className="text-sm text-[#475569]">{story.memberProfile}</p>
                  <p className="text-xs font-mono text-[#64748b] tabular-nums">
                    {story.neighborhood} · {story.batchSlot}
                  </p>

                  <div className="pt-2 space-y-1">
                    <p className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#e84e1b] leading-none tabular-nums">
                      {story.headlineMetric}
                    </p>
                    <p className="text-xs font-mono text-[#475569] tabular-nums">
                      {story.supportingMetrics.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Right column: before / after narrative + approach */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#64748b]">Before Joining</p>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {story.beforeSummary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#0f172a]">
                        After {story.duration}
                      </p>
                      <p className="text-sm text-[#0f172a] leading-relaxed">
                        {story.afterSummary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#dce3ec] space-y-2">
                    <p className="text-xs font-semibold text-[#475569]">
                      Training Approach · {story.programTitle}
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {story.turningPoint}
                    </p>
                    <blockquote className="pt-1 text-sm italic text-[#0f172a] leading-relaxed">
                      “{story.memberQuote}”
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-[#dce3ec] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono text-[#64748b]">
                      Program: {story.programTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProgramForTrial(story.programTitle)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                    >
                      <span>Try Similar Program</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        {/* Transparent Context + Link to Verified Public Reviews */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#64748b] max-w-2xl leading-relaxed">
            Illustrative member journey highlights reflecting typical training goals at P1 Fitness
            Raipur. Individual results depend on training consistency, recovery, and nutrition.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] hover:text-[#e84e1b] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
          >
            <span>Read 172+ Verified Google &amp; Justdial Reviews</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
