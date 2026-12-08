import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { ProgramsSection } from '../components/ProgramsSection';
import type { PageId } from '../types/navigation';

interface ProgramsPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle?: string) => void;
}

export function ProgramsPage({
  onNavigate,
  onSelectProgramForTrial,
}: ProgramsPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Programs & Pricing" onNavigate={onNavigate} />
      <ProgramsSection onSelectProgramForTrial={onSelectProgramForTrial} />
    </>
  );
}
