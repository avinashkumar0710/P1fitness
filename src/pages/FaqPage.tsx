import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { HomeFaqSection } from '../components/HomeFaqSection';
import type { PageId } from '../types/navigation';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle?: string) => void;
}

export function FaqPage({ onNavigate, onSelectProgramForTrial }: FaqPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="FAQ" onNavigate={onNavigate} />
      <HomeFaqSection
        onNavigate={onNavigate}
        onSelectProgramForTrial={onSelectProgramForTrial}
      />
    </>
  );
}
