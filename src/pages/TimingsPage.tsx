import { ArrowRight } from 'lucide-react';
import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { ScheduleSection } from '../components/ScheduleSection';
import type { PageId } from '../types/navigation';

interface TimingsPageProps {
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
}

export function TimingsPage({ onNavigate, onBookTrial }: TimingsPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Operating Hours" onNavigate={onNavigate} />
      <ScheduleSection />
      <section className="py-12 bg-[#f1f3f6] border-b border-[#dce3ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#0f172a]">
              Ready to try a morning or evening session?
            </h2>
            <p className="text-sm text-[#475569]">
              Pick your preferred 6:00–11:00 AM or 5:00–10:30 PM slot and prepare your free trial
              visit.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookTrial}
            className="cta-pulse inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
