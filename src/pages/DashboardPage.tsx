import { useEffect } from 'react';
import { useAdminStore, useNavStore } from '../stores/adminStore';

function fmt(n: number) {
  return new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
}

function KpiCard({ label, value, icon, tone }: { label: string; value: string | number; icon: string; tone?: 'green' | 'red' | 'amber' }) {
  const toneClass = tone === 'green' ? 'text-[#1A7A4A]' : tone === 'red' ? 'text-[#C0392B]' : tone === 'amber' ? 'text-[#B45309]' : 'text-white';
  return (
    <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl p-5">
      <div className="flex items-center gap-1.5 text-[12px] text-[#9E9C97] mb-2">
        <i className={`ti ${icon} text-sm`} />
        {label}
      </div>
      <div className={`text-[26px] font-semibold tracking-tight ${toneClass}`}>{value}</div>
    </div>
  );
}

export function DashboardPage() {
  const { stats, evolution, fetchDashboard, loading } = useAdminStore();
  const { navigate } = useNavStore();

  useEffect(() => { fetchDashboard(); }, []);

  const max = Math.max(...evolution.map(e => e.ca), 1);

  return (
    <div className="animate-fade-in space-y-5">
      {loading && !stats ? (
        <div className="text-center py-20 text-[#9E9C97]">
          <i className="ti ti-loader-2 animate-spin text-2xl block mb-2" />
          Chargement…
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-3.5">
            <KpiCard label="Boutiques totales" value={stats?.totalBoutiques ?? 0} icon="ti-building-store" />
            <KpiCard label="Actives" value={stats?.actives ?? 0} icon="ti-circle-check" tone="green" />
            <KpiCard label="Suspendues" value={stats?.suspendues ?? 0} icon="ti-player-pause" tone="amber" />
            <KpiCard label="Expirées" value={stats?.expirees ?? 0} icon="ti-circle-x" tone="red" />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl p-5">
              <div className="flex items-center gap-1.5 text-[12px] text-[#9E9C97] mb-2">
                <i className="ti ti-trending-up text-sm" />
                Chiffre d'affaires — ce mois (toutes boutiques)
              </div>
              <div className="text-[26px] font-semibold text-[#C9A876] tracking-tight">{fmt(stats?.caMoisEnCours ?? 0)}</div>
              <div className="text-[12px] text-[#5A5854] mt-1">{stats?.ventesMoisEnCours ?? 0} ventes enregistrées</div>
            </div>

            <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl p-5">
              <div className="flex items-center gap-1.5 text-[12px] text-[#9E9C97] mb-3">
                <i className="ti ti-chart-bar text-sm" />
                Évolution 7 derniers jours
              </div>
              <div className="flex items-end gap-1.5 h-16">
                {evolution.map((e, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-[#7C5C3E]/30 hover:bg-[#7C5C3E] rounded-t-sm transition-colors"
                      style={{ height: `${(e.ca / max) * 100}%` }}
                      title={fmt(e.ca)} />
                    <span className="text-[9px] text-[#5A5854]">
                      {new Date(e.date).toLocaleDateString('fr-FR', { weekday: 'short' }).slice(0, 2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Abonnements expirant bientôt */}
          <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2A2824]">
              <h2 className="text-[13.5px] font-medium text-white">Abonnements expirant sous 7 jours</h2>
              <button onClick={() => navigate('boutiques')} className="text-[12px] text-[#C9A876] font-medium">
                Voir toutes les boutiques
              </button>
            </div>
            <div className="divide-y divide-[#2A2824]">
              {(stats?.expirantBientot?.length ?? 0) === 0 ? (
                <div className="px-5 py-8 text-center text-[#5A5854] text-[13px]">
                  <i className="ti ti-circle-check text-2xl block mb-2 text-[#1A7A4A]" />
                  Aucun abonnement n'expire bientôt
                </div>
              ) : stats!.expirantBientot.map(b => {
                const jours = Math.ceil((new Date(b.abonnementFin).getTime() - Date.now()) / 86400000);
                return (
                  <div key={b.id} className="flex items-center gap-3 px-5 py-3">
                    <i className="ti ti-alert-triangle text-[#B45309] text-sm" />
                    <div className="flex-1">
                      <p className="text-[13px] font-medium text-white">{b.nom}</p>
                      <p className="text-[11.5px] text-[#5A5854]">Expire le {new Date(b.abonnementFin).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <span className="badge badge-amber">{jours} j restants</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
