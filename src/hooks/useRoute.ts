import { useEffect, useState } from 'react';

export type Page = 'home' | 'about' | 'services' | 'gallery' | 'testimonials' | 'contact';

export type RouteState = { page: Page; params?: Record<string, string> };

const listeners = new Set<(r: RouteState) => void>();

function parse(): RouteState {
  if (typeof window === 'undefined') return { page: 'home' };
  
  // Clean hash if present (e.g. /#/gallery -> /gallery)
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const cleanPath = window.location.hash.replace(/^#\/?/, '/');
    window.history.replaceState({}, '', cleanPath || '/');
  }

  const pathname = window.location.pathname.replace(/^\//, '');
  const path = pathname || 'home';
  const page = path.split('?')[0] as Page;
  const search = window.location.search;
  const params: Record<string, string> = {};
  if (search) {
    new URLSearchParams(search).forEach((v, k) => (params[k] = v));
  }
  return {
    page: ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'].includes(page) ? page : 'home',
    params,
  };
}

export function navigate(page: Page, params?: Record<string, string>) {
  let url = page === 'home' ? '/' : `/${page}`;
  if (params) {
    const qs = new URLSearchParams(params).toString();
    if (qs) url += `?${qs}`;
  }
  window.history.pushState({}, '', url);
  window.dispatchEvent(new Event('popstate'));
  listeners.forEach((fn) => fn(parse()));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useRoute(): RouteState {
  const [route, setRoute] = useState<RouteState>(() => parse());

  useEffect(() => {
    const handler = () => setRoute(parse());
    window.addEventListener('popstate', handler);
    window.addEventListener('hashchange', handler);
    listeners.add(handler);
    return () => {
      window.removeEventListener('popstate', handler);
      window.removeEventListener('hashchange', handler);
      listeners.delete(handler);
    };
  }, []);

  return route;
}
