export interface Preche {
  id: string;
  titre: string;
  predicateur: string;
  description: string;
  categorie: 'tawhid' | 'fiqh' | 'hadith' | 'sira' | 'akhlaq' | 'rappels' | 'autres';
  date: string;
  duree: number;
  audioUrl: string;
  imageUrl?: string;
  nombreEcoutes: number;
  estNouveau: boolean;
  tags: string[];
}

export interface CategoriePreche {
  id: string;
  nom: string;
  icon: string;
  description: string;
}

export interface Notification {
  id: string;
  titre: string;
  message: string;
  type: 'nouveau' | 'rappel' | 'favori';
  date: string;
  lu: boolean;
}

export interface Telechargement {
  id: string;
  precheId: string;
  titre: string;
  predicateur: string;
  progression: number;
  taille: string;
  date: string;
}
