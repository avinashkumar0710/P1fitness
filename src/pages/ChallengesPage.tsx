import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { FitnessChallengesSection } from '../components/FitnessChallengesSection';
import type { PageId } from '../types/navigation';

interface ChallengesPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

export function ChallengesPage({
  onNavigate,
  onSelectProgramForTrial,
}: ChallengesPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Fitness Challenges" onNavigate={onNavigate} />
      <FitnessChallengesSection onSelectProgramForTrial={onSelectProgramForTrial} />
    </>
  );
}
