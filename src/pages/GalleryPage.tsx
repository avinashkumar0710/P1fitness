import { PageBreadcrumb } from '../components/PageBreadcrumb';
import { GallerySection } from '../components/GallerySection';
import type { PageId } from '../types/navigation';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  return (
    <>
      <PageBreadcrumb currentLabel="Facility Gallery" onNavigate={onNavigate} />
      <GallerySection />
    </>
  );
}
