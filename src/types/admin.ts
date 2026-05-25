export interface AdminStats {
  totalUsers: number;
  totalPreches: number;
  totalEcoutes: number;
  totalRevenus: number;
  usersActifs: number;
  prechesMois: number;
  revenusMois: number;
  abonnements: {
    free: number;
    monthly: number;
    yearly: number;
  };
}

export interface AdminUser {
  _id: string;
  fullName: string;
  email: string;
  isPremium: boolean;
  plan: string;
  createdAt: string;
  ecoutes: number;
}

export interface AdminPreche {
  _id: string;
  title: string;
  predicateur: string;
  categorie: string;
  nombreEcoutes: number;
  estPublie: boolean;
  createdAt: string;
}

export interface AdminTransaction {
  _id: string;
  user: string;
  amount: number;
  currency: string;
  plan: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}
