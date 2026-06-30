import { useAuthStore, useNavStore } from './stores/adminStore';
import { LoginPage } from './pages/LoginPage';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { BoutiquesPage } from './pages/BoutiquesPage';
import { CreerBoutiquePage } from './pages/CreerBoutiquePage';

const TITLES: Record<string, string> = {
  dashboard: "Vue d'ensemble",
  boutiques: 'Boutiques clientes',
  'creer-boutique': 'Nouvelle boutique',
};

function AppContent() {
  const { page } = useNavStore();
  const map: Record<string, JSX.Element> = {
    dashboard: <DashboardPage />,
    boutiques: <BoutiquesPage />,
    'creer-boutique': <CreerBoutiquePage />,
  };
  return map[page] || <DashboardPage />;
}

export default function App() {
  const { isAuthenticated } = useAuthStore();
  const { page } = useNavStore();

  if (!isAuthenticated) return <LoginPage />;

  return (
    <div className="flex h-screen overflow-hidden bg-[#0F0E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-[52px] bg-[#1A1916] border-b border-[#2A2824] flex items-center px-6 shrink-0">
          <h1 className="text-[14px] font-medium text-white">{TITLES[page]}</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <AppContent />
        </main>
      </div>
    </div>
  );
}
