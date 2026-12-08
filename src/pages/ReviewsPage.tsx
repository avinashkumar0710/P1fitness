import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { ReviewsSection } from '../components/ReviewsSection';
import type { PageId } from '../types/navigation';

interface ReviewsPageProps {
  onNavigate: (page: PageId) => void;
}

export function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Ratings & Reviews" onNavigate={onNavigate} />
      <ReviewsSection />
    </>
  );
}
