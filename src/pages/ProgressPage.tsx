import { ArrowRight } from 'lucide-react';
import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { MemberSuccessStoriesSection } from '../components/MemberSuccessStoriesSection';
import type { PageId } from '../types/navigation';

interface ProgressPageProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

export function ProgressPage({
  onNavigate,
  onBookTrial,
  onSelectProgramForTrial,
}: ProgressPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Progress & Transformations" onNavigate={onNavigate} />

      <MemberSuccessStoriesSection
        onNavigate={onNavigate}
        onSelectProgramForTrial={onSelectProgramForTrial}
      />

      <section className="py-12 bg-[#f1f3f6] border-b border-[#dce3ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#0f172a]">
              Start your own baseline this week.
            </h2>
            <p className="text-sm text-[#475569]">
              Every journey above began with one measured session — weight, waist, and a first
              strength benchmark. Book a free trial and log your own starting numbers.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookTrial}
            className="cta-pulse inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
