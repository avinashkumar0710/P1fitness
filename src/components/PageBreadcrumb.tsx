import { ChevronRight } from 'lucide-react';
import type { PageId } from '../types/navigation';

interface PageBreadcrumbProps {
  currentLabel: string;
  onNavigate: (page: PageId) => void;
}

export function PageBreadcrumb({ currentLabel, onNavigate }: PageBreadcrumbProps) {
  return (
    <div className="bg-[#eef2f6] border-b border-[#dce3ec]">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-[#64748b]"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-[#0f172a] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#94a3b8]" aria-hidden="true" />
        <span className="font-medium text-[#0f172a]" aria-current="page">
          {currentLabel}
        </span>
      </nav>
    </div>
  );
}
