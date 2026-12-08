import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { FitnessCalculatorSection } from '../components/FitnessCalculatorSection';
import type { PageId } from '../types/navigation';

interface CalculatorPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

export function CalculatorPage({
  onNavigate,
  onSelectProgramForTrial,
}: CalculatorPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Fitness Calculator" onNavigate={onNavigate} />
      <FitnessCalculatorSection onSelectProgramForTrial={onSelectProgramForTrial} />
    </>
  );
}
