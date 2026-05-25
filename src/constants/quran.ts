import { Surah } from '../types';

export const SOURATES: Surah[] = [
  {
    id: 1,
    nameArabic: 'الفاتحة',
    nameFrench: 'Al-Fatiha',
    namePhonetic: "L'ouverture",
    versesCount: 7,
    revelationType: 'Mecquoise',
  },
  {
    id: 2,
    nameArabic: 'البقرة',
    nameFrench: 'Al-Baqara',
    namePhonetic: 'La vache',
    versesCount: 286,
    revelationType: 'Médinoise',
  },
  {
    id: 3,
    nameArabic: 'آل عمران',
    nameFrench: 'Al-Imran',
    namePhonetic: 'La famille Imran',
    versesCount: 200,
    revelationType: 'Médinoise',
  },
  {
    id: 4,
    nameArabic: 'النساء',
    nameFrench: 'An-Nisa',
    namePhonetic: 'Les femmes',
    versesCount: 176,
    revelationType: 'Médinoise',
  },
  {
    id: 5,
    nameArabic: 'المائدة',
    nameFrench: 'Al-Ma\'ida',
    namePhonetic: 'La table servie',
    versesCount: 120,
    revelationType: 'Médinoise',
  },
];

export const RECITERS = [
  { id: '1', name: 'Mishary Rashid Alafasy' },
  { id: '2', name: 'Abdul Rahman Al-Sudais' },
  { id: '3', name: 'Saad Al-Ghamdi' },
  { id: '4', name: 'Maher Al-Muaiqly' },
  { id: '5', name: 'Yasser Al-Dosari' },
];
