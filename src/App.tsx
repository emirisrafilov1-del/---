import { useEffect, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ChannelsSection } from './components/ChannelsSection';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstallModal, InstallPlatform } from './components/InstallModal';
import { InterfaceGallery } from './components/InterfaceGallery';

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
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [modalPlatform, setModalPlatform] = useState<InstallPlatform | undefined>(
    undefined
  );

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

  const handleOpenInstallModal = (platform?: InstallPlatform) => {
    setModalPlatform(platform);
    setInstallModalOpen(true);
  };

  return (
    <div className="theme-surface relative min-h-screen flex flex-col bg-[#F7F3EB] dark:bg-[#161412] text-[#1F1914] dark:text-[#F3EDE2]">
      <AmbientBackdrop />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative z-10 flex-1">
        <HeroSection onOpenInstallModal={() => handleOpenInstallModal()} />
        <FeaturesSection />
        <InterfaceGallery />
        <DownloadSection onOpenInstallModal={handleOpenInstallModal} />
        <ChannelsSection />
      </main>
      <Footer />
      <InstallModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        initialPlatform={modalPlatform}
      />
    </div>
  );
}
