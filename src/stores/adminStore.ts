import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../lib/api';

interface AdminUser {
  id: string; nom: string; prenom: string; email: string; role: string;
}

interface AuthStore {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,

      login: async (email, password) => {
        try {
          const res: any = await api.post('/auth/login', { email, password });
          if (res.user.role !== 'SUPER_ADMIN') {
            set({ error: "Ce compte n'a pas les droits Super Admin." });
            return false;
          }
          set({ user: res.user, token: res.access_token, isAuthenticated: true, error: null });
          return true;
        } catch (e: any) {
          set({ error: e.message || 'Identifiants incorrects' });
          return false;
        }
      },

      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    { name: 'bazinpro-admin-auth' }
  )
);

// ─── Navigation ───────────────────────────────────────────────────────────────
type Page = 'dashboard' | 'boutiques' | 'creer-boutique';

interface NavStore {
  page: Page;
  navigate: (p: Page) => void;
}

export const useNavStore = create<NavStore>((set) => ({
  page: 'dashboard',
  navigate: (page) => set({ page }),
}));

// ─── Data ──────────────────────────────────────────────────────────────────────
interface Boutique {
  id: string;
  nom: string;
  adresse?: string;
  telephone?: string;
  abonnementStatut: 'ACTIF' | 'SUSPENDU' | 'EXPIRE';
  abonnementDebut: string;
  abonnementFin: string;
  createdAt: string;
  _count?: { utilisateurs: number; ventes: number };
}

interface DashboardStats {
  totalBoutiques: number;
  actives: number;
  suspendues: number;
  expirees: number;
  caMoisEnCours: number;
  ventesMoisEnCours: number;
  expirantBientot: { id: string; nom: string; abonnementFin: string }[];
}

interface AdminStore {
  boutiques: Boutique[];
  stats: DashboardStats | null;
  evolution: { date: string; ca: number; ventes: number }[];
  loading: boolean;

  fetchDashboard: () => Promise<void>;
  fetchBoutiques: () => Promise<void>;
  createBoutique: (dto: any) => Promise<void>;
  suspendre: (id: string) => Promise<void>;
  reactiver: (id: string, nouvelleFin: string) => Promise<void>;
}

export const useAdminStore = create<AdminStore>((set, get) => ({
  boutiques: [],
  stats: null,
  evolution: [],
  loading: false,

  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const [stats, statsGlob]: any[] = await Promise.all([
        api.get('/super-admin/dashboard'),
        api.get('/super-admin/stats'),
      ]);
      set({ stats, evolution: statsGlob.derniers7j });
    } catch (e) {
      console.error('fetchDashboard', e);
    }
    set({ loading: false });
  },

  fetchBoutiques: async () => {
    set({ loading: true });
    try {
      const boutiques: any[] = await api.get('/super-admin/boutiques');
      set({ boutiques });
    } catch (e) {
      console.error('fetchBoutiques', e);
    }
    set({ loading: false });
  },

  createBoutique: async (dto) => {
    await api.post('/super-admin/boutiques', dto);
    await get().fetchBoutiques();
  },

  suspendre: async (id) => {
    await api.patch(`/super-admin/boutiques/${id}/suspendre`);
    await get().fetchBoutiques();
  },

  reactiver: async (id, nouvelleFin) => {
    await api.patch(`/super-admin/boutiques/${id}/reactiver`, { nouvelleFin });
    await get().fetchBoutiques();
  },
}));
