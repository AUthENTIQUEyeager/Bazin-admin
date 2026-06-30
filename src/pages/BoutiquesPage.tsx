import { useEffect, useState } from 'react';
import { useAdminStore } from '../stores/adminStore';

function statutBadge(statut: string) {
  if (statut === 'ACTIF') return { label: 'Actif', cls: 'badge-green' };
  if (statut === 'SUSPENDU') return { label: 'Suspendu', cls: 'badge-red' };
  return { label: 'Expiré', cls: 'badge-amber' };
}

export function BoutiquesPage() {
  const { boutiques, fetchBoutiques, suspendre, reactiver, loading } = useAdminStore();
  const [search, setSearch] = useState('');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [reactiverModal, setReactiverModal] = useState<string | null>(null);
  const [nouvelleFin, setNouvelleFin] = useState('');

  useEffect(() => { fetchBoutiques(); }, []);

  const filtered = boutiques.filter(b => {
    const matchSearch = !search || b.nom.toLowerCase().includes(search.toLowerCase());
    const matchStatut = filterStatut === 'tous' || b.abonnementStatut === filterStatut;
    return matchSearch && matchStatut;
  });

  async function handleReactiver() {
    if (reactiverModal && nouvelleFin) {
      await reactiver(reactiverModal, nouvelleFin);
      setReactiverModal(null);
      setNouvelleFin('');
    }
  }

  return (
    <div className="animate-fade-in space-y-4">
      <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl">
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#2A2824]">
          <div className="flex items-center gap-2 flex-1 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3">
            <i className="ti ti-search text-[#5A5854] text-sm" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une boutique…"
              className="flex-1 h-9 bg-transparent outline-none text-[13px] text-white placeholder:text-[#5A5854]" />
          </div>
          {['tous', 'ACTIF', 'SUSPENDU', 'EXPIRE'].map(s => (
            <button key={s} onClick={() => setFilterStatut(s)}
              className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors ${filterStatut === s ? 'bg-[#7C5C3E]/20 text-[#C9A876]' : 'text-[#9E9C97] hover:text-white'}`}>
              {s === 'tous' ? 'Toutes' : s === 'ACTIF' ? 'Actives' : s === 'SUSPENDU' ? 'Suspendues' : 'Expirées'}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr>
                {['Boutique', 'Utilisateurs', 'Ventes', 'Statut', 'Fin abonnement', 'Actions'].map(h => (
                  <th key={h} className="text-left text-[11px] font-medium text-[#5A5854] uppercase tracking-[0.4px] px-5 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => {
                const { label, cls } = statutBadge(b.abonnementStatut);
                return (
                  <tr key={b.id} className="border-t border-[#2A2824] hover:bg-[#0F0E0C]">
                    <td className="px-5 py-3">
                      <p className="font-medium text-white">{b.nom}</p>
                      {b.adresse && <p className="text-[11px] text-[#5A5854]">{b.adresse}</p>}
                    </td>
                    <td className="px-5 py-3 text-[#9E9C97]">{b._count?.utilisateurs ?? 0}</td>
                    <td className="px-5 py-3 text-[#9E9C97]">{b._count?.ventes ?? 0}</td>
                    <td className="px-5 py-3"><span className={`badge ${cls}`}>{label}</span></td>
                    <td className="px-5 py-3 text-[#9E9C97]">{new Date(b.abonnementFin).toLocaleDateString('fr-FR')}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1.5">
                        {b.abonnementStatut === 'ACTIF' ? (
                          <button onClick={() => suspendre(b.id)}
                            className="px-2.5 py-1 rounded-md text-[11.5px] font-medium bg-[#2A1815] text-[#E57368] hover:bg-[#3A201B]">
                            Suspendre
                          </button>
                        ) : (
                          <button onClick={() => { setReactiverModal(b.id); setNouvelleFin(''); }}
                            className="px-2.5 py-1 rounded-md text-[11.5px] font-medium bg-[#13261C] text-[#4ADE80] hover:bg-[#1A3326]">
                            Réactiver
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-[#5A5854] text-[13px]">Aucune boutique trouvée</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {reactiverModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl w-full max-w-sm p-6">
            <h3 className="text-[15px] font-semibold text-white mb-1">Réactiver la boutique</h3>
            <p className="text-[13px] text-[#9E9C97] mb-4">Définir la nouvelle date de fin d'abonnement.</p>
            <input type="date" value={nouvelleFin} onChange={e => setNouvelleFin(e.target.value)}
              className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E] mb-4" />
            <div className="flex gap-2">
              <button onClick={() => setReactiverModal(null)} className="flex-1 h-9 border border-[#2A2824] rounded-lg text-[13px] text-[#9E9C97] hover:bg-[#0F0E0C]">Annuler</button>
              <button onClick={handleReactiver} disabled={!nouvelleFin}
                className="flex-1 h-9 bg-[#7C5C3E] text-white rounded-lg text-[13px] font-medium hover:bg-[#6A4E34] disabled:opacity-40">Confirmer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
