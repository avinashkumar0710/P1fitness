import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { MeetOurTrainersSection } from '../components/MeetOurTrainersSection';
import type { PageId } from '../types/navigation';

interface TrainersPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgramForTrial: (programTitle: string) => void;
}

export function TrainersPage({ onNavigate, onSelectProgramForTrial }: TrainersPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Trainers & Coaches" onNavigate={onNavigate} />
      <MeetOurTrainersSection onSelectProgramForTrial={onSelectProgramForTrial} />
    </>
  );
}
