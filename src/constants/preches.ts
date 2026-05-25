import { Preche, CategoriePreche, Notification, Telechargement } from '../types/preche';

export const CATEGORIES_PRECHE: CategoriePreche[] = [
  { id: 'tawhid', nom: 'Tawhid', icon: '🕌', description: "L'unicité d'Allah" },
  { id: 'fiqh', nom: 'Fiqh', icon: '📚', description: 'Jurisprudence islamique' },
  { id: 'hadith', nom: 'Hadith', icon: '📜', description: 'Paroles du Prophète ﷺ' },
  { id: 'sira', nom: 'Sira', icon: '🕋', description: 'Vie du Prophète ﷺ' },
  { id: 'akhlaq', nom: 'Akhlaq', icon: '💚', description: 'Morale et comportement' },
  { id: 'rappels', nom: 'Rappels', icon: '🔔', description: 'Rappels quotidiens' },
  { id: 'jummah', nom: 'Jummah', icon: '🕌', description: 'Sermons du vendredi' },
  { id: 'ramadan', nom: 'Ramadan', icon: '🌙', description: 'Spécial Ramadan' },
];

// URLs de test qui fonctionnent VRAIMENT
const AUDIO_URLS = {
  // Récitations Coran (Quranicaudio - fiable)
  fatiha: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/001.mp3',
  baqara: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/002.mp3',
  ikhlas: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/112.mp3',
  // Fichier test court (garanti de fonctionner)
  test: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  test2: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  test3: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
};

export const PRECHES: Preche[] = [
  {
    id: '1',
    titre: 'Sourate Al-Fatiha - Récitation complète',
    predicateur: 'Mishary Rashid Alafasy',
    description: 'Magnifique récitation de la sourate Al-Fatiha (L\'ouverture) par le célèbre réciteur.',
    categorie: 'tawhid',
    date: '2024-06-15',
    duree: 45,
    audioUrl: AUDIO_URLS.fatiha,
    nombreEcoutes: 25600,
    estNouveau: true,
    tags: ['coran', 'fatiha', 'récitation', 'mishary'],
  },
  {
    id: '2',
    titre: 'Sourate Al-Baqara - Les 5 premiers versets',
    predicateur: 'Mishary Rashid Alafasy',
    description: 'Récitation des premiers versets de la sourate Al-Baqara.',
    categorie: 'fiqh',
    date: '2024-06-10',
    duree: 120,
    audioUrl: AUDIO_URLS.baqara,
    nombreEcoutes: 31200,
    estNouveau: true,
    tags: ['coran', 'baqara', 'récitation'],
  },
  {
    id: '3',
    titre: 'Sourate Al-Ikhlas - Le monothéisme pur',
    predicateur: 'Mishary Rashid Alafasy',
    description: 'Sourate Al-Ikhlas qui résume le concept du Tawhid.',
    categorie: 'tawhid',
    date: '2024-06-08',
    duree: 30,
    audioUrl: AUDIO_URLS.ikhlas,
    nombreEcoutes: 18900,
    estNouveau: true,
    tags: ['coran', 'ikhlas', 'tawhid'],
  },
  {
    id: '4',
    titre: 'Prêche : L\'importance de la prière',
    predicateur: 'Cheikh Audio Test',
    description: 'Rappel sur l\'importance de la Salat dans la vie du musulman.',
    categorie: 'fiqh',
    date: '2024-06-05',
    duree: 180,
    audioUrl: AUDIO_URLS.test,
    nombreEcoutes: 22300,
    estNouveau: true,
    tags: ['salat', 'prière', 'fiqh'],
  },
  {
    id: '5',
    titre: 'Rappel : La patience (Sabr)',
    predicateur: 'Cheikh Audio Test',
    description: 'Comment développer la patience face aux épreuves de la vie.',
    categorie: 'akhlaq',
    date: '2024-05-28',
    duree: 200,
    audioUrl: AUDIO_URLS.test2,
    nombreEcoutes: 14500,
    estNouveau: false,
    tags: ['sabr', 'patience', 'akhlaq'],
  },
  {
    id: '6',
    titre: 'Sermon du Vendredi : La gratitude',
    predicateur: 'Cheikh Audio Test',
    description: 'Un sermon inspirant sur l\'importance de remercier Allah.',
    categorie: 'jummah',
    date: '2024-06-14',
    duree: 150,
    audioUrl: AUDIO_URLS.test3,
    nombreEcoutes: 41200,
    estNouveau: true,
    tags: ['vendredi', 'jummah', 'gratitude'],
  },
];

export const NOTIFICATIONS: Notification[] = [
  { id: '1', titre: 'Nouveau prêche ajouté', message: 'Sourate Al-Fatiha par Mishary Alafasy', type: 'nouveau', date: '2024-06-15', lu: false },
  { id: '2', titre: 'Rappel du vendredi', message: 'N\'oubliez pas la lecture de la sourate Al-Kahf', type: 'rappel', date: '2024-06-14', lu: false },
  { id: '3', titre: 'Prêche le plus écouté', message: 'Sermon du Vendredi : 41200 écoutes !', type: 'favori', date: '2024-06-13', lu: true },
];

export const TELECHARGEMENTS: Telechargement[] = [
  { id: '1', precheId: '1', titre: 'Sourate Al-Fatiha', predicateur: 'Mishary Alafasy', progression: 100, taille: '2.5 MB', date: '2024-06-15' },
  { id: '2', precheId: '6', titre: 'Sermon du Vendredi', predicateur: 'Cheikh Audio', progression: 45, taille: '5.8 MB', date: '2024-06-14' },
];
