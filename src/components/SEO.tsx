import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  ogImage?: string;
  schemaData?: object;
}

export default function SEO({ title, description, keywords, canonicalUrl, ogImage, schemaData }: SEOProps) {
  useEffect(() => {
    // 1. Update document title
    document.title = title;

    const updateMetaTag = (attrName: string, content: string, isProperty = false) => {
      const attrSelector = isProperty ? `property="${attrName}"` : `name="${attrName}"`;
      let el = document.querySelector(`meta[${attrSelector}]`);
      if (!el) {
        el = document.createElement('meta');
        if (isProperty) {
          el.setAttribute('property', attrName);
        } else {
          el.setAttribute('name', attrName);
        }
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Update meta description, keywords & author
    updateMetaTag('description', description);
    if (keywords) {
      updateMetaTag('keywords', keywords);
    }
    updateMetaTag('author', 'MAHESH Thavineni');
    updateMetaTag('robots', 'index, follow');

    // 3. Update Open Graph Tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:url', canonicalUrl, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:image', ogImage || 'https://www.mtevents.in/premium-performance.jpg', true);

    // 4. Update Twitter Card Tags
    updateMetaTag('twitter:card', 'summary_large_image', true);
    updateMetaTag('twitter:title', title, true);
    updateMetaTag('twitter:description', description, true);
    updateMetaTag('twitter:image', ogImage || 'https://www.mtevents.in/premium-performance.jpg', true);

    // 5. Update Canonical Link
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // 6. Inject Schema (JSON-LD)
    let schemaEl = document.getElementById('seo-jsonld');
    if (schemaEl) {
      schemaEl.remove();
    }
    if (schemaData) {
      schemaEl = document.createElement('script');
      schemaEl.setAttribute('id', 'seo-jsonld');
      schemaEl.setAttribute('type', 'application/ld+json');
      schemaEl.innerHTML = JSON.stringify(schemaData);
      document.head.appendChild(schemaEl);
    }
  }, [title, description, keywords, canonicalUrl, ogImage, schemaData]);

  return null;
}
