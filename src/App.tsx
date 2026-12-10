import { useCallback, useEffect, useState } from 'react';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Navbar, type NavSectionId } from './components/navigation/Navbar';
import { HeroSection } from './pages/HeroSection';
import { SystemSection } from './pages/SystemSection';
import { AssemblyExplorerSection } from './pages/AssemblyExplorerSection';
import { CasingDesignSection } from './pages/CasingDesignSection';
import { MagneticSystemSection } from './pages/MagneticSystemSection';
import { PanelMountingSection } from './pages/PanelMountingSection';
import { ConfiguratorSection } from './pages/ConfiguratorSection';
import { AdditiveManufacturingSection } from './pages/AdditiveManufacturingSection';
import { TechnicalSpecificationsSection } from './pages/TechnicalSpecificationsSection';
import { DevelopmentProcessSection } from './pages/DevelopmentProcessSection';
import { DeliverablesAndApproachSection } from './pages/DeliverablesAndApproachSection';
import { ContactAndFooter } from './pages/ContactAndFooter';
import { DEFAULT_CONFIG, type MuteMatrixConfig } from './data/configurations';

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [config, setConfig] = useState<MuteMatrixConfig>(DEFAULT_CONFIG);

  const handleChangeConfig = useCallback((patch: Partial<MuteMatrixConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const sectionMap: { id: string; nav: NavSectionId }[] = [
      { id: 'overview', nav: 'overview' },
      { id: 'system', nav: 'system' },
      { id: 'assembly-explorer', nav: 'system' },
      { id: 'casing-design', nav: 'system' },
      { id: 'magnetic-system', nav: 'system' },
      { id: 'panel-mounting', nav: 'system' },
      { id: 'configurator', nav: 'configurator' },
      { id: 'additive-manufacturing', nav: 'engineering' },
      { id: 'technical-specs', nav: 'engineering' },
      { id: 'process', nav: 'process' },
      { id: 'deliverables', nav: 'process' },
      { id: 'contact', nav: 'process' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sectionMap.find((s) => s.id === entry.target.id);
            if (match) setActiveSection(match.nav);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loadingDone]);

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#282C2A]">
      {!loadingDone && (
        <LoadingScreen onComplete={() => setLoadingDone(true)} />
      )}

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection config={config} onNavigate={handleNavigate} />
        <SystemSection config={config} />
        <AssemblyExplorerSection config={config} />
        <CasingDesignSection
          config={config}
          onChangeConfig={handleChangeConfig}
        />
        <MagneticSystemSection
          config={config}
          onChangeConfig={handleChangeConfig}
        />
        <PanelMountingSection
          config={config}
          onChangeConfig={handleChangeConfig}
        />
        <ConfiguratorSection
          config={config}
          onChangeConfig={handleChangeConfig}
          onResetConfig={handleResetConfig}
        />
        <AdditiveManufacturingSection />
        <TechnicalSpecificationsSection />
        <DevelopmentProcessSection />
        <DeliverablesAndApproachSection />
        <ContactAndFooter onNavigate={handleNavigate} />
      </main>
    </div>
  );
}

export default App;
