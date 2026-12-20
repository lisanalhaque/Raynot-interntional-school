import { useEffect } from 'react';

const upsertMeta = (selector, attr, key, content) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export const useDocumentMeta = ({ title, description, path = '/' }) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Raynott International School`
      : 'Raynott International School | Inspiring Young Minds. Building Global Leaders.';
    document.title = fullTitle;

    const desc =
      description ||
      'Raynott International School delivers holistic K-12 education blending academic excellence, innovation, and leadership.';

    upsertMeta('meta[name="description"]', 'name', 'description', desc);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');

    const canonicalUrl = `${window.location.origin}${path}`;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
};
