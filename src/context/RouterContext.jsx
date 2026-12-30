import { createContext, useCallback, useContext, useEffect, useState } from 'react';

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
