import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { ContactLocationSection } from '../components/ContactLocationSection';
import type { PageId } from '../types/navigation';

interface LocationPageProps {
  onNavigate: (page: PageId) => void;
  preselectedProgram: string;
}

export function LocationPage({
  onNavigate,
  preselectedProgram,
}: LocationPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Location & Free Trial" onNavigate={onNavigate} />
      <ContactLocationSection preselectedProgram={preselectedProgram} />
    </>
  );
}
