import { Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { VideoPlaybackProvider } from './context/VideoPlaybackContext';
import { DownloadProvider } from './context/DownloadContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OfficialDemo } from './components/OfficialDemo';
import { AppShowcase } from './components/AppShowcase';
import { ProductShowcase } from './components/ProductShowcase';
import { Features } from './components/Features';
import { ScreenshotSection } from './components/ScreenshotSection';
import { RagArchitecture } from './components/RagArchitecture';
import { PrivacySection } from './components/PrivacySection';
import { TechStack } from './components/TechStack';
import { HowItWorks } from './components/HowItWorks';
import { SystemRequirements } from './components/SystemRequirements';
import { FAQ } from './components/FAQ';
import { DeveloperSection } from './components/DeveloperSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { DownloadModal } from './components/DownloadModal';

const ChangelogPage = lazy(() => import('./pages/ChangelogPage'));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function HomePage() {
  return (
    <>
      <Hero />
      <OfficialDemo />
      <AppShowcase />
      <ProductShowcase />
      <Features />
      <ScreenshotSection />
      <RagArchitecture />
      <PrivacySection />
      <TechStack />
      <HowItWorks />
      <SystemRequirements />
      <FAQ />
      <DeveloperSection />
      <DownloadSection />
    </>
  );
}

function PageContent() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }

  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: '6rem', minHeight: '60vh' }}>
          <p style={{ color: 'var(--text-muted)' }}>Loading…</p>
        </div>
      }
    >
      {pathname === '/changelog' ? (
        <ChangelogPage />
      ) : pathname === '/roadmap' ? (
        <RoadmapPage />
      ) : pathname === '/privacy' ? (
        <PrivacyPage />
      ) : (
        <NotFoundPage />
      )}
    </Suspense>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <DownloadProvider>
          <VideoPlaybackProvider>
            <div className="app">
              <Navbar />
              <main>
                <PageContent />
              </main>
              <Footer />
              <ScrollToTop />
              <DownloadModal />
            </div>
          </VideoPlaybackProvider>
        </DownloadProvider>
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
