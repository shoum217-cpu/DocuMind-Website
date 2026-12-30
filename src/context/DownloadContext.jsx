import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useRouter } from './RouterContext';

const DownloadContext = createContext({
  isModalOpen: false,
  openDownloadModal: () => {},
  closeDownloadModal: () => {},
  handleDownloadClick: () => {},
  goToInstallGuide: () => {},
});

const RAPID_CLICK_GUARD_MS = 2500;

export function DownloadProvider({ children }) {
  const { pathname, navigate } = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const lastTriggerTimeRef = useRef(0);
  const lastFocusedElRef = useRef(null);

  const openDownloadModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeDownloadModal = useCallback(() => {
    setIsModalOpen(false);
    const el = lastFocusedElRef.current;
    if (el && typeof el.focus === 'function') {
      window.requestAnimationFrame(() => el.focus());
    }
  }, []);

  /**
   * Attached to standard <a href={RELEASE_CONFIG.installerUrl} download> links.
   * Never calls preventDefault() on valid clicks so the browser performs the
   * direct native GitHub download immediately while keeping users on the page.
   * Only suppresses accidental rapid duplicate clicks within 2.5 seconds.
   */
  const handleDownloadClick = useCallback((event, { openModal = true } = {}) => {
    const now = Date.now();
    if (now - lastTriggerTimeRef.current < RAPID_CLICK_GUARD_MS) {
      event.preventDefault();
      if (openModal) {
        setIsModalOpen(true);
      }
      return;
    }

    lastTriggerTimeRef.current = now;
    if (event.currentTarget instanceof HTMLElement) {
      lastFocusedElRef.current = event.currentTarget;
    }

    if (openModal) {
      // Open confirmation modal without blocking default anchor download
      window.setTimeout(() => setIsModalOpen(true), 60);
    }
  }, []);

  const goToInstallGuide = useCallback(() => {
    setIsModalOpen(false);
    if (pathname !== '/') {
      navigate('/', { hash: '#get-started' });
    } else {
      window.setTimeout(() => {
        document
          .getElementById('get-started')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [pathname, navigate]);

  return (
    <DownloadContext.Provider
      value={{
        isModalOpen,
        openDownloadModal,
        closeDownloadModal,
        handleDownloadClick,
        goToInstallGuide,
      }}
    >
      {children}
    </DownloadContext.Provider>
  );
}

export function useDownload() {
  return useContext(DownloadContext);
}
