import { PageHero } from '../components/common/PageHero';
import { NewsListSection } from '../components/sections/NewsListSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './NewsUpdatesPage.css';

export default function NewsUpdatesPage() {
  useDocumentMeta({
    title: 'News & Updates',
    description:
      'Latest school circulars, academic expo highlights, sports championships, and student awards at Raynott International School.',
    path: '/news',
  });

  return (
    <div className="news-page">
      <PageHero
        eyebrow="Announcements & Chronicle"
        title="News, Events & Circulars"
        subtitle="Stay informed with verified announcements from our academic and administrative offices."
      />

      <section className="section">
        <div className="container">
          <NewsListSection showFilter />
        </div>
      </section>
    </div>
  );
}
