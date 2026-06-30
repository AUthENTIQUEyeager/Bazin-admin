import { useState } from 'react';
import { useAuthStore } from '../stores/adminStore';

export function LoginPage() {
  const { login, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#0F0E0C] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 bg-[#7C5C3E] rounded-xl flex items-center justify-center">
              <i className="ti ti-shield-lock text-white text-lg" />
            </div>
            <span className="text-[22px] font-semibold text-white tracking-tight">BazinPro</span>
          </div>
          <p className="text-[13px] text-[#7C5C3E] font-medium uppercase tracking-wider">Super Admin</p>
        </div>

        <div className="bg-[#1A1916] border border-[#2A2824] rounded-2xl p-7">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Email administrateur</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@authentique-studio.com"
                className="w-full h-10 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 text-[13.5px] text-white outline-none focus:border-[#7C5C3E] transition-all"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="text-[12px] font-medium text-[#9E9C97] block mb-1.5">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 bg-[#0F0E0C] border border-[#2A2824] rounded-lg px-3 pr-10 text-[13.5px] text-white outline-none focus:border-[#7C5C3E] transition-all"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E9C97] hover:text-white">
                  <i className={`ti ${showPwd ? 'ti-eye-off' : 'ti-eye'} text-sm`} />
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[#2A1815] border border-[#C0392B]/30 rounded-lg text-[12.5px] text-[#E57368]">
                <i className="ti ti-alert-circle text-sm shrink-0" />
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full h-10 bg-[#7C5C3E] text-white rounded-lg text-[14px] font-medium hover:bg-[#6A4E34] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 mt-2">
              {loading ? (<><i className="ti ti-loader-2 animate-spin text-sm" /> Connexion…</>) : 'Accéder au panneau'}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-[#5A5854] mt-6">
          Accès restreint — Authentique Studio uniquement
        </p>
      </div>
    </div>
  );
}
