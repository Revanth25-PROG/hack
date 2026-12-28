import { useState } from 'react';
import { AssistantPage } from './components/AssistantPage';
import { CalculatorPage } from './components/CalculatorPage';
import { HistoryPage } from './components/HistoryPage';
import { KnowledgeSourcesPage } from './components/KnowledgeSourcesPage';
import { OverviewPage } from './components/OverviewPage';
import { RecommendationsPage } from './components/RecommendationsPage';
import { SdgExplorerPage } from './components/SdgExplorerPage';
import { SettingsPage } from './components/SettingsPage';
import { Sidebar } from './components/Sidebar';
import { SustainabilityPage } from './components/SustainabilityPage';
import { Topbar } from './components/Topbar';
import { AppProvider, useApp } from './store/useAppStore';

function AppShell() {
  const { page } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case 'overview':
        return <OverviewPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'sdgs':
        return <SdgExplorerPage />;
      case 'recommendations':
        return <RecommendationsPage />;
      case 'calculator':
        return <CalculatorPage />;
      case 'sustainability':
        return <SustainabilityPage />;
      case 'history':
        return <HistoryPage />;
      case 'sources':
        return <KnowledgeSourcesPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172B24]">
      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      <div
        className={`flex flex-col min-h-screen transition-[padding-left] duration-200 ease-out ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[256px]'
        }`}
      >
        <Topbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
