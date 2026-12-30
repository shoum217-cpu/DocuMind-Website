import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { RELEASE_CONFIG } from '../config/release';

const ROUTE_META = {
  '/': {
    title: 'DocuMind — Offline AI Study Assistant for Windows',
    description:
      'Learn anywhere. Stay offline. Turn PDFs and screenshots into explanations, summaries, flashcards and practice questions with AI that runs locally on your Windows computer.',
  },
  '/changelog': {
    title: 'Changelog — DocuMind',
    description:
      'Official release notes, features, improvements, and known limitations for DocuMind.',
  },
  '/roadmap': {
    title: 'Roadmap — DocuMind',
    description:
      'What is available now, in development, and being explored for future versions of DocuMind.',
  },
  '/privacy': {
    title: 'Privacy — DocuMind',
    description:
      'How DocuMind handles local storage, accounts, documents, and AI processing on your computer.',
  },
};

const RouterContext = createContext({
  pathname: '/',
  navigate: () => {},
});

function normalizePath(path) {
  if (!path || path === '/') return '/';
  const cleaned = path.replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Page not found — DocuMind',
      description: 'The requested page could not be found on DocuMind.',
    };
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalUrl = `${RELEASE_CONFIG.siteUrl}${pathname === '/' ? '/' : pathname}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, { hash } = {}) => {
    const target = normalizePath(to);
    const fullUrl = hash ? `${target}${hash}` : target;

    if (normalizePath(window.location.pathname) !== target) {
      window.history.pushState({}, '', fullUrl);
      setPathname(target);
      if (hash) {
        window.setTimeout(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    } else if (hash) {
      window.history.replaceState({}, '', fullUrl);
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, children, className, onClick, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (onClick) onClick(event);
    if (event.defaultPrevented) return;

    event.preventDefault();
    const [pathPart, hashPart] = to.split('#');
    navigate(pathPart || '/', { hash: hashPart ? `#${hashPart}` : undefined });
  };

  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
