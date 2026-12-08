import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { MemberPollSection } from '../components/MemberPollSection';
import type { PageId } from '../types/navigation';

interface VotePageProps {
  onNavigate: (page: PageId) => void;
}

export function VotePage({ onNavigate }: VotePageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Vote & Requests" onNavigate={onNavigate} />
      <MemberPollSection />
    </>
  );
}
