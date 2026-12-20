import { PageHero } from '../components/common/PageHero';
import { GalleryGrid } from '../components/sections/GalleryGrid';
import { CAMPUS_DATA } from '../data/campusData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './GalleryPage.css';

export default function GalleryPage() {
  useDocumentMeta({
    title: 'Gallery',
    description:
      'Browse campus photos across Academics, Campus spaces, Sports, and Cultural Events at Raynott International School.',
    path: '/gallery',
  });

  return (
    <div className="gallery-page">
      <PageHero
        eyebrow="Campus Moments"
        title="School Photo Gallery"
        subtitle="Filter by wing or event category and click any photograph for a full-screen lightbox view."
      />

      <section className="section">
        <div className="container">
          <GalleryGrid items={CAMPUS_DATA.galleryItems} showFilters />
        </div>
      </section>
    </div>
  );
}
