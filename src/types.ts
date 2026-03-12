export type Madhab = 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali';

export interface UserProfile {
  name: string;
  madhab: Madhab;
  language: string;
  location?: {
    latitude: number;
    longitude: number;
    city?: string;
  };
}

export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  translation?: string;
}

export interface Hadith {
  id: string;
  collection: string;
  hadithNumber: string;
  text: string;
  translation: string;
  grading: string;
}

export interface HadithCollection {
  id: string;
  name: string;
  totalHadith: number;
  description: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  reference?: string; // e.g., "Surah 2:183"
}

export interface Dhikr {
  id: string;
  text: string;
  translation: string;
  count: number;
  target: number;
}
