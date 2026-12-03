import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { Navbar } from '@/components/layout/Navbar';
import { BrandLogoIntro } from '@/components/shared/BrandLogoIntro';
import { useTheme } from '@/hooks/useTheme';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [introMounted, setIntroMounted] = useState(true);
  const [navbarLogoVisible, setNavbarLogoVisible] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-canvas text-ink-primary">
      {introMounted && (
        <BrandLogoIntro
          theme={theme}
          onRevealNavbarLogo={() => setNavbarLogoVisible(true)}
          onComplete={() => setIntroMounted(false)}
        />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[6px] focus:border-[1.5px] focus:border-[#000000] focus:bg-[#F8F32B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#000000]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30">
        <AnnouncementBar />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          hideLogo={!navbarLogoVisible}
        />
      </header>

      <main id="main-content" className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
}
