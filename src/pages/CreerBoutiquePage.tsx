import { useState } from 'react';
import { useAdminStore, useNavStore } from '../stores/adminStore';

export function CreerBoutiquePage() {
  const { createBoutique } = useAdminStore();
  const { navigate } = useNavStore();
  const [form, setForm] = useState({
    nom: '', adresse: '', telephone: '',
    abonnementFin: new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10), // +15j essai
    managerNom: '', managerPrenom: '', managerEmail: '', managerPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }

  function genererMotDePasse() {
    const mdp = Math.random().toString(36).slice(-8) + '!2A';
    set('managerPassword', mdp);
  }

  async function submit() {
    setError('');
    if (!form.nom || !form.managerEmail || !form.managerPassword || !form.managerNom || !form.managerPrenom) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setLoading(true);
    try {
      await createBoutique(form);
      setSuccess(true);
      setTimeout(() => navigate('boutiques'), 1800);
    } catch (e: any) {
      setError(e.message || 'Erreur lors de la création');
    }
    setLoading(false);
  }

  if (success) {
    return (
      <div className="animate-fade-in max-w-md mx-auto text-center py-16">
        <div className="w-14 h-14 bg-[#1A7A4A] rounded-full flex items-center justify-center mx-auto mb-3">
          <i className="ti ti-check text-white text-2xl" />
        </div>
        <h2 className="text-[16px] font-semibold text-white">Boutique créée avec succès</h2>
        <p className="text-[13px] text-[#9E9C97] mt-1">Redirection vers la liste des boutiques…</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-xl space-y-4">
      <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-[14px] font-semibold text-white mb-1">Informations de la boutique</h2>
          <p className="text-[12px] text-[#5A5854]">Cette boutique sera créée avec un essai de 15 jours par défaut.</p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Nom de la boutique *</label>
            <input value={form.nom} onChange={e => set('nom', e.target.value)} placeholder="Boutique Al-Baraka"
              className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Adresse</label>
              <input value={form.adresse} onChange={e => set('adresse', e.target.value)} placeholder="Bobo-Dioulasso"
                className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Téléphone</label>
              <input value={form.telephone} onChange={e => set('telephone', e.target.value)} placeholder="+226 70 00 00 00"
                className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
            </div>
          </div>
          <div>
            <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Fin de l'abonnement</label>
            <input type="date" value={form.abonnementFin} onChange={e => set('abonnementFin', e.target.value)}
              className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
          </div>
        </div>
      </div>

      <div className="bg-[#1A1916] border border-[#2A2824] rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-[14px] font-semibold text-white mb-1">Compte du manager</h2>
          <p className="text-[12px] text-[#5A5854]">Ce compte aura tous les droits sur la boutique.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Prénom *</label>
            <input value={form.managerPrenom} onChange={e => set('managerPrenom', e.target.value)} placeholder="Amadou"
              className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
          </div>
          <div>
            <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Nom *</label>
            <input value={form.managerNom} onChange={e => set('managerNom', e.target.value)} placeholder="Maïga"
              className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
          </div>
        </div>
        <div>
          <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Email *</label>
          <input type="email" value={form.managerEmail} onChange={e => set('managerEmail', e.target.value)} placeholder="amadou@boutique.bf"
            className="w-full h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
        </div>
        <div>
          <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Mot de passe *</label>
          <div className="flex gap-2">
            <input value={form.managerPassword} onChange={e => set('managerPassword', e.target.value)} placeholder="Mot de passe initial"
              className="flex-1 h-9 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13px] text-white outline-none focus:border-[#7C5C3E]" />
            <button onClick={genererMotDePasse}
              className="px-3 h-9 border border-[#2A2824] rounded-lg text-[12px] text-[#C9A876] hover:bg-[#0F0E0C] whitespace-nowrap">
              Générer
            </button>
          </div>
          <p className="text-[11px] text-[#5A5854] mt-1.5">Communiquez ces identifiants au commerçant directement.</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-[#2A1815] border border-[#C0392B]/30 rounded-lg text-[13px] text-[#E57368]">
          <i className="ti ti-alert-circle text-sm shrink-0" />
          {error}
        </div>
      )}

      <button onClick={submit} disabled={loading}
        className="w-full h-11 bg-[#7C5C3E] text-white rounded-xl text-[14px] font-medium hover:bg-[#6A4E34] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
        {loading ? (<><i className="ti ti-loader-2 animate-spin" /> Création…</>) : (<><i className="ti ti-plus" /> Créer la boutique</>)}
      </button>
    </div>
  );
}
