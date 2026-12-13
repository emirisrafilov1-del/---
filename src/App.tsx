import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { AppsShowcaseSection } from './components/AppsShowcaseSection';
import { ChannelsSection } from './components/ChannelsSection';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { AppId, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HisnCatalogSection } from './components/HisnCatalogSection';
import { HisnOverviewSection } from './components/HisnOverviewSection';
import { InstallModal, InstallPlatform } from './components/InstallModal';
import { InterfaceGallery } from './components/InterfaceGallery';
import { IsnadInDevSection } from './components/IsnadInDevSection';
import { UpcomingAppSection } from './components/UpcomingAppSection';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('hisn-theme');
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeApp, setActiveApp] = useState<AppId>('hisn');
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [modalAppId, setModalAppId] = useState<AppId>('hisn');
  const [modalPlatform, setModalPlatform] = useState<InstallPlatform | undefined>(
    undefined
  );
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('hisn-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenInstallModal = (
    platform?: InstallPlatform,
    appId: AppId = 'hisn'
  ) => {
    setModalPlatform(platform);
    setModalAppId(appId);
    setInstallModalOpen(true);
  };

  return (
    <div className="theme-surface relative min-h-screen flex flex-col bg-transparent text-[#191613] dark:text-[#EFE9DD]">
      <AmbientBackdrop />
      <Header
        theme={theme}
        activeApp={activeApp}
        onToggleTheme={toggleTheme}
        onSelectApp={setActiveApp}
      />
      <main className="relative z-10 flex-1">
        <HeroSection
          onOpenInstallModal={() => handleOpenInstallModal(undefined, 'hisn')}
        />
        <AppsShowcaseSection
          activeApp={activeApp}
          onSelectApp={setActiveApp}
        />

        <AnimatePresence mode="wait">
          {activeApp === 'hisn' ? (
            <motion.div
              key="panel-hisn"
              id="panel-hisn"
              role="tabpanel"
              aria-labelledby="tab-hisn"
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 16, filter: 'blur(4px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -12, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <HisnOverviewSection
                onOpenInstallModal={() => handleOpenInstallModal(undefined, 'hisn')}
              />
              <FeaturesSection />
              <InterfaceGallery />
              <HisnCatalogSection />
              <DownloadSection
                onOpenInstallModal={(platform) =>
                  handleOpenInstallModal(platform, 'hisn')
                }
              />
            </motion.div>
          ) : activeApp === 'znatok' ? (
            <motion.div
              key="panel-znatok"
              id="panel-znatok"
              role="tabpanel"
              aria-labelledby="tab-znatok"
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 16, filter: 'blur(4px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -12, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <UpcomingAppSection
                onOpenInstallModal={() =>
                  handleOpenInstallModal(undefined, 'znatok')
                }
              />
            </motion.div>
          ) : (
            <motion.div
              key="panel-isnad"
              id="panel-isnad"
              role="tabpanel"
              aria-labelledby="tab-isnad"
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 16, filter: 'blur(4px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -12, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <IsnadInDevSection onSelectApp={setActiveApp} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="border-t border-[#3B3022]/12 dark:border-[#C8B594]/12">
          <ChannelsSection />
        </div>
      </main>
      <Footer />
      <InstallModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        initialPlatform={modalPlatform}
        appId={modalAppId}
      />
    </div>
  );
}
