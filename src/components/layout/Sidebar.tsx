import { useAuthStore, useNavStore } from '../../stores/adminStore';

export function Sidebar() {
  const { page, navigate } = useNavStore();
  const { user, logout } = useAuthStore();

  const items = [
    { id: 'dashboard', label: 'Vue d\'ensemble', icon: 'ti-layout-dashboard' },
    { id: 'boutiques', label: 'Boutiques clientes', icon: 'ti-building-store' },
    { id: 'creer-boutique', label: 'Nouvelle boutique', icon: 'ti-plus' },
  ] as const;

  return (
    <aside className="w-[220px] min-w-[220px] bg-[#1A1916] border-r border-[#2A2824] flex flex-col py-5 h-screen">
      <div className="px-4 pb-4 border-b border-[#2A2824] mb-3">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full bg-[#7C5C3E] inline-block" />
          <span className="text-[15px] font-semibold text-white tracking-tight">BazinPro</span>
        </div>
        <p className="text-[11px] text-[#7C5C3E] font-medium uppercase tracking-wider pl-4">Super Admin</p>
      </div>

      <nav className="flex-1 px-2.5">
        <div className="space-y-0.5">
          {items.map(item => (
            <button key={item.id} onClick={() => navigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all text-left ${
                page === item.id ? 'bg-[#7C5C3E]/20 text-[#C9A876] font-medium' : 'text-[#9E9C97] hover:bg-[#0F0E0C] hover:text-white'
              }`}>
              <i className={`ti ${item.icon} text-base`} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="px-2.5 pt-3 border-t border-[#2A2824] mt-2">
        <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#0F0E0C] cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-[#7C5C3E]/20 flex items-center justify-center text-[11px] font-semibold text-[#C9A876] shrink-0">
            {user?.prenom?.[0]}{user?.nom?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-white truncate">{user?.prenom} {user?.nom}</p>
            <p className="text-[11px] text-[#5A5854]">Super Admin</p>
          </div>
          <button onClick={logout} title="Déconnexion" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <i className="ti ti-logout text-[#9E9C97] text-sm" />
          </button>
        </div>
      </div>
    </aside>
  );
}
