import React, { useState, useEffect, useRef, useMemo } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, FlatList, SafeAreaView, Modal, TextInput, Alert, Platform, Switch, Linking, Animated, Share, StatusBar, ActivityIndicator, Dimensions, AppState, useWindowDimensions } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { createClient } from '@supabase/supabase-js';
import { WebView } from 'react-native-webview';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import * as Localization from 'expo-localization';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import * as Speech from 'expo-speech';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Magnetometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Line, Circle } from 'react-native-svg';
import { Clock, MapPin, Settings, X, BookOpen, Navigation, Bell, BellOff, Sparkles, RotateCcw, Sun, Moon, Compass, Radio, Flame, Heart, Play, Pause, Search, CheckCircle2, ChevronLeft, ChevronRight, Volume2, Share2, CloudRain, Music, PlusCircle, Check } from 'lucide-react-native';
import { TRANSLATIONS, LANGUAGES } from './translations';
import { BIBLE_BOOKS_BY_LANG, DENOMINATION_PRAYERS_BY_LANG, RADIO_STATIONS_BY_LANG, INITIAL_CANDLES_BY_LANG, AMBIENCE_STREAMS, CandleItem } from './bibleData';
import { FULL_BIBLE_CANON, GETBIBLE_LANG_MAP, HIGH_QUALITY_AMBIENCE, getDailySaint, getDailyVerse, QUICK_PRAYER_PRESETS_BY_LANG, EXTRA_COMMUNITY_CANDLES_BY_LANG } from './bibleCanonData';

const SUPABASE_URL = 'https://zpulmngxkduzqtttyfpg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_4R5BopFAsZ9-gj2y-Po2EA_zK-KWMut';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

try {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
} catch (e) {}

const SPEECH_LOCALES: Record<string, string> = {
  tr: 'tr-TR',
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
  fr: 'fr-FR',
  it: 'it-IT',
  de: 'de-DE',
  ru: 'ru-RU',
  el: 'el-GR',
  ro: 'ro-RO',
  tl: 'tl-PH',
  ar: 'ar-SA',
};

const CHURCH_SEARCH_PLACEHOLDER: Record<string, string> = {
  tr: 'Kilise, şehir veya adres ara...',
  en: 'Search church, city or address...',
  es: 'Buscar iglesia, ciudad o dirección...',
  pt: 'Pesquisar igreja, cidade ou endereço...',
  fr: 'Rechercher une église, ville ou adresse...',
  it: 'Cerca chiesa, città o indirizzo...',
  de: 'Kirche, Stadt oder Adresse suchen...',
  ru: 'Поиск церкви, города или адреса...',
  el: 'Αναζήτηση εκκλησίας, πόλης ή διεύθυνσης...',
  ro: 'Caută biserică, oraș sau adresă...',
  tl: 'Maghanap ng simbahan, lungsod o address...',
  ar: 'ابحث عن كنيسة أو مدينة أو عنوان...',
};

const AUTHOR_NAME_PLACEHOLDER: Record<string, string> = {
  tr: 'İsim veya Takma Ad (İsteğe bağlı)',
  en: 'Name or Nickname (Optional)',
  es: 'Nombre o Apodo (Opcional)',
  pt: 'Nome ou Apelido (Opcional)',
  fr: 'Nom ou Pseudo (Optionnel)',
  it: 'Nome o Soprannome (Opzionale)',
  de: 'Name oder Spitzname (Optional)',
  ru: 'Имя или псевдоним (необязательно)',
  el: 'Όνομα ή ψευδώνυμο (Προαιρετικό)',
  ro: 'Nume sau poreclă (Opțional)',
  tl: 'Pangalan o Palayaw (Opsyonal)',
  ar: 'الاسم أو اللقب (اختياري)',
};

const PRAYER_SCHEDULES: Record<string, { name: string; hour: number; minute: number }[]> = {
  Catholic: [
    { name: 'Lauds (06:00)', hour: 6, minute: 0 },
    { name: 'Sext (12:00)', hour: 12, minute: 0 },
    { name: 'None (15:00)', hour: 15, minute: 0 },
    { name: 'Vespers (18:00)', hour: 18, minute: 0 },
    { name: 'Compline (21:00)', hour: 21, minute: 0 },
  ],
  Orthodox: [
    { name: '1st Hour / Orthros (06:00)', hour: 6, minute: 0 },
    { name: '3rd Hour (09:00)', hour: 9, minute: 0 },
    { name: '6th Hour (12:00)', hour: 12, minute: 0 },
    { name: '9th Hour (15:00)', hour: 15, minute: 0 },
    { name: 'Vespers / Apodeipnon (18:00)', hour: 18, minute: 0 },
  ],
  Armenian: [
    { name: 'Aravodyan / Morning (06:30)', hour: 6, minute: 30 },
    { name: 'Miçorek / Midday (12:00)', hour: 12, minute: 0 },
    { name: 'Yereko / Evening (18:00)', hour: 18, minute: 0 },
    { name: 'Khaghaghagan / Peace (21:00)', hour: 21, minute: 0 },
  ],
  Syriac: [
    { name: 'Safro / Morning (06:00)', hour: 6, minute: 0 },
    { name: 'Tloth Sho’in (09:00)', hour: 9, minute: 0 },
    { name: 'Sheth Sho’in (12:00)', hour: 12, minute: 0 },
    { name: 'Ramsho / Evening (18:00)', hour: 18, minute: 0 },
    { name: 'Sootoro / Night (21:00)', hour: 21, minute: 0 },
  ],
  Protestant: [
    { name: 'Morning Devotion (07:30)', hour: 7, minute: 30 },
    { name: 'Midday Prayer (12:30)', hour: 12, minute: 30 },
    { name: 'Evening Scripture (19:30)', hour: 19, minute: 30 },
  ],
};

const RADIUS_OPTIONS = [5, 10, 25, 50, 100, 500, 1000];
const MILESTONES = [100, 500, 1000, 5000, 10000];

const VERSE_CARD_THEMES = [
  { id: 'cathedral', label: 'Cathedral', colors: ['#1E1B4B', '#312E81', '#0F172A'] as const, border: '#D4AF37', text: '#F8FAFC', accent: '#FBBF24' },
  { id: 'jerusalem', label: 'Jerusalem', colors: ['#451A03', '#78350F', '#1C1917'] as const, border: '#F59E0B', text: '#FEF3C7', accent: '#FCD34D' },
  { id: 'emerald', label: 'Olives', colors: ['#022C22', '#064E3B', '#090D16'] as const, border: '#10B981', text: '#ECFDF5', accent: '#34D399' },
  { id: 'marble', label: 'Marble', colors: ['#F8FAFC', '#E2E8F0', '#CBD5E1'] as const, border: '#B45309', text: '#0F172A', accent: '#B45309' },
];

const COLOR_THEME_TITLE_BY_LANG: Record<string, string> = {
  tr: '🎨 Renk Teması',
  en: '🎨 Color Theme',
  es: '🎨 Tema de Color',
  pt: '🎨 Tema de Cores',
  fr: '🎨 Thème de Couleur',
  it: '🎨 Tema Colore',
  de: '🎨 Farbthema',
  ru: '🎨 Цветовая тема',
  el: '🎨 Χρωματικό Θέμα',
  ro: '🎨 Temă de Culoare',
  tl: '🎨 Tema ng Kulay',
  ar: '🎨 سمة الألوان',
};

const APP_THEME_LABELS_BY_LANG: Record<string, Record<'midnight' | 'emerald' | 'crimson' | 'amethyst', string>> = {
  tr: {
    midnight: '🌙 Gece Katedrali',
    emerald: '🌿 Zümrüt Vadi',
    crimson: '🍷 Bordo Kadife',
    amethyst: '✨ Mor Vitray',
  },
  en: {
    midnight: '🌙 Midnight Cathedral',
    emerald: '🌿 Emerald Valley',
    crimson: '🍷 Crimson Velvet',
    amethyst: '✨ Purple Stained Glass',
  },
  es: {
    midnight: '🌙 Catedral Nocturna',
    emerald: '🌿 Valle Esmeralda',
    crimson: '🍷 Terciopelo Carmesí',
    amethyst: '✨ Vitral Púrpura',
  },
  pt: {
    midnight: '🌙 Catedral da Meia-Noite',
    emerald: '🌿 Vale Esmeralda',
    crimson: '🍷 Veludo Carmesim',
    amethyst: '✨ Vitral Púrpura',
  },
  fr: {
    midnight: '🌙 Cathédrale de Minuit',
    emerald: '🌿 Vallée d’Émeraude',
    crimson: '🍷 Velours Cramoisi',
    amethyst: '✨ Vitrail Pourpre',
  },
  it: {
    midnight: '🌙 Cattedrale di Mezzanotte',
    emerald: '🌿 Valle di Smeraldo',
    crimson: '🍷 Velluto Cremisi',
    amethyst: '✨ Vetrata Viola',
  },
  de: {
    midnight: '🌙 Mitternachtskathedrale',
    emerald: '🌿 Smaragdtal',
    crimson: '🍷 Purpursamt',
    amethyst: '✨ Violettes Kirchenfenster',
  },
  ru: {
    midnight: '🌙 Полуночный Собор',
    emerald: '🌿 Изумрудная Долина',
    crimson: '🍷 Бордовый Бархат',
    amethyst: '✨ Пурпурный Витраж',
  },
  el: {
    midnight: '🌙 Νυχτερινός Καθεδρικός',
    emerald: '🌿 Σμαραγδένια Κοιλάδα',
    crimson: '🍷 Πορφυρό Βελούδο',
    amethyst: '✨ Μωβ Βιτρό',
  },
  ro: {
    midnight: '🌙 Catedrala Nopții',
    emerald: '🌿 Valea de Smarald',
    crimson: '🍷 Catifea Vișinie',
    amethyst: '✨ Vitraliu Violet',
  },
  tl: {
    midnight: '🌙 Katedral sa Hatinggabi',
    emerald: '🌿 Lambak Esmeralda',
    crimson: '🍷 Pulang Pelus',
    amethyst: '✨ Lilang Vitral',
  },
  ar: {
    midnight: '🌙 كاتدرائية منتصف الليل',
    emerald: '🌿 الوادي الزمردي',
    crimson: '🍷 المخمل القرمزي',
    amethyst: '✨ الزجاج المعشق الأرجواني',
  },
};

const APP_THEMES = {
  midnight: {
    id: 'midnight',
    label: '🌙 Gece Katedrali',
    accent: '#E5B84B',
    darkBg: ['#060B14', '#0F1C30', '#050810'] as const,
    lightBg: ['#FAF7F0', '#F1EADF', '#F8F6F2'] as const,
    heroDark: ['#1A2942', '#0E1729', '#090F1C'] as const,
    heroLight: ['#FFFDF9', '#F6EFE2', '#EFE5D1'] as const,
    cardDark: 'rgba(18, 29, 48, 0.92)',
    cardLight: '#FFFFFF',
    tabDark: '#0B1322',
    tabLight: '#FFFFFF',
  },
  emerald: {
    id: 'emerald',
    label: '🌿 Zümrüt Vadi',
    accent: '#34D399',
    darkBg: ['#04120E', '#09241C', '#030B08'] as const,
    lightBg: ['#F4FAF7', '#E6F4EC', '#F2F8F5'] as const,
    heroDark: ['#0F382B', '#082119', '#05140F'] as const,
    heroLight: ['#FFFFFF', '#E8F7EF', '#D7F0E3'] as const,
    cardDark: 'rgba(10, 34, 26, 0.92)',
    cardLight: '#FFFFFF',
    tabDark: '#061A14',
    tabLight: '#FFFFFF',
  },
  crimson: {
    id: 'crimson',
    label: '🍷 Bordo Kadife',
    accent: '#F59E0B',
    darkBg: ['#14060A', '#260C14', '#0D0407'] as const,
    lightBg: ['#FDF7F8', '#F7EAEC', '#FAF4F5'] as const,
    heroDark: ['#3B121E', '#210911', '#14050A'] as const,
    heroLight: ['#FFFFFF', '#FCEEEF', '#F7DDE0'] as const,
    cardDark: 'rgba(38, 13, 21, 0.92)',
    cardLight: '#FFFFFF',
    tabDark: '#1C080E',
    tabLight: '#FFFFFF',
  },
  amethyst: {
    id: 'amethyst',
    label: '✨ Mor Vitray',
    accent: '#C084FC',
    darkBg: ['#0C0618', '#1A0E33', '#070410'] as const,
    lightBg: ['#FAF7FD', '#F1E9FA', '#F7F3FC'] as const,
    heroDark: ['#29154D', '#180C2E', '#0F071E'] as const,
    heroLight: ['#FFFFFF', '#F3EBFC', '#E8D9FA'] as const,
    cardDark: 'rgba(26, 15, 50, 0.92)',
    cardLight: '#FFFFFF',
    tabDark: '#120924',
    tabLight: '#FFFFFF',
  },
} as const;
type AppThemeKey = keyof typeof APP_THEMES;

function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Güvenlik: Metin temizleme (XSS / kontrol karakteri / aşırı uzunluk koruması)
function sanitizeUserText(input: string, maxLen: number = 280): string {
  return String(input || '')
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

// Güvenlik: PostgREST / SQL arama filtresi enjeksiyon koruması
function sanitizeSearchQuery(input: string): string {
  return String(input || '')
    .replace(/[%,()*'"\\;]/g, '')
    .trim()
    .slice(0, 60);
}

function getJerusalemBearing(lat1: number, lon1: number) {
  const lat2 = 31.7785;
  const lon2 = 35.2296;
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const y = Math.sin(dLon) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLon);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function getLiturgicalTheme(dateObj: Date = new Date()) {
  const now = dateObj;
  const m = now.getMonth() + 1;
  const d = now.getDate();

  if ((m === 12 && d >= 25) || (m === 1 && d <= 6)) {
    return {
      key: 'christmas' as const,
      accent: '#EAB308',
      stainedGlass: '#F59E0B',
      darkBg: ['#0D0A06', '#1C140A', '#07090F'] as const,
      lightBg: ['#FBF9F4', '#F7F1E3', '#FAF8F5'] as const,
    };
  }
  if ((m === 11 && d >= 27) || (m === 12 && d < 25)) {
    return {
      key: 'advent' as const,
      accent: '#C084FC',
      stainedGlass: '#9333EA',
      darkBg: ['#0B0714', '#1A0F2E', '#07090F'] as const,
      lightBg: ['#FAF8FC', '#F3EDF9', '#F8F7FA'] as const,
    };
  }
  if (m === 3 || (m === 4 && d <= 15)) {
    return {
      key: 'lent' as const,
      accent: '#C084FC',
      stainedGlass: '#7E22CE',
      darkBg: ['#0B0714', '#180E29', '#07090F'] as const,
      lightBg: ['#FAF8FC', '#F3EDF9', '#F8F7FA'] as const,
    };
  }
  if (m === 5 && d >= 15 && d <= 31) {
    return {
      key: 'pentecost' as const,
      accent: '#F87171',
      stainedGlass: '#DC2626',
      darkBg: ['#14080A', '#240E13', '#07090F'] as const,
      lightBg: ['#FCF8F8', '#F9EDED', '#FAF8F8'] as const,
    };
  }
  return {
    key: 'ordinary' as const,
    accent: '#D4AF37',
    stainedGlass: '#10B981',
    darkBg: ['#080C14', '#111B2B', '#070A10'] as const,
    lightBg: ['#FAF8F5', '#F3EFE8', '#F7F8FA'] as const,
  };
}



// Yılın her günü otomatik değişen Azizler, Elçiler ve Kilise Babaları Takvimi (Asla tek isimde sabit kalmaz)
const ROTATING_DAILY_SAINTS: {
  name: Record<string, string>;
  feast: Record<string, string>;
  prayer: Record<string, string>;
}[] = [
  {
    name: { tr: 'Aziz Petrus (Elçi)', en: 'St. Peter the Apostle', es: 'San Pedro Apóstol', fr: 'Saint Pierre Apôtre', de: 'Hl. Petrus', it: 'San Pietro Apostolo', pt: 'São Pedro Apóstolo', ru: 'Апостол Пётр', el: 'Απόστολος Πέτρος', ro: 'Sfântul Apostol Petru', tl: 'San Pedro Apostol', ar: 'القديس بطرس الرسول' },
    feast: { tr: 'İman Kayası ve İlk Elçi', en: 'Rock of Faith & Chief Apostle' },
    prayer: { tr: 'Ya Rab, sarsılmaz bir imanla Sana tutunmamızı ve fırtınalarda gözümüzü Senden ayırmamamızı sağla.', en: 'Lord, grant us unshakable faith to keep our eyes fixed on You through every storm.' },
  },
  {
    name: { tr: 'Aziz Yuhanna (İncil Yazarı)', en: 'St. John the Evangelist', es: 'San Juan Evangelista', fr: 'Saint Jean l’Évangéliste', de: 'Hl. Johannes', it: 'San Giovanni Evangelista', pt: 'São João Evangelista', ru: 'Апостол Иоанн Богослов', el: 'Άγιος Ιωάννης ο Θεολόγος', ro: 'Sfântul Ioan Evanghelistul', tl: 'San Juan Ebanghelista', ar: 'القديس يوحنا الإنجيلي' },
    feast: { tr: 'İlahi Sevgi Elçisi', en: 'Apostle of Divine Love' },
    prayer: { tr: 'Sevgi kaynağı Tanrım, kalplerimizi birbirimize karşı saf ve fedakâr sevgiyle doldur.', en: 'God of love, fill our hearts with pure and selfless love for one another.' },
  },
  {
    name: { tr: 'Meryem Ana (Tanrı Doğuran)', en: 'Blessed Virgin Mary', es: 'Santísima Virgen María', fr: 'Sainte Vierge Marie', de: 'Selige Jungfrau Maria', it: 'Beata Vergine Maria', pt: 'Bem-Aventurada Virgem Maria', ru: 'Пресвятая Богородица', el: 'Παναγία Θεοτόκος', ro: 'Sfânta Fecioară Maria', tl: 'Mahal na Birheng Maria', ar: 'القديسة مريم العذراء' },
    feast: { tr: 'Lütuf Dolu Anne ve Şefaatçi', en: 'Mother of Grace & Mercy' },
    prayer: { tr: 'Rabbin sözüne alçakgönüllülükle "Olsun" diyebilen temiz ve teslimiyet dolu bir yürek bağışla.', en: 'Grant us a humble and trusting heart that says "Let it be" to the Word of the Lord.' },
  },
  {
    name: { tr: 'Aziz Nikolaos (Myra Episkoposu)', en: 'St. Nicholas of Myra', es: 'San Nicolás de Mira', fr: 'Saint Nicolas de Myre', de: 'Hl. Nikolaus von Myra', it: 'San Nicola di Mira', pt: 'São Nicolau de Mira', ru: 'Святитель Николай Чудотворец', el: 'Άγιος Νικόλαος Μύρων', ro: 'Sfântul Nicolae', tl: 'San Nicolas ng Myra', ar: 'القديس نيقولاوس' },
    feast: { tr: 'Yoksulların ve Muhtaçların Koruyucusu', en: 'Wonderworker & Protector of the Poor' },
    prayer: { tr: 'Cömertlik ve merhamet ruhuyla gizlice iyilik yapmayı, düşkünlere el uzatmayı bize öğret.', en: 'Teach us to give generously in secret and extend mercy to all in need.' },
  },
  {
    name: { tr: 'Assisili Aziz Fransis', en: 'St. Francis of Assisi', es: 'San Francisco de Asís', fr: 'Saint François d’Assise', de: 'Hl. Franziskus von Assisi', it: 'San Francesco d’Assisi', pt: 'São Francisco de Assis', ru: 'Франциск Ассизский', el: 'Άγιος Φραγκίσκος της Ασίζης', ro: 'Sfântul Francisc de Assisi', tl: 'San Francisco ng Assisi', ar: 'القديس فرنسيس الأسيزي' },
    feast: { tr: 'Barış, Tevazu ve Yaratılış Elçisi', en: 'Herald of Peace & Humility' },
    prayer: { tr: 'Ya Rab, beni barışının aracı kıl; nefretin olduğu yere sevgi, karanlığın olduğu yere ışık götüreyim.', en: 'Lord, make me an instrument of Your peace; where there is hatred, let me sow love.' },
  },
  {
    name: { tr: 'Altın Ağızlı Aziz Yuhanna (Hrisostomos)', en: 'St. John Chrysostom', es: 'San Juan Crisóstomo', fr: 'Saint Jean Chrysostome', de: 'Hl. Johannes Chrysostomus', it: 'San Giovanni Crisostomo', pt: 'São João Crisóstomo', ru: 'Иоанн Златоуст', el: 'Άγιος Ιωάννης ο Χρυσόστομος', ro: 'Sfântul Ioan Gură de Aur', tl: 'San Juan Crisostomo', ar: 'القديس يوحنا الذهبي الفم' },
    feast: { tr: 'Kutsal Litürji ve Hikmet Öğretmeni', en: 'Doctor of the Sacred Liturgy' },
    prayer: { tr: 'Her şey için şükretmeyi, darlıkta ve bollukta Senin adaletine güvenmeyi yüreğimize nakşet.', en: 'Inscribe gratitude upon our hearts in every season of life, glory to God for all things.' },
  },
  {
    name: { tr: 'Aziz Pavlus (Ulusların Elçisi)', en: 'St. Paul the Apostle', es: 'San Pablo Apóstol', fr: 'Saint Paul Apôtre', de: 'Hl. Paulus', it: 'San Paolo Apostolo', pt: 'São Paulo Apóstolo', ru: 'Апостол Павел', el: 'Απόστολος Παύλος', ro: 'Sfântul Apostol Pavel', tl: 'San Pablo Apostol', ar: 'القديس بولس الرسول' },
    feast: { tr: 'Müjde’nin Sarsılmaz Habercisi', en: 'Herald of the Gospel to the Nations' },
    prayer: { tr: 'Beni güçlendiren Mesih sayesinde her şeye dayanacak iman cesaretini içimizde diri tut.', en: 'Keep alive in us the courage of faith through Christ who strengthens us.' },
  },
  {
    name: { tr: 'Mecdelli Azize Meryem', en: 'St. Mary Magdalene', es: 'Santa María Magdalena', fr: 'Sainte Marie-Madeleine', de: 'Hl. Maria Magdalena', it: 'Santa Maria Maddalena', pt: 'Santa Maria Madalena', ru: 'Равноапостольная Мария Магдалина', el: 'Αγία Μαρία η Μαγδαληνή', ro: 'Sfânta Maria Magdalena', tl: 'Santa Maria Magdalena', ar: 'القديسة مريم المجدلية' },
    feast: { tr: 'Dirilişin İlk Tanığı', en: 'First Witness of the Resurrection' },
    prayer: { tr: 'Dirilmiş Rabbin sevincini gözyaşlarımızın ortasında bile tanımamızı ve müjdelememizi sağla.', en: 'Help us recognize the Risen Lord even amidst our tears and proclaim His joy.' },
  },
  {
    name: { tr: 'Aziz İstefanos (İlk Şehit)', en: 'St. Stephen the Protomartyr', es: 'San Esteban Protomártir', fr: 'Saint Étienne', de: 'Hl. Stephanus', it: 'Santo Stefano', pt: 'Santo Estêvão', ru: 'Первомученик Стефан', el: 'Άγιος Στέφανος ο Πρωτομάρτυρας', ro: 'Sfântul Arhidiacon Ștefan', tl: 'San Esteban', ar: 'القديس إسطفانوس أول الشهداء' },
    feast: { tr: 'Bağışlama ve İman Cesareti', en: 'Crown of Forgiveness & Courage' },
    prayer: { tr: 'Bize kötülük edenleri bile yürekten bağışlayacak göksel bir merhamet ve sabır ver.', en: 'Grant us heavenly mercy and patience to forgive wholeheartedly even those who wrong us.' },
  },
  {
    name: { tr: 'Nusaybinli Aziz Efrem (Süryani Kilise Babası)', en: 'St. Ephrem the Syrian', es: 'San Efrén de Siria', fr: 'Saint Éphrem le Syrien', de: 'Hl. Ephräm der Syrer', it: 'Sant’Efrem il Siro', pt: 'Santo Efrém da Síria', ru: 'Ефрем Сирин', el: 'Άγιος Εφραίμ ο Σύρος', ro: 'Sfântul Efrem Sirul', tl: 'San Efren ng Siria', ar: 'القديس أفرام السرياني' },
    feast: { tr: 'Kutsal Ruh’un Arpı ve Dua Şairi', en: 'Harp of the Holy Spirit' },
    prayer: { tr: 'Efendim, benden tembellik ve umutsuzluk ruhunu uzaklaştır; bana iffet, alçakgönüllülük, sabır ve sevgi ruhu ver.', en: 'O Lord, take from me the spirit of sloth and despair; grant me humility, patience, and love.' },
  },
  {
    name: { tr: 'Krikor Lusavoriç (Aydınlatıcı Aziz Krikor)', en: 'St. Gregory the Illuminator', es: 'San Gregorio Iluminador', fr: 'Saint Grégoire l’Illuminateur', de: 'Hl. Gregor der Erleuchter', it: 'San Gregorio Illuminatore', pt: 'São Gregório Iluminador', ru: 'Григорий Просветитель', el: 'Άγιος Γρηγόριος ο Φωτιστής', ro: 'Sfântul Grigorie Luminătorul', tl: 'San Gregorio Illuminator', ar: 'القديس غريغوريوس المنور' },
    feast: { tr: 'Sabır, Umut ve Nur Elçisi', en: 'Torch of Patience & Light' },
    prayer: { tr: 'En karanlık kuyularda bile Senin sönmeyen ışığına umutla sarılmamızı sağla.', en: 'Even in the darkest depths, keep our hope anchored in Your unquenchable light.' },
  },
  {
    name: { tr: 'Hippolu Aziz Augustinus', en: 'St. Augustine of Hippo', es: 'San Agustín de Hipona', fr: 'Saint Augustin d’Hippone', de: 'Hl. Augustinus', it: 'Sant’Agostino', pt: 'Santo Agostinho', ru: 'Блаженный Августин', el: 'Άγιος Αυγουστίνος', ro: 'Sfântul Augustin', tl: 'San Agustin ng Hippo', ar: 'القديس أوغسطينوس' },
    feast: { tr: 'Lütuf ve Hakikat Arayıcısı', en: 'Doctor of Grace' },
    prayer: { tr: 'Bizi kendin için yarattın Ya Rab; Sana kavuşup Sende dinlenene dek huzursuzdur yüreğimiz.', en: 'You have made us for Yourself, O Lord, and our heart is restless until it rests in You.' },
  },
  {
    name: { tr: 'Aziz Büyük Basileios (Kayseri Episkoposu)', en: 'St. Basil the Great', es: 'San Basilio Magno', fr: 'Saint Basile le Grand', de: 'Hl. Basilius der Große', it: 'San Basilio Magno', pt: 'São Basílio Magno', ru: 'Василий Великий', el: 'Μέγας Βασίλειος', ro: 'Sfântul Vasile cel Mare', tl: 'San Basilio ang Dakila', ar: 'القديس باسيليوس الكبير' },
    feast: { tr: 'Şefkat, İlim ve Adalet Önderi', en: 'Pillar of Compassion & Wisdom' },
    prayer: { tr: 'Aklımızı hikmetinle aydınlat, ellerimizi ihtiyaç sahiplerine bereket dağıtmak için güçlendir.', en: 'Illumine our minds with Your wisdom and strengthen our hands to bless those in need.' },
  },
  {
    name: { tr: 'Aziz Georgios (Aya Yorgi)', en: 'St. George the Martyr', es: 'San Jorge Mártir', fr: 'Saint Georges', de: 'Hl. Georg', it: 'San Giorgio', pt: 'São Jorge', ru: 'Георгий Победоносец', el: 'Άγιος Γεώργιος ο Τροπαιοφόρος', ro: 'Sfântul Gheorghe', tl: 'San Jorge', ar: 'القديس جاورجيوس' },
    feast: { tr: 'Cesaret ve Kötülüğe Karşı Zafer', en: 'Victory of Faith Over Evil' },
    prayer: { tr: 'Ruhsal mücadelelerimizde korkusuz bir yürek ve iyilikle kötülüğü yenme gücü bağışla.', en: 'Grant us a fearless heart in spiritual trials and strength to overcome evil with good.' },
  },
  {
    name: { tr: 'Lisyö’lü Azize Tereza', en: 'St. Thérèse of Lisieux', es: 'Santa Teresita de Lisieux', fr: 'Sainte Thérèse de Lisieux', de: 'Hl. Theresia von Lisieux', it: 'Santa Teresa di Lisieux', pt: 'Santa Teresinha de Lisieux', ru: 'Тереза из Лизьё', el: 'Αγία Θηρεσία του Λιζιέ', ro: 'Sfânta Tereza de Lisieux', tl: 'Santa Teresita ng Lisieux', ar: 'القديسة تريزا الطفل يسوع' },
    feast: { tr: 'Küçük Sevgi Yolu', en: 'The Little Way of Love' },
    prayer: { tr: 'Günlük hayatın en küçük işlerini bile büyük bir sevgi ve içtenlikle Senin için yapmamızı sağla.', en: 'Help us do even the smallest daily tasks with great love and sincerity for You.' },
  },
  {
    name: { tr: 'Vaftizci Aziz Yahya', en: 'St. John the Baptist', es: 'San Juan Bautista', fr: 'Saint Jean-Baptiste', de: 'Hl. Johannes der Täufer', it: 'San Giovanni Battista', pt: 'São João Batista', ru: 'Иоанн Предтеча', el: 'Άγιος Ιωάννης ο Πρόδρομος', ro: 'Sfântul Ioan Botezătorul', tl: 'San Juan Bautista', ar: 'القديس يوحنا المعمدان' },
    feast: { tr: 'Rabbin Yolunu Hazırlayan Peygamber', en: 'Forerunner of the Lord' },
    prayer: { tr: 'Benliğimizin azalmasını, Mesih’in ise hayatımızda ve sözlerimizde her gün büyümesini nasip et.', en: 'Grant that our ego may decrease while Christ increases daily in our lives and words.' },
  },
  {
    name: { tr: 'Aziz Matta (Elçi ve İncil Yazarı)', en: 'St. Matthew the Evangelist', es: 'San Mateo Evangelista', fr: 'Saint Matthieu', de: 'Hl. Matthäus', it: 'San Matteo', pt: 'São Mateus', ru: 'Апостол Матфей', el: 'Απόστολος Ματθαίος', ro: 'Sfântul Matei', tl: 'San Mateo', ar: 'القديس متى الإنجيلي' },
    feast: { tr: 'Tövbe ve Yeni Başlangıç Çağrısı', en: 'Call to Mercy & New Life' },
    prayer: { tr: 'Çağrını duyduğumuz anda dünyevi yükleri geride bırakıp sevinçle Senin ardınca yürümeyi öğret.', en: 'Teach us to rise joyfully at Your call, leaving behind worldly burdens to follow You.' },
  },
  {
    name: { tr: 'Aziz Luka (Hekim ve İncil Yazarı)', en: 'St. Luke the Evangelist', es: 'San Lucas Evangelista', fr: 'Saint Luc', de: 'Hl. Lukas', it: 'San Luca', pt: 'São Lucas', ru: 'Апостол Лука', el: 'Απόστολος Λουκάς', ro: 'Sfântul Luca', tl: 'San Lucas', ar: 'القديس لوقا الإنجيلي' },
    feast: { tr: 'Ruhların ve Bedenlerin Şifası', en: 'Beloved Physician & Evangelist' },
    prayer: { tr: 'Hastalara şifa, kırık kalplere teselli ve tüm insanlara Senin şefkatli merhametini ulaştır.', en: 'Bring healing to the sick, comfort to broken hearts, and Your tender mercy to all.' },
  },
  {
    name: { tr: 'Aziz Markos (İncil Yazarı)', en: 'St. Mark the Evangelist', es: 'San Marcos Evangelista', fr: 'Saint Marc', de: 'Hl. Markus', it: 'San Marco', pt: 'São Marcos', ru: 'Апостол Марк', el: 'Απόστολος Μάρκος', ro: 'Sfântul Marcu', tl: 'San Marcos', ar: 'القديس مرقس الإنجيلي' },
    feast: { tr: 'Hizmetkâr Kral’ın Müjdecisi', en: 'Proclaimer of the Servant King' },
    prayer: { tr: 'Hizmet edilmeye değil, sevgiyle hizmet etmeye gelen Mesih’in izinde yürümemizi sağla.', en: 'Help us walk in the footsteps of Christ, who came not to be served, but to serve in love.' },
  },
  {
    name: { tr: 'İskenderiyeli Aziz Atanasius', en: 'St. Athanasius of Alexandria', es: 'San Atanasio', fr: 'Saint Athanase', de: 'Hl. Athanasius', it: 'Sant’Atanasio', pt: 'Santo Atanásio', ru: 'Афанасий Великий', el: 'Μέγας Αθανάσιος', ro: 'Sfântul Atanasie', tl: 'San Atanasio', ar: 'القديس أثناسيوس الرسولي' },
    feast: { tr: 'Gerçek İmanın Sarsılmaz Sütunu', en: 'Pillar of Orthodoxy' },
    prayer: { tr: 'Zorluklar karşısında hakikatten taviz vermeden sevgi ve doğruluk içinde kalmamızı sağla.', en: 'Keep us steadfast in truth and charity without wavering in times of trial.' },
  },
  {
    name: { tr: 'Padovalı Aziz Antonius', en: 'St. Anthony of Padua', es: 'San Antonio de Padua', fr: 'Saint Antoine de Padoue', de: 'Hl. Antonius von Padua', it: 'Sant’Antonio di Padova', pt: 'Santo Antônio de Pádua', ru: 'Антоний Падуанский', el: 'Άγιος Αντώνιος της Πάδοβας', ro: 'Sfântul Anton de Padova', tl: 'San Antonio ng Padua', ar: 'القديس أنطونيوس البادواني' },
    feast: { tr: 'Kaybolanların Umudu ve Müjde Vaizi', en: 'Finder of the Lost & Preacher of Hope' },
    prayer: { tr: 'Yolunu ve umudunu kaybeden her cana Senin rehberliğini ve esenliğini buldur.', en: 'Guide every soul who feels lost back into Your peace and loving direction.' },
  },
];

// Yılın her günü için 2. Günlük Ayet (Akşam / Tefekkür Ayeti) havuzu — 1. Ayetten her zaman farklıdır
const SECOND_DAILY_VERSES_TR = [
  '"Yorgun olanlar ve yükü ağır olanlar, hepiniz bana gelin; ben size rahat veririm." — Matta 11:28',
  '"Rab çobanımdır, eksiğim olmaz. Beni yemyeşil çayırlarda yatırır, sakin sular kıyısına götürür." — Mezmurlar 23:1-2',
  '"Size esenlik bırakıyorum, size kendi esenliğimi veriyorum. Yüreğiniz sıkılmasın ve korkmasın." — Yuhanna 14:27',
  '"Her şeyden önce birbirinizi candan sevin; çünkü sevgi birçok günahı örter." — 1. Petrus 4:8',
  '"Rabbe güven bütün yüreğinle, kendi anlayışına dayanma; yaptığın her işte Onu an, O senin yollarını düzeltir." — Süleyman’ın Özdeyişleri 3:5-6',
  '"İsteyin, size verilecektir; arayın, bulacaksınız; kapıyı çalın, size açılacaktır." — Matta 7:7',
  '"Tanrı bizim sığınağımız ve gücümüzdür, sıkıntı anında hep hazır bir yardımdır." — Mezmurlar 46:1',
  '"Mesih’in esenliği yüreklerinizde hakem olsun; ve şükredici olun." — Koloseliler 3:15',
  '"Işığınız insanların önünde öyle parlasın ki, iyi işlerinizi görerek göklerdeki Babanızı yüceltsinler." — Matta 5:16',
  '"Korkma, çünkü ben seninleyim; yılgınlığa kapılma, çünkü senin Tanrın benim. Seni güçlendireceğim." — Yeşaya 41:10',
  '"Sevinçle umutlanın, sıkıntıda sabırlı olun, kendinizi duaya verin." — Romalılar 12:12',
  '"Sözün adımlarım için çıra, yolum için ışıktır." — Mezmurlar 119:105',
  '"Beni güçlendirenin aracılığıyla her şeyi yapabilirim." — Filipililer 4:13',
  '"Ne mutlu barışı sağlayanlara! Çünkü onlara Tanrı çocukları denecek." — Matta 5:9',
  '"Rab iyidir, sıkıntı gününde sığınaktır; kendisine güvenenleri bilir." — Nahum 1:7',
  '"Birbirinize karşı iyi yürekli, şefkatli olun; Tanrı sizi Mesih’te bağışladığı gibi birbirinizi bağışlayın." — Efesliler 4:32',
];

const SECOND_DAILY_VERSES_EN = [
  '"Come to me, all who labor and are heavy laden, and I will give you rest." — Matthew 11:28',
  '"The Lord is my shepherd; I shall not want. He makes me lie down in green pastures." — Psalm 23:1-2',
  '"Peace I leave with you; my peace I give to you. Let not your hearts be troubled, neither let them be afraid." — John 14:27',
  '"Above all, keep loving one another earnestly, since love covers a multitude of sins." — 1 Peter 4:8',
  '"Trust in the Lord with all your heart, and do not lean on your own understanding." — Proverbs 3:5',
  '"Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you." — Matthew 7:7',
  '"God is our refuge and strength, a very present help in trouble." — Psalm 46:1',
  '"Let the peace of Christ rule in your hearts, and be thankful." — Colossians 3:15',
  '"Let your light shine before others, so that they may see your good works and give glory to your Father." — Matthew 5:16',
  '"Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you." — Isaiah 41:10',
  '"Rejoice in hope, be patient in tribulation, be constant in prayer." — Romans 12:12',
  '"Your word is a lamp to my feet and a light to my path." — Psalm 119:105',
];

function getDaySeed(dateObj: Date): number {
  const startOfYear = new Date(dateObj.getFullYear(), 0, 0);
  const diff = dateObj.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return dateObj.getFullYear() * 367 + dayOfYear;
}

function getRotatingDailySaint(dateObj: Date) {
  const seed = getDaySeed(dateObj);
  return ROTATING_DAILY_SAINTS[seed % ROTATING_DAILY_SAINTS.length];
}

function getSecondDailyVerseText(langCode: string, dateObj: Date, primaryVerse: string): string {
  const seed = getDaySeed(dateObj);
  // Ayrıca getDailyVerse fonksiyonunu farklı bir gün ofsetiyle de çağırıp zenginleştirelim
  const shiftedDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate() + 17);
  const altFromCanon = getDailyVerse(langCode, shiftedDate);
  if (altFromCanon && altFromCanon.trim() && altFromCanon.trim() !== primaryVerse.trim()) {
    return altFromCanon;
  }
  const pool = langCode === 'tr' ? SECOND_DAILY_VERSES_TR : SECOND_DAILY_VERSES_EN;
  const pick = pool[seed % pool.length];
  if (pick !== primaryVerse) return pick;
  return pool[(seed + 1) % pool.length];
}

// 60 FPS GPU Hızlandırmalı, Sıfır Kasma Yapan İzole Kudüs Pusulası Bileşeni
// (Ana uygulamayı saniyede 25 kez yeniden render etmez; sadece kendi içinde yumuşatılmış açı döner!)
const SmoothCompassModal = React.memo(function SmoothCompassModal({
  visible,
  onClose,
  userLat,
  userLon,
  isDark,
  gold,
  textPrimary,
  textSecondary,
  titleLabel,
  jerusalemLabel,
  alignedHint,
  rotateHint,
}: any) {
  const [displayHeading, setDisplayHeading] = useState(0);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const continuousAngleRef = useRef(0);
  const smoothHeadingRef = useRef<number | null>(null);
  const lastUiTickRef = useRef(0);

  const jerusalemAngle = useMemo(() => getJerusalemBearing(userLat, userLon), [userLat, userLon]);

  useEffect(() => {
    if (!visible) return;
    let sub: any;
    smoothHeadingRef.current = null;

    try {
      Magnetometer.setUpdateInterval(50);
      sub = Magnetometer.addListener((data) => {
        // Android / iOS standart manyetometre kuzey açısı (x, y)
        let rawAngle = Math.atan2(data.y, data.x) * (180 / Math.PI);
        rawAngle = (rawAngle + 360) % 360;

        // Alçak geçiren filtre (Low-Pass Filter) ile titreşimi ve sıçramayı yok et
        if (smoothHeadingRef.current === null) {
          smoothHeadingRef.current = rawAngle;
          continuousAngleRef.current = jerusalemAngle - rawAngle;
          rotateAnim.setValue(continuousAngleRef.current);
        } else {
          let delta = rawAngle - smoothHeadingRef.current;
          if (delta > 180) delta -= 360;
          if (delta < -180) delta += 360;
          smoothHeadingRef.current = (smoothHeadingRef.current + delta * 0.22 + 360) % 360;

          const desired = jerusalemAngle - smoothHeadingRef.current;
          let rotDelta = ((desired - continuousAngleRef.current + 540) % 360) - 180;
          continuousAngleRef.current += rotDelta;

          Animated.timing(rotateAnim, {
            toValue: continuousAngleRef.current,
            duration: 55,
            useNativeDriver: true,
          }).start();
        }

        const nowMs = Date.now();
        if (nowMs - lastUiTickRef.current >= 140) {
          lastUiTickRef.current = nowMs;
          const rounded = Math.round(smoothHeadingRef.current);
          setDisplayHeading((prev) => (prev === rounded ? prev : rounded));
        }
      });
    } catch (e) {}

    return () => {
      if (sub) sub.remove();
    };
  }, [visible, jerusalemAngle]);

  if (!visible) return null;

  const angleDiff = Math.abs(((displayHeading - jerusalemAngle + 540) % 360) - 180);
  const isAligned = angleDiff <= 10;

  const spin = rotateAnim.interpolate({
    inputRange: [-36000, 36000],
    outputRange: ['-36000deg', '36000deg'],
  });

  return (
    <Modal visible={true} animationType="fade" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.halfModal, { backgroundColor: isDark ? '#0F172A' : '#FFFFFF' }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ color: gold, fontSize: 18, fontWeight: 'bold' }}>{titleLabel}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <X color={textPrimary} size={24} />
            </TouchableOpacity>
          </View>

          <View style={{ alignItems: 'center', justifyContent: 'center', marginVertical: 12 }}>
            <Animated.View
              renderToHardwareTextureAndroid={true}
              style={[
                styles.compassOuterRing,
                {
                  borderColor: isAligned ? '#10B981' : gold,
                  backgroundColor: isAligned ? 'rgba(16,185,129,0.12)' : 'rgba(212,175,55,0.05)',
                  transform: [{ rotate: spin }],
                },
              ]}
            >
              <Svg width="96" height="96" viewBox="0 0 100 100">
                <Line x1="50" y1="10" x2="50" y2="88" stroke={isAligned ? '#10B981' : gold} strokeWidth="6" strokeLinecap="round" />
                <Line x1="26" y1="35" x2="74" y2="35" stroke={isAligned ? '#10B981' : gold} strokeWidth="6" strokeLinecap="round" />
                <Circle cx="50" cy="10" r="4.5" fill={isAligned ? '#10B981' : gold} />
              </Svg>
            </Animated.View>

            <Text style={{ color: isAligned ? '#10B981' : textPrimary, fontWeight: 'bold', fontSize: 16, marginTop: 14 }}>
              {isAligned
                ? `✓ ${jerusalemLabel} (${Math.round(jerusalemAngle)}°)`
                : `${jerusalemLabel}: ${Math.round(jerusalemAngle)}° (${displayHeading}°)`}
            </Text>
            <Text style={{ color: textSecondary, fontSize: 12, marginTop: 4 }}>
              {isAligned ? alignedHint : rotateHint}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
});

const PrayerCountdownBox = React.memo(function PrayerCountdownBox({
  scheduleList,
  activeBells,
  notificationsEnabled,
  silentMode,
  bellPlayer,
  isDark,
  activeTheme,
  gold,
  textPrimary,
  textSecondary,
  nextPrayerLabel,
  seasonLabel,
  stainedGlass,
  auraScale,
}: any) {
  const [countdown, setCountdown] = useState('00:00:00');
  const [nextPrayerName, setNextPrayerName] = useState('');
  const lastRungMinuteRef = useRef<string>('');

  useEffect(() => {
    const tick = async () => {
      const now = new Date();
      const list = scheduleList || PRAYER_SCHEDULES.Catholic;
      let target = null;
      let pName = '';

      const currentKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}:${now.getMinutes()}`;
      if (now.getSeconds() === 0 && lastRungMinuteRef.current !== currentKey && notificationsEnabled && !silentMode) {
        for (let idx = 0; idx < list.length; idx++) {
          const p = list[idx];
          if (p.hour === now.getHours() && p.minute === now.getMinutes() && activeBells[String(idx)] !== false) {
            lastRungMinuteRef.current = currentKey;
            try {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              await bellPlayer.seekTo(0);
              bellPlayer.play();
            } catch (e) {}
          }
        }
      }

      for (let p of list) {
        const pDate = new Date();
        pDate.setHours(p.hour, p.minute, 0, 0);
        if (pDate > now) {
          target = pDate;
          pName = p.name;
          break;
        }
      }

      if (!target) {
        target = new Date();
        target.setDate(target.getDate() + 1);
        target.setHours(list[0].hour, list[0].minute, 0, 0);
        pName = list[0].name;
      }

      setNextPrayerName(pName);
      const diff = target.getTime() - now.getTime();
      const hrs = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setCountdown(`${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [scheduleList, activeBells, notificationsEnabled, silentMode]);

  return (
    <Animated.View
      style={[
        styles.cathedralCardFrame,
        {
          borderColor: gold,
          shadowColor: stainedGlass,
          transform: [{ scale: auraScale }],
        },
      ]}
    >
      <LinearGradient
        colors={isDark ? activeTheme.heroDark : activeTheme.heroLight}
        style={styles.countdownCard}
      >
        <View style={{ width: 44, height: 3, borderRadius: 2, backgroundColor: gold, marginBottom: 14, opacity: 0.9 }} />
        <Text style={[styles.cardSubtitle, { color: textSecondary }]}>{nextPrayerLabel}</Text>
        <Text style={[styles.prayerTitle, { color: textPrimary }]}>{nextPrayerName}</Text>
        <Text style={[styles.timerText, { color: gold }]}>{countdown}</Text>
        <View style={[styles.seasonPill, { borderColor: gold }]}>
          <Text style={{ color: gold, fontSize: 11, fontWeight: '700' }}>✦ {seasonLabel}</Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
});

export default function App() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isWideScreen = screenWidth >= 600;
  const responsiveContainerStyle = isWideScreen
    ? { width: '100%' as const, maxWidth: 680, alignSelf: 'center' as const }
    : { width: '100%' as const };

  const deviceLang = Localization.getLocales()?.[0]?.languageCode || 'en';
  const [lang, setLang] = useState<string>(TRANSLATIONS[deviceLang] ? deviceLang : 'en');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Görsel Ayet Kartı Yakalama Referansı (Tam Ekran/Hikaye Çözünürlüğü)
  const verseCardShotRef = useRef<View>(null);

  const [isDark, setIsDark] = useState(true);
  const [appThemeKey, setAppThemeKey] = useState<AppThemeKey>('midnight');
  const [remoteConfig, setRemoteConfig] = useState<{
    bell_url?: string;
    rain_url?: string;
    organ_url?: string;
    announcement_tr?: string;
    announcement_en?: string;
    daily_verse_override?: string;
    maintenance_mode?: boolean;
    prayer_schedules?: Record<string, { name: string; hour: number; minute: number }[]>;
    radio_overrides?: { name: string; url: string }[];
  }>({});
  const [denomination, setDenomination] = useState<string>('Catholic');
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [activeTab, setActiveTab] = useState<'home' | 'bible' | 'rosary' | 'candles' | 'map'>('home');
  const [mapReady, setMapReady] = useState(false);

  const requestAndFetchLocation = async (promptUser: boolean = true) => {
    try {
      let perm = await Location.getForegroundPermissionsAsync();
      if (perm.status !== 'granted' && promptUser) {
        perm = await Location.requestForegroundPermissionsAsync();
      }
      if (perm.status !== 'granted') {
        setHasLocationPermission(false);
        return false;
      }
      setHasLocationPermission(true);

      // 1. Önce son bilinen konumu anında al (bekletmez ve çökmez)
      const lastKnown = await Location.getLastKnownPositionAsync().catch(() => null);
      if (lastKnown?.coords) {
        const fastCoords = { latitude: lastKnown.coords.latitude, longitude: lastKnown.coords.longitude };
        setUserCoords(fastCoords);
        setMapCenter(fastCoords);
      }

      // 2. Yüksek hassasiyetli (sokak seviyesi) GPS konumunu zaman aşımı korumasıyla (6 sn) güvenli al
      const freshLoc: any = await Promise.race([
        Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Location timeout')), 6000)),
      ]).catch(() => null);

      if (freshLoc?.coords) {
        const coords = { latitude: freshLoc.coords.latitude, longitude: freshLoc.coords.longitude };
        setUserCoords(coords);
        setMapCenter(coords);
      }
      return true;
    } catch (e) {
      setHasLocationPermission(false);
      return false;
    }
  };

  const ALARM_CHANNEL_ID = 'kilise_vakti_bell_ogg_v9';

  const ensureNotificationChannelAndPerms = async (promptUser: boolean = false): Promise<boolean> => {
    if (Platform.OS === 'android') {
      try {
        await Notifications.setNotificationChannelAsync(ALARM_CHANNEL_ID, {
          name: 'Kilise Vakti Kilise Çanı Alarmları',
          importance: Notifications.AndroidImportance.MAX,
          bypassDnd: true,
          vibrationPattern: [0, 600, 250, 600, 250, 800],
          lightColor: '#E5B84B',
          lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
          sound: 'church_bell.ogg',
          enableVibrate: true,
        });
      } catch (channelErr) {}

      try {
        const getExactFn = (Notifications as any).getExactAlarmPermissionsAsync;
        const reqExactFn = (Notifications as any).requestExactAlarmPermissionsAsync;
        if (typeof getExactFn === 'function') {
          const exactStatus = await getExactFn().catch(() => null);
          const canExact = exactStatus
            ? exactStatus.granted !== false && exactStatus.canScheduleExactAlarms !== false
            : true;
          setExactAlarmGranted(canExact);
          if (!canExact && promptUser && typeof reqExactFn === 'function') {
            await reqExactFn().catch(() => {});
            const recheck = await getExactFn().catch(() => null);
            setExactAlarmGranted(
              recheck ? recheck.granted !== false && recheck.canScheduleExactAlarms !== false : true
            );
          }
        }
      } catch (exactErr) {}
    }

    try {
      let perm = await Notifications.getPermissionsAsync();
      if (perm.status !== 'granted' && promptUser) {
        perm = await Notifications.requestPermissionsAsync();
      }
      const granted = perm.status === 'granted';
      setNotifPermissionGranted(granted);
      return granted;
    } catch (e) {
      return false;
    }
  };

  // Honor / Samsung / Xiaomi dahil tüm Android cihazlarda uygulama kapalıyken gerçek kilise çanı (`church_bell.ogg`) çalan AlarmClock kurucu
  const scheduleForcedAlarmAtDate = async (targetDate: Date, title: string, body: string) => {
    if (Platform.OS === 'android') {
      try {
        await Notifications.scheduleNotificationAsync({
          content: {
            title,
            body,
            sound: 'church_bell.ogg',
            priority: Notifications.AndroidNotificationPriority.MAX,
            channelId: ALARM_CHANNEL_ID,
          } as any,
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: targetDate,
            channelId: ALARM_CHANNEL_ID,
            delivery: 'alarmClock',
          } as any,
        });
        return;
      } catch (err) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title,
            body,
            sound: 'church_bell.ogg',
            priority: Notifications.AndroidNotificationPriority.MAX,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: targetDate,
            channelId: ALARM_CHANNEL_ID,
          },
        }).catch(() => {});
        return;
      }
    } else {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: 'church_bell.ogg',
          interruptionLevel: 'timeSensitive',
        } as any,
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: targetDate,
        },
      }).catch(() => {});
    }
  };

  const triggerClosedAppAlarmTest = async () => {
    const ok = await ensureNotificationChannelAndPerms(true);
    if (!ok) {
      Alert.alert(
        lang === 'tr' ? '🔔 Bildirim İzni Gerekli' : '🔔 Permission Required',
        lang === 'tr' ? 'Test alarmı için önce bildirim izni vermelisiniz.' : 'Please allow notifications first.',
        [
          { text: t.cancel, style: 'cancel' },
          { text: lang === 'tr' ? 'Ayarları Aç' : 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }

    const fireAt = new Date(Date.now() + 15000);
    await scheduleForcedAlarmAtDate(
      fireAt,
      `🔔 ${t.appTitle} — ${lang === 'tr' ? 'Vakit Çanı Alarmı' : 'Prayer Bell Alarm'}`,
      lang === 'tr' ? 'Uygulama kapalıyken donanım alarmı başarıyla çaldı!' : 'Hardware alarm clock rang successfully!'
    );

    const allScheduled = await Notifications.getAllScheduledNotificationsAsync().catch(() => []);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      lang === 'tr' ? '⏰ 15 Saniyelik Donanım Alarmı Kuruldu!' : '⏰ 15-Second Hardware Alarm Set!',
      lang === 'tr'
        ? `Şimdi uygulamadan tamamen çıkabilir ve ekranı kilitleyebilirsiniz. 15 saniye sonra çalar saat alarmı çalacaktır. (Aktif kurulu alarm: ${allScheduled.length})`
        : `Exit the app and lock your screen — hardware alarm will ring in 15 seconds. (Scheduled: ${allScheduled.length})`
    );
  };

  const handleSelectTab = (tab: 'home' | 'bible' | 'rosary' | 'candles' | 'map') => {
    if (tab === activeTab) return;
    Haptics.selectionAsync();
    if (tab === 'map') {
      setMapReady(false);
      setActiveTab('map');
      setTimeout(() => {
        setMapReady(true);
        if (!hasLocationPermission) {
          requestAndFetchLocation(true);
        }
      }, 80);
    } else {
      setActiveTab(tab);
    }
  };
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showCompassModal, setShowCompassModal] = useState(false);
  const [showVerseCardModal, setShowVerseCardModal] = useState(false);
  const [verseCardThemeIdx, setVerseCardThemeIdx] = useState(0);
  const [customCardVerse, setCustomCardVerse] = useState<string>('');
  const [customCardRef, setCustomCardRef] = useState<string>('');

  // Uyku Zamanlayıcısı (Sleep Timer: 15 / 30 / 60 dk)
  const [sleepTimerLeftSec, setSleepTimerLeftSec] = useState<number>(0);

  // Harita Mezhep Filtresi
  const [mapDenomFilter, setMapDenomFilter] = useState<'all' | 'Catholic' | 'Orthodox' | 'Armenian' | 'Syriac' | 'Protestant'>('all');

  // Ayet Vurgulama, Kişisel Not Defteri & Profesyonel Sesli Okuma
  const [verseHighlights, setVerseHighlights] = useState<Record<string, string>>({});
  const [verseNotes, setVerseNotes] = useState<Record<string, string>>({});
  const [activeVerseActionKey, setActiveVerseActionKey] = useState<string | null>(null);
  const [editingNoteKey, setEditingNoteKey] = useState<string | null>(null);
  const [noteDraftText, setNoteDraftText] = useState<string>('');
  const [speakingVerseNum, setSpeakingVerseNum] = useState<number | null>(null);
  const bestVoiceIdRef = useRef<string | undefined>(undefined);
  const isReadingLoopActiveRef = useRef<boolean>(false);
  const lastSpokenVerseIdxRef = useRef<number>(0);

  // Ülkenin yerel saatine göre 00:00'da otomatik yenilenen gün durumu
  const [localDate, setLocalDate] = useState<Date>(() => new Date());
  const todayDateKey = `${localDate.getFullYear()}-${localDate.getMonth() + 1}-${localDate.getDate()}`;
  const dailyVerseText = useMemo(() => {
    return (remoteConfig.daily_verse_override && remoteConfig.daily_verse_override.trim())
      ? remoteConfig.daily_verse_override.trim()
      : (getDailyVerse(lang, localDate) || t.verseText);
  }, [remoteConfig.daily_verse_override, lang, todayDateKey, t.verseText]);

  const secondDailyVerseText = useMemo(() => {
    return getSecondDailyVerseText(lang, localDate, dailyVerseText);
  }, [lang, todayDateKey, dailyVerseText]);

  const todaySaint = useMemo(() => {
    return getRotatingDailySaint(localDate);
  }, [todayDateKey]);
  const effectivePrayerSchedules = (remoteConfig.prayer_schedules && remoteConfig.prayer_schedules[denomination]?.length)
    ? remoteConfig.prayer_schedules[denomination]
    : (PRAYER_SCHEDULES[denomination] || PRAYER_SCHEDULES.Catholic);
  const effectiveAmbienceUrls = {
    rain: (remoteConfig.rain_url && remoteConfig.rain_url.trim()) || HIGH_QUALITY_AMBIENCE.rain,
    organ: (remoteConfig.organ_url && remoteConfig.organ_url.trim()) || HIGH_QUALITY_AMBIENCE.organ,
  };

  const [appInitDone, setAppInitDone] = useState(false);
  const [activeBells, setActiveBells] = useState<Record<string, boolean>>({
    '0': true, '1': true, '2': true, '3': true, '4': true, '5': true, '6': true, '7': true,
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notifPermissionGranted, setNotifPermissionGranted] = useState(true);
  const [exactAlarmGranted, setExactAlarmGranted] = useState(true);
  const [silentMode, setSilentMode] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);

  // Kilise Çanı & Yüksek Kaliteli Yağmur / Katedral Orgu Ortam Sesleri
  // Uygulama içi Katedral Çanı Sesi (Metro bundler .ogg require hatasını önlemek için doğrudan akış adresi kullanılır; kapalı ekran alarmı ise res/raw/church_bell.ogg dosyasını çalar)
  const BUILTIN_BELL_URL =
    (HIGH_QUALITY_AMBIENCE as any)?.bell ||
    (AMBIENCE_STREAMS as any)?.bell ||
    'https://actions.google.com/sounds/v1/alarms/medium_bell_ringing_near.ogg';
  const bellSource = (remoteConfig.bell_url && remoteConfig.bell_url.trim())
    ? remoteConfig.bell_url.trim()
    : BUILTIN_BELL_URL;
  const bellPlayer = useAudioPlayer(bellSource);
  const bellStatus = useAudioPlayerStatus(bellPlayer);
  const [activeAmbience, setActiveAmbience] = useState<'none' | 'rain' | 'organ' | 'bell'>('none');
  const ambiencePlayer = useAudioPlayer(HIGH_QUALITY_AMBIENCE.rain);
  const ambienceStatus = useAudioPlayerStatus(ambiencePlayer);
  const bellLoopTimerRef = useRef<any>(null);

  // GPS, Kiliseler & Kullanıcı Ayin Saati Ekleme/Doğrulama
  const [userCoords, setUserCoords] = useState<{ latitude: number; longitude: number }>({ latitude: 41.0082, longitude: 28.9784 });
  const [mapCenter, setMapCenter] = useState<{ latitude: number; longitude: number }>({ latitude: 41.0082, longitude: 28.9784 });
  const [radiusKm, setRadiusKm] = useState<number>(25);
  const mapWebViewRef = useRef<WebView>(null);
  const [allChurches, setAllChurches] = useState<any[]>([]);
  const [churchSearch, setChurchSearch] = useState<string>('');
  const [dbFetchError, setDbFetchError] = useState<string>('');
  const [selectedChurch, setSelectedChurch] = useState<any>(null);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [showAddScheduleForm, setShowAddScheduleForm] = useState(false);
  const [newSchedDay, setNewSchedDay] = useState('0');
  const [newSchedTime, setNewSchedTime] = useState('10:30');
  const [newSchedLang, setNewSchedLang] = useState('');
  const [verifiedScheduleIds, setVerifiedScheduleIds] = useState<Record<string, boolean>>({});

  // Pusula (Kudüs açısı önbellekli; canlı manyetometre SmoothCompassModal içinde GPU sürücüsüyle çalışır)
  const jerusalemAngle = useMemo(
    () => getJerusalemBearing(userCoords.latitude, userCoords.longitude),
    [userCoords.latitude, userCoords.longitude]
  );

  // Tam Kutsal Kitap (76 Kitap / 1.250+ Bölüm - Tüm Mezhepler + İncil'in Tamamı + Kaldığı Yerden Devam)
  const [bibleCanonFilter, setBibleCanonFilter] = useState<'all' | 'Catholic' | 'Orthodox' | 'Armenian' | 'Syriac' | 'Protestant'>('all');
  const [bibleTestamentFilter, setBibleTestamentFilter] = useState<'nt' | 'ot' | 'all'>('nt');
  const [selectedBookId, setSelectedBookId] = useState<string>('mat');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [bibleSearch, setBibleSearch] = useState('');
  const [bookFilterQuery, setBookFilterQuery] = useState('');
  const [isPlayingBible, setIsPlayingBible] = useState(false);
  const [usingTtsFallback, setUsingTtsFallback] = useState(false);
  const [savedBookmark, setSavedBookmark] = useState<{ bookId: string; chapter: number; label: string; scrollY?: number } | null>(null);
  const [chapterVerses, setChapterVerses] = useState<{ num: number; text: string }[]>([]);
  const [loadingChapter, setLoadingChapter] = useState<boolean>(false);
  const bibleChapterCacheRef = useRef<Record<string, { num: number; text: string }[]>>({});
  const bibleScrollRef = useRef<ScrollView>(null);
  const pendingResumeScrollYRef = useRef<number | null>(null);
  const bibleFallbackTimerRef = useRef<any>(null);

  const legacyBibleBooks = BIBLE_BOOKS_BY_LANG[lang] || BIBLE_BOOKS_BY_LANG.en;
  const prayersByDenom = DENOMINATION_PRAYERS_BY_LANG[lang] || DENOMINATION_PRAYERS_BY_LANG.en;
  const baseRadioStations = RADIO_STATIONS_BY_LANG[lang] || RADIO_STATIONS_BY_LANG.en;
  const radioStations = (remoteConfig.radio_overrides && remoteConfig.radio_overrides.length > 0)
    ? remoteConfig.radio_overrides
    : baseRadioStations;

  const visibleCanonBooks = useMemo(() => {
    const q = bookFilterQuery.trim().toLowerCase();
    return FULL_BIBLE_CANON.filter((b) => {
      if (bibleCanonFilter !== 'all' && !b.canons.includes(bibleCanonFilter)) return false;
      // Arama kutusu boşken Yeni Antlaşma (İncil: Matta..Vahiy) / Eski Antlaşma filtresi uygula
      if (q.length === 0) {
        const isNT = b.bookNum >= 40 && b.bookNum <= 66;
        if (bibleTestamentFilter === 'nt' && !isNT) return false;
        if (bibleTestamentFilter === 'ot' && isNT) return false;
      } else {
        const bName = (b.names[lang] || b.names.en).toLowerCase();
        return bName.includes(q);
      }
      return true;
    });
  }, [bibleCanonFilter, bibleTestamentFilter, bookFilterQuery, lang]);

  const activeCanonBook = FULL_BIBLE_CANON.find((b) => b.id === selectedBookId) || visibleCanonBooks[0] || FULL_BIBLE_CANON[0];
  const activeBookTitle = activeCanonBook.names[lang] || activeCanonBook.names.en;
  const safeChapterNum = Math.min(Math.max(selectedChapterNum, 1), activeCanonBook.chapters);

  const fallbackAudioUrl = legacyBibleBooks[0]?.chapters[0]?.humanAudioUrl || '';
  const bibleAudioPlayer = useAudioPlayer(fallbackAudioUrl);
  const bibleAudioStatus = useAudioPlayerStatus(bibleAudioPlayer);

  // Radyo
  const [stationIdx, setStationIdx] = useState(0);
  const [isPlayingRadio, setIsPlayingRadio] = useState(false);
  const currentStation = radioStations[stationIdx % radioStations.length] || radioStations[0];
  const radioPlayer = useAudioPlayer(currentStation.url);
  const radioStatus = useAudioPlayerStatus(radioPlayer);

  // Zikirmatik, Günlük Seri & Animasyonlar
  const [selectedPrayerIdx, setSelectedPrayerIdx] = useState(0);
  const [beadCount, setBeadCount] = useState(0);
  const [totalLifetimeCount, setTotalLifetimeCount] = useState(0);
  const [milestoneBanner, setMilestoneBanner] = useState<string | null>(null);
  const beadScaleAnim = useRef(new Animated.Value(1)).current;
  const cathedralPulseAnim = useRef(new Animated.Value(0)).current;

  // Gerçekçi Mum Yakma
  const [isMainCandleLit, setIsMainCandleLit] = useState(false);
  const flameFlickerAnim = useRef(new Animated.Value(1)).current;
  const smokeRiseAnim = useRef(new Animated.Value(0)).current;

  // Dua Duvarı
  const [userCandles, setUserCandles] = useState<CandleItem[]>([]);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [likeBonus, setLikeBonus] = useState<Record<string, number>>({});
  const [newCandleText, setNewCandleText] = useState('');
  const [candleAuthorName, setCandleAuthorName] = useState('');
  const lastCandlePostAtRef = useRef<number>(0);
  const lastSchedulePostAtRef = useRef<number>(0);

  const localizedBaseCandles = INITIAL_CANDLES_BY_LANG[lang] || INITIAL_CANDLES_BY_LANG.en;
  const extraCommunityCandles = EXTRA_COMMUNITY_CANDLES_BY_LANG[lang] || EXTRA_COMMUNITY_CANDLES_BY_LANG.en;
  const quickPrayerPresets = QUICK_PRAYER_PRESETS_BY_LANG[lang] || QUICK_PRAYER_PRESETS_BY_LANG.en;
  const candles = useMemo(() => {
    return [...userCandles, ...extraCommunityCandles, ...localizedBaseCandles].map((c) => ({
      ...c,
      count: c.count + (likeBonus[c.id] || 0),
    }));
  }, [userCandles, extraCommunityCandles, localizedBaseCandles, likeBonus]);

  const liturgical = getLiturgicalTheme(localDate);
  const seasonLabelMap = {
    ordinary: t.seasonOrdinary,
    advent: t.seasonAdvent,
    christmas: t.seasonChristmas,
    lent: t.seasonLent,
    pentecost: t.seasonPentecost,
  };

  useEffect(() => {
    const task = setTimeout(() => {
      initApp();
    }, 0);

    // Animasyonlar sadece ilgili sekme açıkken çalışacak şekilde optimize edildi (Pil & GPU tasarrufu)

    return () => clearTimeout(task);
  }, []);

  useEffect(() => {
    if (activeTab !== 'home') return;
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(cathedralPulseAnim, { toValue: 1, duration: 2600, useNativeDriver: true }),
        Animated.timing(cathedralPulseAnim, { toValue: 0, duration: 2600, useNativeDriver: true }),
      ])
    );
    pulseLoop.start();
    return () => pulseLoop.stop();
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== 'candles' || !isMainCandleLit) return;
    const flameLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(flameFlickerAnim, { toValue: 1.16, duration: 750, useNativeDriver: true }),
        Animated.timing(flameFlickerAnim, { toValue: 0.92, duration: 650, useNativeDriver: true }),
      ])
    );
    const smokeLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(smokeRiseAnim, { toValue: 1, duration: 2400, useNativeDriver: true }),
        Animated.timing(smokeRiseAnim, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])
    );
    flameLoop.start();
    smokeLoop.start();
    return () => {
      flameLoop.stop();
      smokeLoop.stop();
    };
  }, [activeTab, isMainCandleLit]);

  useEffect(() => {
    fetchChurches();
  }, [denomination, mapCenter.latitude, mapCenter.longitude, radiusKm]);



  // Kullanıcının bulunduğu ülkenin yerel saatine göre tam 00:00'da günlük ayet, aziz ve litürjik dönemi otomatik yenile
  useEffect(() => {
    let midnightTimer: any;

    const scheduleNextMidnightRefresh = () => {
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      const msUntilMidnight = Math.max(nextMidnight.getTime() - now.getTime(), 1000);
      midnightTimer = setTimeout(() => {
        setLocalDate(new Date());
        scheduleNextMidnightRefresh();
      }, msUntilMidnight);
    };

    scheduleNextMidnightRefresh();

    const appStateSub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        const now = new Date();
        const nowKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
        setLocalDate((prev) => {
          const prevKey = `${prev.getFullYear()}-${prev.getMonth() + 1}-${prev.getDate()}`;
          return nowKey !== prevKey ? now : prev;
        });
        ensureNotificationChannelAndPerms(false).then((grantedNow) => {
          if (grantedNow) {
            schedulePrayerNotifications();
          }
        });
        Location.getForegroundPermissionsAsync()
          .then((p) => {
            if (p.status === 'granted') {
              setHasLocationPermission(true);
            } else {
              setHasLocationPermission(false);
            }
          })
          .catch(() => {});
      }
    });

    return () => {
      if (midnightTimer) clearTimeout(midnightTimer);
      appStateSub.remove();
    };
  }, []);

  useEffect(() => {
    if (!appInitDone) return;
    schedulePrayerNotifications();
  }, [appInitDone, denomination, activeBells, notificationsEnabled, notifPermissionGranted, silentMode, lang, todayDateKey, remoteConfig.prayer_schedules]);



  useEffect(() => {
    const targetStation = radioStations[stationIdx % radioStations.length] || radioStations[0];
    try {
      radioPlayer.replace(targetStation.url);
      if (isPlayingRadio) {
        radioPlayer.play();
      }
    } catch (e) {}
  }, [stationIdx, lang]);

  // Her dil için cihazdaki en kaliteli (Neural / Enhanced / Premium) sesi otomatik seç
  useEffect(() => {
    (async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        const targetLocale = (SPEECH_LOCALES[lang] || 'en-US').toLowerCase();
        const langPrefix = targetLocale.split('-')[0];
        const candidates = voices.filter((v) =>
          (v.language || '').toLowerCase().startsWith(langPrefix)
        );
        if (candidates.length > 0) {
          const scoreVoice = (v: any) => {
            const id = `${v.identifier || ''} ${v.name || ''}`.toLowerCase();
            let s = 0;
            if ((v.language || '').toLowerCase() === targetLocale) s += 10;
            if (v.quality === 'Enhanced') s += 50;
            if (id.includes('enhanced') || id.includes('premium') || id.includes('neural') || id.includes('wavenet') || id.includes('network') || id.includes('siri')) s += 40;
            if (id.includes('compact') || id.includes('legacy')) s -= 20;
            return s;
          };
          candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a));
          bestVoiceIdRef.current = candidates[0].identifier;
        } else {
          bestVoiceIdRef.current = undefined;
        }
      } catch (e) {
        bestVoiceIdRef.current = undefined;
      }
    })();
  }, [lang]);

  // Uyku Zamanlayıcısı (Sleep Timer) geri sayımı
  useEffect(() => {
    if (sleepTimerLeftSec <= 0) return;
    const id = setInterval(() => {
      setSleepTimerLeftSec((prev) => {
        if (prev <= 1) {
          try {
            ambiencePlayer.pause();
            bellPlayer.pause();
            radioPlayer.pause();
          } catch (e) {}
          setActiveAmbience('none');
          setIsPlayingRadio(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [sleepTimerLeftSec > 0]);

  useEffect(() => {
    stopAllBibleAudio();
    loadFullBibleChapter(activeCanonBook, safeChapterNum, lang);
  }, [lang, selectedBookId, safeChapterNum]);

  const loadFullBibleChapter = async (book: typeof FULL_BIBLE_CANON[0], chapterNum: number, currentLang: string) => {
    // İlerlemeyi otomatik kaydet (kaldığı yerden devam etmesi için)
    const label = `${book.names[currentLang] || book.names.en} ${chapterNum}`;
    const bm = { bookId: book.id, chapter: chapterNum, label };
    setSavedBookmark(bm);
    AsyncStorage.setItem('bible_resume_state', JSON.stringify(bm)).catch(() => {});

    const cacheKey = `${currentLang}__${book.id}__${chapterNum}`;
    if (bibleChapterCacheRef.current[cacheKey]) {
      setChapterVerses(bibleChapterCacheRef.current[cacheKey]);
      return;
    }

    setLoadingChapter(true);
    try {
      // 1. Önce yerel yerleşik bölüm varsa kontrol et
      const localMatch = legacyBibleBooks.find((lb) => lb.id === book.id);
      if (localMatch && localMatch.chapters[chapterNum - 1]) {
        const localVerses = localMatch.chapters[chapterNum - 1].verses;
        bibleChapterCacheRef.current[cacheKey] = localVerses;
        setChapterVerses(localVerses);
        setLoadingChapter(false);
        return;
      }

      // 2. GetBible Tam Kutsal Kitap API'si (12 Dilde 1..66 tüm kitap ve bölümler)
      if (book.bookNum <= 66) {
        const version = GETBIBLE_LANG_MAP[currentLang] || 'kjv';
        const url = `https://api.getbible.net/v2/${version}/${book.bookNum}/${chapterNum}.json`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.verses) && data.verses.length > 0) {
            const parsed = data.verses.map((v: any) => ({
              num: Number(v.verse),
              text: String(v.text || '').trim(),
            }));
            bibleChapterCacheRef.current[cacheKey] = parsed;
            setChapterVerses(parsed);
            setLoadingChapter(false);
            return;
          }
        }
      }

      // 3. Yedek Tam Metin API'si (bible-api.com - Deuterokanonik & İngilizce/Çoklu Çeviri)
      const fallbackUrl = `https://bible-api.com/${encodeURIComponent(book.apiSlug + ' ' + chapterNum)}`;
      const fbRes = await fetch(fallbackUrl);
      if (fbRes.ok) {
        const fbData = await fbRes.json();
        if (fbData && Array.isArray(fbData.verses) && fbData.verses.length > 0) {
          const parsedFb = fbData.verses.map((v: any) => ({
            num: Number(v.verse),
            text: String(v.text || '').trim(),
          }));
          bibleChapterCacheRef.current[cacheKey] = parsedFb;
          setChapterVerses(parsedFb);
          setLoadingChapter(false);
          return;
        }
      }

      // 4. Çevrimdışı durumda yerleşik metni göster
      const offlineFallback = legacyBibleBooks[0]?.chapters[0]?.verses || [];
      setChapterVerses(offlineFallback);
    } catch (e) {
      const offlineFallback = legacyBibleBooks[0]?.chapters[0]?.verses || [];
      setChapterVerses(offlineFallback);
    } finally {
      setLoadingChapter(false);
      if (pendingResumeScrollYRef.current != null && pendingResumeScrollYRef.current > 0) {
        const targetY = pendingResumeScrollYRef.current;
        pendingResumeScrollYRef.current = null;
        setTimeout(() => {
          bibleScrollRef.current?.scrollTo({ y: targetY, animated: true });
        }, 250);
      }
    }
  };

  const handleBibleScrollSave = (yOffset: number) => {
    const label = `${activeBookTitle} ${safeChapterNum}`;
    const bm = { bookId: activeCanonBook.id, chapter: safeChapterNum, label, scrollY: Math.round(yOffset) };
    setSavedBookmark(bm);
    AsyncStorage.setItem('bible_resume_state', JSON.stringify(bm)).catch(() => {});
  };

  // Ortam sesi bittiğinde otomatik başa sar (kesintisiz uzun dinleme)
  useEffect(() => {
    if (ambienceStatus?.didJustFinish && (activeAmbience === 'rain' || activeAmbience === 'organ')) {
      try {
        ambiencePlayer.seekTo(0);
        ambiencePlayer.play();
      } catch (e) {}
    }
  }, [ambienceStatus?.didJustFinish, activeAmbience]);

  // Kilise çanı seçiliyse aralıklı olarak kesintisiz çalmaya devam et
  useEffect(() => {
    if (bellStatus?.didJustFinish && activeAmbience === 'bell') {
      bellLoopTimerRef.current = setTimeout(() => {
        try {
          bellPlayer.seekTo(0);
          bellPlayer.play();
        } catch (e) {}
      }, 2200);
    }
    return () => {
      if (bellLoopTimerRef.current) {
        clearTimeout(bellLoopTimerRef.current);
        bellLoopTimerRef.current = null;
      }
    };
  }, [bellStatus?.didJustFinish, activeAmbience]);

  useEffect(() => {
    if (isPlayingBible && bibleAudioStatus?.playing) {
      if (bibleFallbackTimerRef.current) {
        clearTimeout(bibleFallbackTimerRef.current);
        bibleFallbackTimerRef.current = null;
      }
      setUsingTtsFallback(false);
    }
    if (bibleAudioStatus?.didJustFinish && !usingTtsFallback) {
      setIsPlayingBible(false);
    }
  }, [bibleAudioStatus?.playing, bibleAudioStatus?.didJustFinish, isPlayingBible]);

  const toggleAmbience = async (mode: 'rain' | 'organ' | 'bell') => {
    Haptics.selectionAsync();
    if (bellLoopTimerRef.current) {
      clearTimeout(bellLoopTimerRef.current);
      bellLoopTimerRef.current = null;
    }
    if (activeAmbience === mode) {
      try {
        ambiencePlayer.pause();
        bellPlayer.pause();
      } catch (e) {}
      setActiveAmbience('none');
      return;
    }

    if (isPlayingRadio) {
      radioPlayer.pause();
      setIsPlayingRadio(false);
    }

    setActiveAmbience(mode);
    try {
      ambiencePlayer.pause();
      bellPlayer.pause();
      if (mode === 'bell') {
        await bellPlayer.seekTo(0);
        bellPlayer.play();
      } else if (mode === 'rain') {
        ambiencePlayer.replace(effectiveAmbienceUrls.rain);
        ambiencePlayer.play();
      } else if (mode === 'organ') {
        ambiencePlayer.replace(effectiveAmbienceUrls.organ);
        ambiencePlayer.play();
      }
    } catch (e) {}
  };

  const schedulePrayerNotifications = async () => {
    try {
      const hasPerm = await ensureNotificationChannelAndPerms(false);
      await Notifications.cancelAllScheduledNotificationsAsync();
      if (!hasPerm || !notificationsEnabled || silentMode) return;

      const now = new Date();
      const list = effectivePrayerSchedules;

      // 1. Otomatik Mezhep Vakit Çanları + Vakte 15 Dakika Kala Hazırlık Bildirimi
      // Kullanıcı hiçbir saat kurmaz; çan ikonu açık olan her vakit test alarmıyla birebir aynı donanım AlarmClock (DATE + delivery:'alarmClock') ile otomatik kurulur!
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        for (let i = 0; i < list.length; i++) {
          if (activeBells[String(i)] === false) continue;
          const p = list[i];

          // A) Tam vakit saatinde otomatik çalan Kilise Çanı Alarmı
          const exactFireDate = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate() + dayOffset,
            Number(p.hour),
            Number(p.minute),
            0,
            0
          );
          if (exactFireDate.getTime() > now.getTime() + 3000) {
            await scheduleForcedAlarmAtDate(
              exactFireDate,
              `🔔 ${t.appTitle} — ${p.name}`,
              lang === 'tr'
                ? 'Dua ve ibadet vakti girdi. Rab dualarınızı kabul etsin.'
                : t.nextPrayer
            );
          }

          // B) Vakte 15 Dakika Kala Otomatik Hazırlık Bildirimi (İlk 4 gün)
          if (dayOffset < 4) {
            const preFireDate = new Date(exactFireDate.getTime() - 15 * 60 * 1000);
            if (preFireDate.getTime() > now.getTime() + 5000) {
              await scheduleForcedAlarmAtDate(
                preFireDate,
                lang === 'tr'
                  ? `⏳ Vakte 15 Dk Kaldı — ${p.name}`
                  : `⏳ 15 Min Until ${p.name}`,
                lang === 'tr'
                  ? 'Dua vaktine 15 dakika kaldı. Kalbinizi ibadete hazırlayın.'
                  : '15 minutes remaining until prayer time.'
              );
            }
          }
        }
      }

      // 2. Gün İçinde Otomatik Ayet, Dua & İbadet Bildirimleri (10:30, 14:00, 20:15 — Önümüzdeki 5 gün)
      const dailySpiritualReminders = [
        {
          hour: 10,
          minute: 30,
          title: lang === 'tr' ? `📖 Günün Ayeti — ${t.appTitle}` : `📖 Daily Verse — ${t.appTitle}`,
          body: dailyVerseText.slice(0, 120),
        },
        {
          hour: 14,
          minute: 0,
          title: lang === 'tr' ? `🕯️ Dua & Mum Yakma Zamanı` : `🕯️ Time for Prayer & Candle`,
          body: lang === 'tr'
            ? 'Gün ortasında Rabbe yönelin, bir mum yakın ve dua kardeşliğine katılın.'
            : `${t.candleTitle} • ${t.dailyVerse}`,
        },
        {
          hour: 20,
          minute: 15,
          title: lang === 'tr' ? `🌙 Günün 2. Ayeti & Akşam İbadeti` : `🌙 Evening Verse & Devotion`,
          body: secondDailyVerseText.slice(0, 120),
        },
      ];

      for (let dayOffset = 0; dayOffset < 5; dayOffset++) {
        for (const rem of dailySpiritualReminders) {
          const remDate = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate() + dayOffset,
            rem.hour,
            rem.minute,
            0,
            0
          );
          if (remDate.getTime() > now.getTime() + 5000) {
            await scheduleForcedAlarmAtDate(remDate, rem.title, rem.body);
          }
        }
      }
    } catch (e) {}
  };

  const speakVerseAtIndex = (idx: number) => {
    if (!isReadingLoopActiveRef.current) return;
    if (idx >= chapterVerses.length) {
      isReadingLoopActiveRef.current = false;
      lastSpokenVerseIdxRef.current = 0;
      setIsPlayingBible(false);
      setSpeakingVerseNum(null);
      return;
    }
    lastSpokenVerseIdxRef.current = idx;
    const verseObj = chapterVerses[idx];
    setSpeakingVerseNum(verseObj.num);
    const speechLang = SPEECH_LOCALES[lang] || 'en-US';
    const textToSpeak = idx === 0 ? `${activeBookTitle}, ${safeChapterNum}. ${verseObj.text}` : verseObj.text;

    Speech.speak(textToSpeak, {
      language: speechLang,
      voice: bestVoiceIdRef.current,
      rate: 0.86,
      pitch: 0.98,
      onDone: () => {
        if (!isReadingLoopActiveRef.current) return;
        setTimeout(() => speakVerseAtIndex(idx + 1), 350);
      },
      onStopped: () => {},
      onError: () => {
        isReadingLoopActiveRef.current = false;
        setIsPlayingBible(false);
      },
    });
  };

  const triggerNativeSpeechBible = (startIndex?: number) => {
    try {
      bibleAudioPlayer.pause();
    } catch (e) {}
    Speech.stop();
    if (chapterVerses.length === 0) {
      setIsPlayingBible(false);
      return;
    }
    const targetIdx =
      startIndex !== undefined
        ? Math.min(Math.max(startIndex, 0), chapterVerses.length - 1)
        : Math.min(Math.max(lastSpokenVerseIdxRef.current, 0), chapterVerses.length - 1);
    lastSpokenVerseIdxRef.current = targetIdx;
    isReadingLoopActiveRef.current = true;
    setUsingTtsFallback(true);
    setIsPlayingBible(true);
    speakVerseAtIndex(targetIdx);
  };

  // Durdurunca kaldığı ayet sırasını korur (baştan başlamaz)
  const pauseBibleAudio = () => {
    isReadingLoopActiveRef.current = false;
    if (bibleFallbackTimerRef.current) {
      clearTimeout(bibleFallbackTimerRef.current);
      bibleFallbackTimerRef.current = null;
    }
    try {
      bibleAudioPlayer.pause();
    } catch (e) {}
    Speech.stop();
    setIsPlayingBible(false);
    setUsingTtsFallback(false);
  };

  // Kitap / bölüm / dil değiştiğinde sesi tamamen sıfırlar
  const stopAllBibleAudio = () => {
    pauseBibleAudio();
    lastSpokenVerseIdxRef.current = 0;
    setSpeakingVerseNum(null);
  };

  const initApp = async () => {
    const savedDenom = await AsyncStorage.getItem('user_denomination');
    if (savedDenom) {
      setDenomination(savedDenom);
    } else {
      setShowOnboarding(true);
    }
    const savedLang = await AsyncStorage.getItem('user_language');
    if (savedLang && TRANSLATIONS[savedLang]) {
      setLang(savedLang);
    }
    const savedTheme = await AsyncStorage.getItem('user_app_theme');
    if (savedTheme && savedTheme in APP_THEMES) {
      setAppThemeKey(savedTheme as AppThemeKey);
    }
    const savedBells = await AsyncStorage.getItem('active_bells');
    if (savedBells) {
      try {
        const parsedBells = JSON.parse(savedBells);
        if (parsedBells && typeof parsedBells === 'object') {
          setActiveBells(parsedBells);
        }
      } catch (e) {}
    }
    const savedNotifPref = await AsyncStorage.getItem('user_notifications_enabled');
    if (savedNotifPref !== null) {
      setNotificationsEnabled(savedNotifPref !== 'false');
    }
    const savedSilentPref = await AsyncStorage.getItem('user_silent_mode');
    if (savedSilentPref !== null) {
      setSilentMode(savedSilentPref === 'true');
    }
    const savedTotal = await AsyncStorage.getItem('lifetime_prayer_count');
    if (savedTotal) setTotalLifetimeCount(parseInt(savedTotal, 10));

    const savedDisplayName = await AsyncStorage.getItem('user_display_name');
    if (savedDisplayName) setCandleAuthorName(savedDisplayName);

    const savedHl = await AsyncStorage.getItem('bible_highlights_v1');
    if (savedHl) {
      try { setVerseHighlights(JSON.parse(savedHl)); } catch (e) {}
    }
    const savedNotes = await AsyncStorage.getItem('bible_notes_v1');
    if (savedNotes) {
      try { setVerseNotes(JSON.parse(savedNotes)); } catch (e) {}
    }

    // Uzaktan Yönetim Ayarları (Admin Panel `app_settings` tablosu)
    try {
      const cachedCfg = await AsyncStorage.getItem('remote_app_config_v1');
      if (cachedCfg) {
        try { setRemoteConfig(JSON.parse(cachedCfg)); } catch (e) {}
      }
      const { data: cfgRows } = await supabase.from('app_settings').select('key,value');
      if (cfgRows && cfgRows.length > 0) {
        const nextCfg: any = {};
        for (const row of cfgRows) {
          nextCfg[row.key] = row.value;
        }
        setRemoteConfig(nextCfg);
        AsyncStorage.setItem('remote_app_config_v1', JSON.stringify(nextCfg)).catch(() => {});
      }
    } catch (e) {}

    // Gerçek Zamanlı Dua Duvarı (Supabase `prayer_candles` tablosu varsa yükle)
    try {
      const { data: wallData } = await supabase
        .from('prayer_candles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(40);
      if (wallData && wallData.length > 0) {
        const mapped: CandleItem[] = wallData.map((row: any) => ({
          id: String(row.id),
          author: row.author || t.meLabel,
          text: row.message || '',
          count: Number(row.pray_count) || 1,
        }));
        setUserCandles(mapped);
      }
    } catch (e) {}

    const resumeRaw = await AsyncStorage.getItem('bible_resume_state');
    if (resumeRaw) {
      try {
        const parsed = JSON.parse(resumeRaw);
        if (parsed && parsed.bookId && parsed.chapter) {
          setSavedBookmark(parsed);
          setSelectedBookId(parsed.bookId);
          setSelectedChapterNum(Number(parsed.chapter) || 1);
          const resumedBook = FULL_BIBLE_CANON.find((bk) => bk.id === parsed.bookId);
          if (resumedBook) {
            const isNT = resumedBook.bookNum >= 40 && resumedBook.bookNum <= 66;
            setBibleTestamentFilter(isNT ? 'nt' : 'ot');
          }
          if (parsed.scrollY && Number(parsed.scrollY) > 0) {
            pendingResumeScrollYRef.current = Number(parsed.scrollY);
          }
        }
      } catch (e) {}
    }

    await ensureNotificationChannelAndPerms(true);
    await requestAndFetchLocation(true);
    setAppInitDone(true);
  };

  const handleToggleNotificationsPref = async (val: boolean) => {
    Haptics.selectionAsync();
    if (val) {
      const granted = await ensureNotificationChannelAndPerms(true);
      if (!granted) {
        Alert.alert(
          lang === 'tr' ? '🔔 Bildirimlere İzin Ver' : '🔔 Allow Notifications',
          lang === 'tr'
            ? 'Vakit çanlarını ve hatırlatıcıları alabilmek için telefon ayarlarından bildirim iznini açmalısınız.'
            : 'Please allow notifications in device settings to receive prayer bell reminders.',
          [
            { text: t.cancel, style: 'cancel' },
            {
              text: lang === 'tr' ? 'Bildirimlere İzin Ver' : 'Allow Notifications',
              onPress: () => Linking.openSettings(),
            },
          ]
        );
        return;
      }
    }
    setNotificationsEnabled(val);
    await AsyncStorage.setItem('user_notifications_enabled', String(val));
  };

  const handleToggleSilentMode = async (val: boolean) => {
    Haptics.selectionAsync();
    setSilentMode(val);
    await AsyncStorage.setItem('user_silent_mode', String(val));
  };

  const toggleBellForSlot = async (idx: number) => {
    Haptics.selectionAsync();
    const permObj = await Notifications.getPermissionsAsync().catch(() => ({ status: 'undetermined' as any }));
    const osGranted = permObj.status === 'granted';
    setNotifPermissionGranted(osGranted);

    if (!osGranted) {
      Alert.alert(
        lang === 'tr' ? '🔔 Bildirimlere İzin Ver' : '🔔 Allow Notifications',
        lang === 'tr'
          ? 'Bu vakit hatırlatıcısını açabilmek için bildirimlere izin vermeniz gerekiyor.'
          : 'Please allow notifications to enable this prayer reminder.',
        [
          { text: t.cancel, style: 'cancel' },
          {
            text: lang === 'tr' ? 'Bildirimlere İzin Ver' : 'Allow Notifications',
            onPress: async () => {
              const req = await Notifications.requestPermissionsAsync().catch(() => ({ status: 'denied' as any }));
              if (req.status === 'granted') {
                setNotifPermissionGranted(true);
                setNotificationsEnabled(true);
                setSilentMode(false);
                await AsyncStorage.setItem('user_notifications_enabled', 'true');
                await AsyncStorage.setItem('user_silent_mode', 'false');
                setActiveBells((prev) => {
                  const updated = { ...prev, [String(idx)]: true };
                  AsyncStorage.setItem('active_bells', JSON.stringify(updated)).catch(() => {});
                  return updated;
                });
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
      return;
    }

    if (!notificationsEnabled || silentMode) {
      Alert.alert(
        lang === 'tr' ? '🔔 Bildirimler Kapalı' : '🔔 Notifications Off',
        lang === 'tr'
          ? 'Hatırlatıcıların çalması için bildirimleri aktif edip sessiz modu kapatalım mı?'
          : 'Enable notifications and turn off silent mode for prayer reminders?',
        [
          { text: t.cancel, style: 'cancel' },
          {
            text: lang === 'tr' ? 'Bildirimleri Aç' : 'Enable',
            onPress: async () => {
              setNotificationsEnabled(true);
              setSilentMode(false);
              await AsyncStorage.setItem('user_notifications_enabled', 'true');
              await AsyncStorage.setItem('user_silent_mode', 'false');
              setActiveBells((prev) => {
                const updated = { ...prev, [String(idx)]: true };
                AsyncStorage.setItem('active_bells', JSON.stringify(updated)).catch(() => {});
                return updated;
              });
            },
          },
        ]
      );
      return;
    }

    setActiveBells((prev) => {
      const currentVal = prev[String(idx)] !== false;
      const nextState = { ...prev, [String(idx)]: !currentVal };
      AsyncStorage.setItem('active_bells', JSON.stringify(nextState)).catch(() => {});
      return nextState;
    });
  };

  const changeLanguage = async (code: string) => {
    stopAllBibleAudio();
    setStationIdx(0);
    setLang(code);
    await AsyncStorage.setItem('user_language', code);
  };

  const chooseDenomination = async (denom: string) => {
    setDenomination(denom);
    setSelectedPrayerIdx(0);
    setBeadCount(0);
    await AsyncStorage.setItem('user_denomination', denom);
    setShowOnboarding(false);
  };

  const getDenominationLabel = (denom: string) => {
    const map: Record<string, string> = {
      Catholic: t.catholic,
      Orthodox: t.orthodox,
      Armenian: t.armenian,
      Syriac: t.syriac,
      Protestant: t.protestant,
    };
    return map[denom] || denom;
  };

  const [totalDbCount, setTotalDbCount] = useState<number>(0);

  const normalizeChurchRow = (r: any) => {
    let latNum = Number(r.latitude);
    let lonNum = Number(r.longitude);
    if ((r.city || '').toLowerCase().includes('istanbul') && latNum < 32 && lonNum > 38) {
      const tmp = latNum;
      latNum = lonNum;
      lonNum = tmp;
    }
    return { ...r, latitude: latNum, longitude: lonNum };
  };

  const fetchChurches = async () => {
    setDbFetchError('');
    try {
      // 1. Veritabanındaki toplam kilise sayısını hafif başlık (head) sorgusuyla al
      const countPromise = supabase
        .from('churches')
        .select('id', { count: 'exact', head: true });

      // 2. Sadece kullanıcının seçtiği yarıçap içindeki kiliseleri çek (Sunucu & RAM optimizasyonu — 25.000 satır indirilmez!)
      const degDelta = Math.min(Math.max(radiusKm / 85, 0.35), 10.0);
      const nearbyPromise = supabase
        .from('churches')
        .select('id,name,city,address,denomination,latitude,longitude')
        .gte('latitude', mapCenter.latitude - degDelta)
        .lte('latitude', mapCenter.latitude + degDelta)
        .gte('longitude', mapCenter.longitude - degDelta)
        .lte('longitude', mapCenter.longitude + degDelta)
        .limit(350);

      const [countRes, nearbyRes] = await Promise.all([countPromise, nearbyPromise]);

      if (nearbyRes.error) {
        setDbFetchError(nearbyRes.error.message);
      }
      const exactTotal = countRes.count || 0;
      if (exactTotal > 0) {
        setTotalDbCount(exactTotal);
      }

      const seenKeys = new Set<string>();
      const merged: any[] = [];
      for (const raw of nearbyRes.data || []) {
        const r = normalizeChurchRow(raw);
        const uniqueKey = r.id != null ? String(r.id) : `${r.name}__${r.latitude}__${r.longitude}`;
        if (!seenKeys.has(uniqueKey) && !isNaN(r.latitude) && !isNaN(r.longitude)) {
          seenKeys.add(uniqueKey);
          merged.push(r);
        }
      }
      setAllChurches(merged);
    } catch (e: any) {
      setDbFetchError(e?.message || 'Fetch error');
    }
  };

  // Arama kutusuna yazınca enjeksiyon korumalı canlı sunucu araması yap
  useEffect(() => {
    const q = sanitizeSearchQuery(churchSearch);
    if (q.length < 2) return;
    const timer = setTimeout(async () => {
      const { data } = await supabase
        .from('churches')
        .select('id,name,city,address,denomination,latitude,longitude')
        .or(`name.ilike.%${q}%,city.ilike.%${q}%,address.ilike.%${q}%`)
        .limit(120);
      if (data && data.length > 0) {
        setAllChurches((prev) => {
          const seen = new Set(prev.map((x) => String(x.id)));
          const next = [...prev];
          for (const raw of data) {
            const r = normalizeChurchRow(raw);
            if (!seen.has(String(r.id)) && !isNaN(r.latitude) && !isNaN(r.longitude)) {
              seen.add(String(r.id));
              next.push(r);
            }
          }
          return next.slice(0, 500);
        });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [churchSearch]);

  const trimmedChurchSearch = churchSearch.trim().toLowerCase();

  const filteredChurches = useMemo(() => {
    return allChurches
      .map((c) => ({
        ...c,
        distance: getDistanceKm(mapCenter.latitude, mapCenter.longitude, Number(c.latitude), Number(c.longitude)),
      }))
      .filter((c) => {
        if (mapDenomFilter !== 'all' && (c.denomination || '').toLowerCase() !== mapDenomFilter.toLowerCase()) {
          return false;
        }
        if (trimmedChurchSearch.length > 0) {
          return (
            (c.name || '').toLowerCase().includes(trimmedChurchSearch) ||
            (c.city || '').toLowerCase().includes(trimmedChurchSearch) ||
            (c.address || '').toLowerCase().includes(trimmedChurchSearch) ||
            (c.denomination || '').toLowerCase().includes(trimmedChurchSearch)
          );
        }
        return c.distance <= radiusKm;
      })
      .sort((a, b) => a.distance - b.distance);
  }, [allChurches, mapCenter.latitude, mapCenter.longitude, mapDenomFilter, trimmedChurchSearch, radiusKm]);

  const getMapTargetZoom = (rKm: number, hasSearch: boolean, hasLoc: boolean) => {
    if (hasSearch) return 14;
    if (rKm <= 5) return 14;
    if (rKm <= 10) return 13;
    if (rKm <= 25) return hasLoc ? 13 : 12;
    if (rKm <= 50) return 11;
    if (rKm <= 100) return 9;
    if (rKm <= 500) return 7;
    return 6;
  };

  const mapMarkersPayload = useMemo(() => {
    return filteredChurches.slice(0, 80).map((c) => ({
      id: String(c.id),
      lat: Number(c.latitude),
      lon: Number(c.longitude),
      name: String(c.name || '').replace(/[<>"'&]/g, ''),
      sub: hasLocationPermission
        ? `${c.distance.toFixed(1)} ${t.away}`
        : String(c.city || c.denomination || '').replace(/[<>"'&]/g, ''),
    }));
  }, [filteredChurches, hasLocationPermission, t.away]);

  // %100 API Anahtarsız, 60 FPS Akıcı GPU Hızlandırmalı Harita (Sadece 1 kez yüklenir, sürüklerken asla kasmaz!)
  const osmMapHtml = useMemo(() => {
    const pinColor = (APP_THEMES[appThemeKey] || APP_THEMES.midnight).accent;
    const svgPin = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11.5" fill="${pinColor}" stroke="#FFFFFF" stroke-width="2"/><path d="M13 6.5v13M8.5 11h9" stroke="#0F172A" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    const svgPinUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgPin)}`;
    const userSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="rgba(37,99,235,0.25)"/><circle cx="11" cy="11" r="6.5" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.2"/></svg>`;
    const userSvgUri = `data:image/svg+xml;utf8,${encodeURIComponent(userSvg)}`;
    const tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';

    return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { -webkit-tap-highlight-color: transparent; }
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #E5E3DF; touch-action: none; }
    .locate-btn {
      position: fixed; top: 10px; right: 10px; z-index: 999;
      width: 38px; height: 38px; border-radius: 11px;
      background: #ffffff; border: 1px solid rgba(0,0,0,0.18);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 18px; color: #1E293B; font-weight: bold;
    }
    .popup-btn {
      margin-top: 6px; padding: 6px 10px; border: none; border-radius: 8px;
      background: ${pinColor}; color: #0F172A; font-weight: 700; font-size: 12px; cursor: pointer; width: 100%;
    }
  </style>
</head>
<body>
  <button class="locate-btn" onclick="recenterUser()" title="Konumum">◎</button>
  <div id="map"></div>
  <script>
    var hasLoc = false;
    var userLat = 41.0082;
    var userLon = 28.9784;
    var map = L.map('map', {
      zoomControl: false,
      attributionControl: false,
      preferCanvas: true,
      fadeAnimation: false,
      markerZoomAnimation: true,
      inertia: true,
      inertiaDeceleration: 2800
    }).setView([userLat, userLon], 13);

    L.tileLayer('${tileUrl}', {
      maxZoom: 19,
      updateWhenIdle: false,
      updateWhenZooming: false,
      keepBuffer: 4
    }).addTo(map);

    var churchIcon = L.icon({ iconUrl: '${svgPinUri}', iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12] });
    var userIcon = L.icon({ iconUrl: '${userSvgUri}', iconSize: [22, 22], iconAnchor: [11, 11] });
    var markersLayer = L.layerGroup().addTo(map);
    var userMarker = null;

    function openDetail(id) {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'selectChurch', id: id }));
      }
    }

    function recenterUser() {
      if (hasLoc) {
        map.flyTo([userLat, userLon], 15, { duration: 0.45 });
      } else if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'requestLocation' }));
      }
    }

    window.syncMapState = function(payload, shouldFly) {
      hasLoc = !!payload.hasLoc;
      userLat = payload.userLat;
      userLon = payload.userLon;

      if (hasLoc) {
        if (!userMarker) {
          userMarker = L.marker([userLat, userLon], { icon: userIcon, interactive: false }).addTo(map);
        } else {
          userMarker.setLatLng([userLat, userLon]);
        }
      } else if (userMarker) {
        map.removeLayer(userMarker);
        userMarker = null;
      }

      markersLayer.clearLayers();
      var list = payload.markers || [];
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        var m = L.marker([c.lat, c.lon], { icon: churchIcon });
        m.bindPopup(
          '<div style="font-family:sans-serif;min-width:140px;text-align:center;">' +
          '<div style="font-weight:700;font-size:13px;color:#0F172A;">' + c.name + '</div>' +
          (c.sub ? '<div style="font-size:11px;color:#475569;margin-top:2px;">' + c.sub + '</div>' : '') +
          '<button class="popup-btn" data-id="' + c.id + '" onclick="openDetail(this.dataset.id)">${String(t.getDirections || 'Directions').replace(/[<>"'&]/g, '')} ›</button>' +
          '</div>'
        );
        markersLayer.addLayer(m);
      }

      if (shouldFly && payload.centerLat && payload.centerLon) {
        map.setView([payload.centerLat, payload.centerLon], payload.zoom || 14, { animate: true });
      }
    };

    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'mapLoaded' }));
    }
  </script>
</body>
</html>`;
  }, [appThemeKey, lang]);

  const pushMapSync = (shouldRecenter: boolean) => {
    if (!mapWebViewRef.current) return;
    const centerLat = filteredChurches[0] && trimmedChurchSearch ? filteredChurches[0].latitude : mapCenter.latitude;
    const centerLon = filteredChurches[0] && trimmedChurchSearch ? filteredChurches[0].longitude : mapCenter.longitude;
    const zoom = getMapTargetZoom(radiusKm, trimmedChurchSearch.length > 0, hasLocationPermission);
    const payload = {
      hasLoc: hasLocationPermission,
      userLat: userCoords.latitude,
      userLon: userCoords.longitude,
      centerLat,
      centerLon,
      zoom,
      markers: mapMarkersPayload,
    };
    mapWebViewRef.current.injectJavaScript(
      `if(window.syncMapState){window.syncMapState(${JSON.stringify(payload)}, ${shouldRecenter ? 'true' : 'false'});} true;`
    );
  };

  useEffect(() => {
    if (activeTab === 'map' && mapReady) {
      pushMapSync(true);
    }
  }, [activeTab, mapReady, radiusKm, trimmedChurchSearch, hasLocationPermission, mapCenter.latitude, mapCenter.longitude]);

  useEffect(() => {
    if (activeTab === 'map' && mapReady) {
      pushMapSync(false);
    }
  }, [mapMarkersPayload]);

  const openChurchDetails = async (church: any) => {
    setSelectedChurch(church);
    setShowAddScheduleForm(false);
    const { data } = await supabase.from('mass_schedules').select('*').eq('church_id', church.id).order('day_of_week');
    setSchedules(data || []);
  };

  // Kullanıcı Katkısı: Yeni Ayin Saati Ekleme (Anti-Spam & Doğrulamalı)
  const handleAddChurchSchedule = async () => {
    const cleanTime = sanitizeUserText(newSchedTime, 12);
    if (!selectedChurch || !cleanTime) return;
    const nowMs = Date.now();
    if (nowMs - lastSchedulePostAtRef.current < 15000) return;
    lastSchedulePostAtRef.current = nowMs;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const dayNum = parseInt(newSchedDay, 10);
    const validDay = isNaN(dayNum) || dayNum < 0 || dayNum > 6 ? 0 : dayNum;
    const langVal = sanitizeUserText(newSchedLang, 24) || LANGUAGES.find((l) => l.code === lang)?.name || 'English';

    const payload = {
      church_id: selectedChurch.id,
      day_of_week: validDay,
      time_str: cleanTime,
      language: langVal,
      service_type: t.sundayService,
    };

    const { data, error } = await supabase.from('mass_schedules').insert([payload]).select();
    if (!error && data) {
      setSchedules((prev) => [...prev, ...data]);
    } else {
      setSchedules((prev) => [...prev, { id: String(Date.now()), ...payload }]);
    }
    setShowAddScheduleForm(false);
    Alert.alert(t.success, t.addedMsg);
  };

  const handleVerifySchedule = (id: string) => {
    Haptics.selectionAsync();
    setVerifiedScheduleIds((prev) => ({ ...prev, [id]: true }));
  };

  const toggleBibleAudio = async () => {
    if (isPlayingBible) {
      pauseBibleAudio();
      return;
    }

    if (isPlayingRadio) {
      radioPlayer.pause();
      setIsPlayingRadio(false);
    }

    triggerNativeSpeechBible(lastSpokenVerseIdxRef.current);
  };

  // Tasarımlı Ayet Kartını Ekran/Hikaye Çözünürlüğünde Gerçek Görsel (PNG) Olarak Paylaş
  const handleShareVerseCard = async () => {
    try {
      if (verseCardShotRef.current) {
        const imageUri = await captureRef(verseCardShotRef, {
          format: 'png',
          quality: 1.0,
          result: 'tmpfile',
          width: 1080,
          height: 1920,
        });
        const canShareFile = await Sharing.isAvailableAsync();
        if (canShareFile) {
          await Sharing.shareAsync(imageUri, {
            mimeType: 'image/png',
            dialogTitle: `${t.appTitle} — ${t.dailyVerse}`,
          });
          return;
        }
      }
    } catch (e) {}
    try {
      await Share.share({ message: `${customCardVerse || dailyVerseText} — ${t.appTitle}` });
    } catch (e) {}
  };

  const toggleRadio = () => {
    Haptics.selectionAsync();
    if (isPlayingRadio) {
      radioPlayer.pause();
      setIsPlayingRadio(false);
    } else {
      if (isPlayingBible) {
        stopAllBibleAudio();
      }
      if (activeAmbience !== 'none') {
        ambiencePlayer.pause();
        bellPlayer.pause();
        setActiveAmbience('none');
      }
      radioPlayer.replace(currentStation.url);
      radioPlayer.play();
      setIsPlayingRadio(true);
    }
  };

  const prevStation = () => {
    Haptics.selectionAsync();
    setStationIdx((prev) => (prev - 1 + radioStations.length) % radioStations.length);
  };

  const nextStation = () => {
    Haptics.selectionAsync();
    setStationIdx((prev) => (prev + 1) % radioStations.length);
  };

  const handleBeadPress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Animated.sequence([
      Animated.timing(beadScaleAnim, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.spring(beadScaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();

    if (milestoneBanner) {
      setMilestoneBanner(null);
    }

    const prayers = prayersByDenom[denomination] || prayersByDenom.Catholic;
    const currentPrayer = prayers[selectedPrayerIdx] || prayers[0];

    const nextBead = beadCount + 1 > currentPrayer.target ? 1 : beadCount + 1;
    setBeadCount(nextBead);

    if (nextBead === currentPrayer.target) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    const newTotal = totalLifetimeCount + 1;
    setTotalLifetimeCount(newTotal);
    await AsyncStorage.setItem('lifetime_prayer_count', String(newTotal));



    if (MILESTONES.includes(newTotal)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setMilestoneBanner(`✨ ${newTotal.toLocaleString()}! ${t.success}`);
    }
  };

  const resetTotalCounter = () => {
    Alert.alert(t.resetAll, t.rosarySub, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.reset,
        style: 'destructive',
        onPress: async () => {
          setBeadCount(0);
          setTotalLifetimeCount(0);
          setMilestoneBanner(null);
          await AsyncStorage.setItem('lifetime_prayer_count', '0');
        },
      },
    ]);
  };

  const igniteInteractiveCandle = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsMainCandleLit(true);
    const msg = sanitizeUserText(newCandleText, 240);
    const cleanAuthor = sanitizeUserText(candleAuthorName, 32);
    const authorDisplay = cleanAuthor || t.meLabel;
    if (cleanAuthor) {
      AsyncStorage.setItem('user_display_name', cleanAuthor).catch(() => {});
    }
    if (msg) {
      const nowMs = Date.now();
      if (nowMs - lastCandlePostAtRef.current < 10000) return;
      lastCandlePostAtRef.current = nowMs;

      const localId = String(nowMs);
      const item: CandleItem = { id: localId, author: authorDisplay, text: msg, count: 1 };
      setUserCandles((prev) => [item, ...prev]);
      setLikedIds((prev) => ({ ...prev, [localId]: true }));
      setNewCandleText('');
      try {
        await supabase.from('prayer_candles').insert([{ author: authorDisplay, message: msg, pray_count: 1 }]);
      } catch (e) {}
    }
  };

  const toggleCandleLike = async (id: string) => {
    Haptics.selectionAsync();
    const alreadyLiked = !!likedIds[id];
    const delta = alreadyLiked ? -1 : 1;
    setLikedIds((prev) => ({ ...prev, [id]: !alreadyLiked }));
    setLikeBonus((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + delta,
    }));
    try {
      const target = candles.find((c) => c.id === id);
      if (target) {
        await supabase.from('prayer_candles').update({ pray_count: Math.max(1, target.count + delta) }).eq('id', id);
      }
    } catch (e) {}
  };

  const toggleVerseHighlight = async (verseKey: string, colorHex: string) => {
    Haptics.selectionAsync();
    const next = { ...verseHighlights };
    if (next[verseKey] === colorHex) {
      delete next[verseKey];
    } else {
      next[verseKey] = colorHex;
    }
    setVerseHighlights(next);
    await AsyncStorage.setItem('bible_highlights_v1', JSON.stringify(next));
  };

  const saveVerseNote = async (verseKey: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const next = { ...verseNotes };
    if (noteDraftText.trim()) {
      next[verseKey] = noteDraftText.trim();
    } else {
      delete next[verseKey];
    }
    setVerseNotes(next);
    setEditingNoteKey(null);
    setNoteDraftText('');
    await AsyncStorage.setItem('bible_notes_v1', JSON.stringify(next));
  };

  const activeTheme = APP_THEMES[appThemeKey] || APP_THEMES.midnight;
  const bgColors = isDark ? activeTheme.darkBg : activeTheme.lightBg;
  const cardBg = isDark ? activeTheme.cardDark : activeTheme.cardLight;
  const textPrimary = isDark ? '#F8FAFC' : '#1E293B';
  const textSecondary = isDark ? '#94A3B8' : '#64748B';
  const gold = activeTheme.accent;

  const visibleVerses = useMemo(() => {
    const q = bibleSearch.trim().toLowerCase();
    if (!q) return chapterVerses;
    return chapterVerses.filter((v) => v.text.toLowerCase().includes(q));
  }, [chapterVerses, bibleSearch]);

  const currentPrayers = prayersByDenom[denomination] || prayersByDenom.Catholic;
  const activePrayer = currentPrayers[selectedPrayerIdx] || currentPrayers[0];

  const ringRadius = 92;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = Math.min(beadCount / Math.max(activePrayer.target, 1), 1);
  const ringStrokeDashoffset = ringCircumference * (1 - ringProgress);

  const auraScale = cathedralPulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.985, 1.015] });
  const smokeTranslateY = smokeRiseAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -26] });
  const smokeOpacity = smokeRiseAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.45, 0] });

  const activeCardTheme = VERSE_CARD_THEMES[verseCardThemeIdx];

  return (
    <LinearGradient colors={bgColors} style={{ flex: 1 }}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />



      <SafeAreaView style={{ flex: 1 }}>
        <View style={[{ flex: 1, display: showSettingsModal ? 'none' : 'flex' }, responsiveContainerStyle]}>
        {/* ÜST BAŞLIK (12 DİLDE SABİT İKONLAR) */}
        <View style={[styles.header, { borderBottomColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
          <View style={styles.headerLeft}>
            <Text style={[styles.headerTitle, { color: gold }]} numberOfLines={1} ellipsizeMode="tail">
              {t.appTitle}
            </Text>
            <View style={[styles.badge, { borderColor: gold }]}>
              <Text style={[styles.badgeText, { color: gold }]} numberOfLines={1}>
                {getDenominationLabel(denomination)}
              </Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => setShowCompassModal(true)} hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
              <Compass color={gold} size={21} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsDark(!isDark)} hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
              {isDark ? <Sun color={gold} size={21} /> : <Moon color="#0F172A" size={21} />}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowSettingsModal(true)} hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
              <Settings color={isDark ? '#E2E8F0' : '#0F172A'} size={21} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 1. SEKME: VAKİTLER (TEMİZ GERİ SAYIM KARTI + KATEDRAL ORTAM SESLERİ) */}
        {activeTab === 'home' && (
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {((lang === 'tr' ? remoteConfig.announcement_tr : (remoteConfig.announcement_en || remoteConfig.announcement_tr)) || '').trim().length > 0 && (
              <View style={[styles.card, { backgroundColor: cardBg, borderLeftWidth: 3, borderLeftColor: gold, paddingVertical: 12, marginBottom: 12 }]}>
                <Text style={{ color: textPrimary, fontSize: 13, fontWeight: '600', lineHeight: 19 }}>
                  📢 {lang === 'tr' ? remoteConfig.announcement_tr : (remoteConfig.announcement_en || remoteConfig.announcement_tr)}
                </Text>
              </View>
            )}
            <PrayerCountdownBox
              scheduleList={effectivePrayerSchedules}
              activeBells={activeBells}
              notificationsEnabled={notificationsEnabled}
              silentMode={silentMode}
              bellPlayer={bellPlayer}
              isDark={isDark}
              activeTheme={activeTheme}
              gold={gold}
              textPrimary={textPrimary}
              textSecondary={textSecondary}
              nextPrayerLabel={t.nextPrayer}
              seasonLabel={seasonLabelMap[liturgical.key]}
              stainedGlass={liturgical.stainedGlass}
              auraScale={auraScale}
            />

            {/* Tam Zamanlı Alarm İzni (Android 14+) Kapalıysa Uyarı Bandı */}
            {Platform.OS === 'android' && notifPermissionGranted && notificationsEnabled && !silentMode && !exactAlarmGranted && (
              <TouchableOpacity
                style={[styles.card, { backgroundColor: 'rgba(239,68,68,0.14)', borderColor: '#EF4444', borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, marginBottom: 12 }]}
                onPress={async () => {
                  const reqExactFn = (Notifications as any).requestExactAlarmPermissionsAsync;
                  if (typeof reqExactFn === 'function') {
                    await reqExactFn().catch(() => Linking.openSettings());
                  } else {
                    Linking.openSettings();
                  }
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: 8 }}>
                  <Bell color="#F87171" size={18} />
                  <Text style={{ color: textPrimary, fontSize: 12, fontWeight: '600', marginLeft: 8, flex: 1 }}>
                    {lang === 'tr'
                      ? 'Uygulama kapalıyken tam saatinde alarm çalması için "Alarmlar ve Hatırlatıcılar" iznini açın'
                      : 'Allow "Alarms & Reminders" so bells ring when the app is closed'}
                  </Text>
                </View>
                <View style={{ backgroundColor: '#EF4444', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>
                    {lang === 'tr' ? 'Aç' : 'Allow'}
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            {/* Bildirim İzni Kapalıysa Tek Dokunuşla Açma Bandı */}
            {(!notifPermissionGranted || !notificationsEnabled || silentMode) && (
              <TouchableOpacity
                style={[styles.card, { backgroundColor: 'rgba(229,184,75,0.14)', borderColor: gold, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, marginBottom: 12 }]}
                onPress={() => toggleBellForSlot(0)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: 8 }}>
                  <BellOff color={gold} size={18} />
                  <Text style={{ color: textPrimary, fontSize: 12, fontWeight: '600', marginLeft: 8, flex: 1 }}>
                    {lang === 'tr'
                      ? 'Vakit hatırlatıcıları kapalı — Bildirimlere izin vermek için dokunun'
                      : 'Prayer reminders are off — Tap to allow notifications'}
                  </Text>
                </View>
                <View style={{ backgroundColor: gold, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 }}>
                  <Text style={{ color: '#0F172A', fontSize: 11, fontWeight: '800' }}>
                    {lang === 'tr' ? 'İzin Ver' : 'Allow'}
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            {/* Vakit Çizelgesi */}
            <View style={[styles.card, { backgroundColor: cardBg }]}>
              {effectivePrayerSchedules.map((p, idx) => {
                const isBellActive = activeBells[String(idx)] !== false && notifPermissionGranted && notificationsEnabled && !silentMode;
                return (
                  <View key={idx} style={[styles.prayerRow, { borderBottomColor: isDark ? '#334155' : '#E2E8F0' }]}>
                    <Text style={{ color: textPrimary, fontSize: 14, fontWeight: '500' }}>{p.name}</Text>
                    <TouchableOpacity onPress={() => toggleBellForSlot(idx)} style={{ padding: 6 }} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      {isBellActive ? <Bell color={gold} size={20} /> : <BellOff color="#64748B" size={20} />}
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>

            {/* Katedral Ortam Sesleri Mikseri (Telifsiz Gerçek Çan, Yağmur ve Katedral Orgu) */}
            <View style={[styles.card, { backgroundColor: cardBg }]}>
              <Text style={{ color: gold, fontWeight: 'bold', fontSize: 13, marginBottom: 10 }}>🎧 {t.ambienceTitle}</Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <TouchableOpacity
                  style={[styles.ambienceChip, activeAmbience === 'bell' && { backgroundColor: gold, borderColor: gold }]}
                  onPress={() => toggleAmbience('bell')}
                >
                  <Bell color={activeAmbience === 'bell' ? '#0F172A' : textPrimary} size={14} style={{ flexShrink: 0 }} />
                  <Text style={{ color: activeAmbience === 'bell' ? '#0F172A' : textPrimary, fontSize: 11, fontWeight: '600', marginLeft: 4, flexShrink: 1 }} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                    {t.ambBell}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.ambienceChip, activeAmbience === 'rain' && { backgroundColor: gold, borderColor: gold }]}
                  onPress={() => toggleAmbience('rain')}
                >
                  <CloudRain color={activeAmbience === 'rain' ? '#0F172A' : textPrimary} size={14} style={{ flexShrink: 0 }} />
                  <Text style={{ color: activeAmbience === 'rain' ? '#0F172A' : textPrimary, fontSize: 11, fontWeight: '600', marginLeft: 4, flexShrink: 1 }} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                    {t.ambRain}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.ambienceChip, activeAmbience === 'organ' && { backgroundColor: gold, borderColor: gold }]}
                  onPress={() => toggleAmbience('organ')}
                >
                  <Music color={activeAmbience === 'organ' ? '#0F172A' : textPrimary} size={14} style={{ flexShrink: 0 }} />
                  <Text style={{ color: activeAmbience === 'organ' ? '#0F172A' : textPrimary, fontSize: 11, fontWeight: '600', marginLeft: 4, flexShrink: 1 }} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                    {t.ambOrgan}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Sesli Uyku Zamanlayıcısı (Sleep Timer) */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <Text style={{ color: textSecondary, fontSize: 11 }}>⏱️</Text>
                {[15, 30, 60].map((mins) => {
                  const isSelected = sleepTimerLeftSec > 0 && Math.ceil(sleepTimerLeftSec / 60) <= mins && Math.ceil(sleepTimerLeftSec / 60) > mins - 15;
                  return (
                    <TouchableOpacity
                      key={mins}
                      style={[styles.radiusChip, { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: isSelected ? gold : 'rgba(148,163,184,0.16)' }]}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSleepTimerLeftSec(mins * 60);
                      }}
                    >
                      <Text style={{ color: isSelected ? '#0F172A' : textPrimary, fontSize: 11, fontWeight: '600' }}>{mins} dk</Text>
                    </TouchableOpacity>
                  );
                })}
                {sleepTimerLeftSec > 0 && (
                  <TouchableOpacity
                    style={[styles.radiusChip, { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: 'rgba(239,68,68,0.2)' }]}
                    onPress={() => setSleepTimerLeftSec(0)}
                  >
                    <Text style={{ color: '#EF4444', fontSize: 11, fontWeight: '700' }}>
                      {Math.floor(sleepTimerLeftSec / 60)}:{String(sleepTimerLeftSec % 60).padStart(2, '0')} ✕
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Kudüs Pusulası & Ülke/Dile Göre İlahi Radyosu */}
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
              <TouchableOpacity style={[styles.quickCard, { backgroundColor: cardBg }]} onPress={() => setShowCompassModal(true)}>
                <Compass color={gold} size={24} />
                <Text style={[styles.quickTitle, { color: textPrimary }]} numberOfLines={1}>{t.jerusalem}</Text>
                <Text style={{ color: textSecondary, fontSize: 12 }}>{Math.round(jerusalemAngle)}°</Text>
              </TouchableOpacity>

              <View style={[styles.quickCard, { backgroundColor: cardBg }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingHorizontal: 4 }}>
                  <TouchableOpacity onPress={prevStation} style={styles.radioNavBtn}>
                    <ChevronLeft color={gold} size={20} />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={toggleRadio} style={{ alignItems: 'center' }}>
                    <Radio color={isPlayingRadio ? '#10B981' : gold} size={24} />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={nextStation} style={styles.radioNavBtn}>
                    <ChevronRight color={gold} size={20} />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={toggleRadio} style={{ alignItems: 'center', marginTop: 4 }}>
                  <Text style={[styles.quickTitle, { color: isPlayingRadio ? '#10B981' : textPrimary }]}>
                    {isPlayingRadio ? (radioStatus?.playing ? `● ${t.onAir}` : '⏳ ...') : t.radio}
                  </Text>
                  <Text style={{ color: textSecondary, fontSize: 11 }} numberOfLines={1}>{currentStation.name}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Günün 2 Farklı Ayeti (Sabah & Akşam Tefekkür Ayetleri — Her Gün 00:00'da Otomatik Yenilenir) */}
            <View style={[styles.card, { backgroundColor: cardBg }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <BookOpen color={gold} size={18} />
                  <Text style={{ color: gold, fontWeight: 'bold', marginLeft: 6 }}>
                    {lang === 'tr' ? '☀️ Günün 1. Ayeti' : `☀️ ${t.dailyVerse} I`}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setCustomCardVerse(dailyVerseText);
                    setCustomCardRef(lang === 'tr' ? 'Günün 1. Ayeti' : `${t.dailyVerse} I`);
                    setShowVerseCardModal(true);
                  }}
                  style={styles.sharePill}
                >
                  <Share2 color={gold} size={14} />
                  <Text style={{ color: gold, fontSize: 11, fontWeight: '600', marginLeft: 4 }}>{t.verseCardTitle}</Text>
                </TouchableOpacity>
              </View>
              <Text style={{ color: textPrimary, fontStyle: 'italic', lineHeight: 21 }}>{dailyVerseText}</Text>

              <View style={{ height: 1, backgroundColor: isDark ? 'rgba(148,163,184,0.16)' : '#E2E8F0', marginVertical: 12 }} />

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Sparkles color={gold} size={17} />
                  <Text style={{ color: gold, fontWeight: 'bold', marginLeft: 6 }}>
                    {lang === 'tr' ? '🌙 Günün 2. Ayeti' : `🌙 ${t.dailyVerse} II`}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setCustomCardVerse(secondDailyVerseText);
                    setCustomCardRef(lang === 'tr' ? 'Günün 2. Ayeti' : `${t.dailyVerse} II`);
                    setShowVerseCardModal(true);
                  }}
                  style={styles.sharePill}
                >
                  <Share2 color={gold} size={14} />
                  <Text style={{ color: gold, fontSize: 11, fontWeight: '600', marginLeft: 4 }}>{t.verseCardTitle}</Text>
                </TouchableOpacity>
              </View>
              <Text style={{ color: textPrimary, fontStyle: 'italic', lineHeight: 21 }}>{secondDailyVerseText}</Text>
            </View>

            {/* Litürjik Takvim & Her Gün Değişen Aziz / Kilise Babası Kartı */}
            <View style={[styles.card, { backgroundColor: cardBg, borderLeftWidth: 3, borderLeftColor: gold, marginBottom: 24 }]}>
              <Text style={{ color: gold, fontWeight: 'bold', fontSize: 13, marginBottom: 4 }}>
                ✦ {todaySaint.name[lang] || todaySaint.name.en}
              </Text>
              <Text style={{ color: textSecondary, fontSize: 11, marginBottom: 6 }}>
                {todaySaint.feast[lang] || todaySaint.feast.en}
              </Text>
              <Text style={{ color: textPrimary, fontSize: 13, fontStyle: 'italic', lineHeight: 19 }}>
                "{todaySaint.prayer[lang] || todaySaint.prayer.en}"
              </Text>
            </View>
          </ScrollView>
        )}

        {/* 2. SEKME: TAM KUTSAL KİTAP (MEZHEP KANONU + İNCİL'İN TAMAMI + KALDIĞI YERDEN DEVAM) */}
        {activeTab === 'bible' && (
          <ScrollView
            ref={bibleScrollRef}
            style={styles.content}
            contentContainerStyle={{ paddingBottom: 48 }}
            showsVerticalScrollIndicator={false}
            onMomentumScrollEnd={(e) => handleBibleScrollSave(e.nativeEvent.contentOffset.y)}
            onScrollEndDrag={(e) => handleBibleScrollSave(e.nativeEvent.contentOffset.y)}
          >
            {/* Tüm Mezhepler + İncil'in Tamamı Seçici */}
            <View style={{ height: 36, marginBottom: 6 }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center', gap: 6 }}>
                {(
                  [
                    { key: 'all', label: `📚 ${t.bible} (${FULL_BIBLE_CANON.length})` },
                    { key: 'Catholic', label: `${t.catholic} (${FULL_BIBLE_CANON.filter((b) => b.canons.includes('Catholic')).length})` },
                    { key: 'Orthodox', label: `${t.orthodox} (${FULL_BIBLE_CANON.filter((b) => b.canons.includes('Orthodox')).length})` },
                    { key: 'Armenian', label: `${t.armenian} (${FULL_BIBLE_CANON.filter((b) => b.canons.includes('Armenian')).length})` },
                    { key: 'Syriac', label: `${t.syriac} (${FULL_BIBLE_CANON.filter((b) => b.canons.includes('Syriac')).length})` },
                    { key: 'Protestant', label: `${t.protestant} (${FULL_BIBLE_CANON.filter((b) => b.canons.includes('Protestant')).length})` },
                  ] as const
                ).map((item) => {
                  const isActive = bibleCanonFilter === item.key;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      style={[styles.radiusChip, { paddingHorizontal: 11, paddingVertical: 6, backgroundColor: isActive ? gold : cardBg }]}
                      onPress={() => {
                        setBibleCanonFilter(item.key);
                        const currentStillValid = FULL_BIBLE_CANON.find(
                          (b) => b.id === selectedBookId && (item.key === 'all' || b.canons.includes(item.key))
                        );
                        if (!currentStillValid) {
                          const fallbackBook = FULL_BIBLE_CANON.find((b) => {
                            const inCanon = item.key === 'all' || b.canons.includes(item.key);
                            if (!inCanon) return false;
                            if (bibleTestamentFilter === 'nt') return b.bookNum >= 40 && b.bookNum <= 66;
                            if (bibleTestamentFilter === 'ot') return b.bookNum < 40 || b.bookNum > 66;
                            return true;
                          });
                          if (fallbackBook) {
                            setSelectedBookId(fallbackBook.id);
                            setSelectedChapterNum(1);
                          }
                        }
                        setBibleSearch('');
                      }}
                    >
                      <Text style={{ color: isActive ? '#0F172A' : textPrimary, fontWeight: 'bold', fontSize: 11 }}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Yeni Antlaşma (İncil: Matta..Vahiy) / Eski Antlaşma Hızlı Seçici */}
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 8 }}>
              {(
                [
                  {
                    key: 'nt',
                    label: lang === 'tr' ? '✝️ İncil (Matta–Vahiy)' : '✝️ New Testament',
                  },
                  {
                    key: 'ot',
                    label: lang === 'tr' ? '📜 Eski Antlaşma' : '📜 Old Testament',
                  },
                  {
                    key: 'all',
                    label: lang === 'tr' ? '📚 Tüm Kitaplar' : '📚 All Books',
                  },
                ] as const
              ).map((tf) => {
                const isSelectedTf = bibleTestamentFilter === tf.key && bookFilterQuery.trim().length === 0;
                return (
                  <TouchableOpacity
                    key={tf.key}
                    style={[
                      styles.radiusChip,
                      {
                        flex: 1,
                        paddingHorizontal: 8,
                        paddingVertical: 6,
                        alignItems: 'center',
                        backgroundColor: isSelectedTf ? gold : cardBg,
                      },
                    ]}
                    onPress={() => {
                      setBookFilterQuery('');
                      setBibleTestamentFilter(tf.key);
                      if (tf.key === 'nt') {
                        setSelectedBookId('mat');
                        setSelectedChapterNum(1);
                      } else if (tf.key === 'ot') {
                        const firstOt = FULL_BIBLE_CANON.find(
                          (b) => (bibleCanonFilter === 'all' || b.canons.includes(bibleCanonFilter)) && (b.bookNum < 40 || b.bookNum > 66)
                        );
                        if (firstOt) {
                          setSelectedBookId(firstOt.id);
                          setSelectedChapterNum(1);
                        }
                      }
                    }}
                  >
                    <Text
                      style={{ color: isSelectedTf ? '#0F172A' : textPrimary, fontWeight: '700', fontSize: 11 }}
                      numberOfLines={1}
                    >
                      {tf.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Kaldığı Yerden Devam Et Çubuğu */}
            {savedBookmark && (savedBookmark.bookId !== activeCanonBook.id || savedBookmark.chapter !== safeChapterNum) && (
              <TouchableOpacity
                style={[styles.audioBar, { backgroundColor: cardBg, borderWidth: 1, borderColor: gold, paddingVertical: 8, marginBottom: 8 }]}
                onPress={() => {
                  setBibleCanonFilter('all');
                  const targetBk = FULL_BIBLE_CANON.find((bk) => bk.id === savedBookmark.bookId);
                  if (targetBk) {
                    setBibleTestamentFilter(targetBk.bookNum >= 40 && targetBk.bookNum <= 66 ? 'nt' : 'ot');
                  }
                  if (savedBookmark.scrollY && savedBookmark.scrollY > 0) {
                    pendingResumeScrollYRef.current = savedBookmark.scrollY;
                  }
                  setSelectedBookId(savedBookmark.bookId);
                  setSelectedChapterNum(savedBookmark.chapter);
                }}
              >
                <Text style={{ color: gold, fontWeight: 'bold', fontSize: 12, flex: 1 }}>
                  🔖 {savedBookmark.label}
                </Text>
                <ChevronRight color={gold} size={18} />
              </TouchableOpacity>
            )}

            {/* Kitap Arama & Tam Yatay Kitap Listesi */}
            <View style={[styles.searchBox, { backgroundColor: cardBg, height: 38, marginBottom: 8 }]}>
              <Search color={textSecondary} size={15} />
              <TextInput
                style={{ flex: 1, color: textPrimary, marginLeft: 8, fontSize: 12 }}
                placeholder={`${t.bible} (${visibleCanonBooks.length})...`}
                placeholderTextColor={textSecondary}
                value={bookFilterQuery}
                onChangeText={setBookFilterQuery}
              />
              {bookFilterQuery.length > 0 && (
                <TouchableOpacity onPress={() => setBookFilterQuery('')}>
                  <X color={textSecondary} size={15} />
                </TouchableOpacity>
              )}
            </View>

            <View style={{ height: 42, marginBottom: 8 }}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ alignItems: 'center', gap: 6, paddingRight: 12 }}
              >
                {visibleCanonBooks.map((b) => {
                  const isSelected = b.id === activeCanonBook.id;
                  return (
                    <TouchableOpacity
                      key={b.id}
                      style={[styles.bookChip, { paddingVertical: 7, paddingHorizontal: 11, backgroundColor: isSelected ? gold : cardBg }]}
                      onPress={() => {
                        setSelectedBookId(b.id);
                        setSelectedChapterNum(1);
                      }}
                    >
                      <Text style={{ color: isSelected ? '#0F172A' : textPrimary, fontWeight: 'bold', fontSize: 12 }}>
                        {b.names[lang] || b.names.en}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Seçili Kitabın Tüm Bölümleri (1 .. N) */}
            <View style={{ height: 36, marginBottom: 8 }}>
              <FlatList
                horizontal
                data={Array.from({ length: activeCanonBook.chapters }, (_, i) => i + 1)}
                keyExtractor={(chNum) => String(chNum)}
                showsHorizontalScrollIndicator={false}
                initialNumToRender={15}
                maxToRenderPerBatch={15}
                windowSize={5}
                contentContainerStyle={{ alignItems: 'center', gap: 6 }}
                renderItem={({ item: chNum }) => (
                  <TouchableOpacity
                    style={[
                      styles.radiusChip,
                      {
                        paddingHorizontal: 11,
                        paddingVertical: 5,
                        backgroundColor: safeChapterNum === chNum ? gold : cardBg,
                      },
                    ]}
                    onPress={() => setSelectedChapterNum(chNum)}
                  >
                    <Text style={{ color: safeChapterNum === chNum ? '#0F172A' : textPrimary, fontWeight: 'bold', fontSize: 12 }}>
                      {chNum}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            {/* Bölüm İçi Ayet Arama */}
            <View style={[styles.searchBox, { backgroundColor: cardBg, height: 38, marginBottom: 8 }]}>
              <Search color={textSecondary} size={16} />
              <TextInput
                style={{ flex: 1, color: textPrimary, marginLeft: 8, fontSize: 13 }}
                placeholder={t.searchPlaceholder}
                placeholderTextColor={textSecondary}
                value={bibleSearch}
                onChangeText={setBibleSearch}
              />
            </View>

            {/* Sesli Dinleme & Bölüm Başlığı */}
            <View style={[styles.audioBar, { backgroundColor: cardBg }]}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={{ color: textPrimary, fontWeight: 'bold', fontSize: 15 }}>
                  {activeBookTitle} — {safeChapterNum} / {activeCanonBook.chapters}
                </Text>
                <Text style={{ color: gold, fontSize: 11, marginTop: 2 }}>
                  🔖 {activeBookTitle} {safeChapterNum}
                </Text>
              </View>
              <TouchableOpacity style={[styles.playBtn, { backgroundColor: gold }]} onPress={toggleBibleAudio}>
                {isPlayingBible ? <Pause color="#0F172A" size={18} /> : <Play color="#0F172A" size={18} />}
                <Text style={{ color: '#0F172A', fontWeight: 'bold', marginLeft: 6 }}>
                  {isPlayingBible ? t.stop : `${t.listen} (${lang.toUpperCase()})`}
                </Text>
              </TouchableOpacity>
            </View>

            {loadingChapter ? (
              <View style={{ paddingVertical: 40, alignItems: 'center' }}>
                <ActivityIndicator color={gold} size="large" />
              </View>
            ) : (
              <View>
                {visibleVerses.map((v, vIdx) => {
                  const vKey = `${activeCanonBook.id}_${safeChapterNum}_${v.num}`;
                  const hlColor = verseHighlights[vKey];
                  const savedNote = verseNotes[vKey];
                  const isSpeakingThis = speakingVerseNum === v.num;
                  const isActionsOpen = activeVerseActionKey === vKey;
                  return (
                    <TouchableOpacity
                      key={v.num}
                      activeOpacity={0.85}
                      onPress={() => setActiveVerseActionKey(isActionsOpen ? null : vKey)}
                      style={[
                        styles.verseItem,
                        {
                          backgroundColor: isSpeakingThis
                            ? 'rgba(212,175,55,0.22)'
                            : hlColor || cardBg,
                          borderWidth: isSpeakingThis ? 1.5 : 0,
                          borderColor: gold,
                        },
                      ]}
                    >
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <Text style={{ color: gold, fontWeight: 'bold' }}>
                          {isSpeakingThis ? `🔊 ${v.num}` : v.num}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                          {savedNote ? <Text style={{ color: gold, fontSize: 11 }}>📝</Text> : null}
                          <TouchableOpacity
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            onPress={() => {
                              const fullIdx = chapterVerses.findIndex((cv) => cv.num === v.num);
                              triggerNativeSpeechBible(fullIdx >= 0 ? fullIdx : vIdx);
                            }}
                          >
                            <Volume2 color={isSpeakingThis ? gold : textSecondary} size={15} />
                          </TouchableOpacity>
                        </View>
                      </View>
                      <Text style={{ color: textPrimary, fontSize: 16, lineHeight: 25, fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif' }}>{v.text}</Text>

                      {savedNote ? (
                        <View style={{ marginTop: 8, padding: 8, borderRadius: 8, backgroundColor: 'rgba(15,23,42,0.45)', borderLeftWidth: 2, borderLeftColor: gold }}>
                          <Text style={{ color: textSecondary, fontSize: 12, fontStyle: 'italic' }}>📝 {savedNote}</Text>
                        </View>
                      ) : null}

                      {isActionsOpen && (
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: '#334155' }}>
                          <TouchableOpacity
                            style={[styles.verifyPill, { backgroundColor: 'rgba(212,175,55,0.25)', borderColor: '#D4AF37' }]}
                            onPress={() => toggleVerseHighlight(vKey, 'rgba(212,175,55,0.22)')}
                          >
                            <Text style={{ color: '#FBBF24', fontSize: 11, fontWeight: '700' }}>🟡</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.verifyPill, { backgroundColor: 'rgba(16,185,129,0.25)', borderColor: '#10B981' }]}
                            onPress={() => toggleVerseHighlight(vKey, 'rgba(16,185,129,0.22)')}
                          >
                            <Text style={{ color: '#34D399', fontSize: 11, fontWeight: '700' }}>🟢</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.verifyPill, { backgroundColor: 'rgba(244,63,94,0.25)', borderColor: '#F43F5E' }]}
                            onPress={() => toggleVerseHighlight(vKey, 'rgba(244,63,94,0.22)')}
                          >
                            <Text style={{ color: '#FB7185', fontSize: 11, fontWeight: '700' }}>🔴</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.verifyPill}
                            onPress={() => {
                              setEditingNoteKey(vKey);
                              setNoteDraftText(savedNote || '');
                            }}
                          >
                            <Text style={{ color: textPrimary, fontSize: 11, fontWeight: '600' }}>📝 {lang === 'tr' ? 'Not' : 'Note'}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.verifyPill}
                            onPress={() => {
                              const fullIdx = chapterVerses.findIndex((cv) => cv.num === v.num);
                              triggerNativeSpeechBible(fullIdx >= 0 ? fullIdx : vIdx);
                            }}
                          >
                            <Text style={{ color: textPrimary, fontSize: 11, fontWeight: '600' }}>🔊 {t.listen}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.verifyPill, { borderColor: gold }]}
                            onPress={() => {
                              setCustomCardVerse(v.text);
                              setCustomCardRef(`${activeBookTitle} ${safeChapterNum}:${v.num}`);
                              setShowVerseCardModal(true);
                            }}
                          >
                            <Text style={{ color: gold, fontSize: 11, fontWeight: '700' }}>🖼️ {t.verseCardTitle}</Text>
                          </TouchableOpacity>
                        </View>
                      )}

                      {editingNoteKey === vKey && (
                        <View style={{ marginTop: 8 }}>
                          <TextInput
                            style={[styles.input, { color: textPrimary, borderColor: gold, borderWidth: 1, marginBottom: 6, padding: 8, fontSize: 13 }]}
                            placeholder="..."
                            placeholderTextColor={textSecondary}
                            value={noteDraftText}
                            onChangeText={setNoteDraftText}
                            multiline
                          />
                          <View style={{ flexDirection: 'row', gap: 8 }}>
                            <TouchableOpacity style={[styles.saveBtn, { flex: 1, backgroundColor: gold, padding: 8 }]} onPress={() => saveVerseNote(vKey)}>
                              <Text style={{ color: '#0F172A', fontWeight: 'bold', fontSize: 12 }}>{t.save}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.saveBtn, { flex: 1, backgroundColor: '#334155', padding: 8 }]} onPress={() => setEditingNoteKey(null)}>
                              <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 12 }}>{t.cancel}</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}

                {/* Sonraki / Önceki Bölüm Geçiş Butonları */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 8, marginBottom: 24 }}>
                  <TouchableOpacity
                    style={[styles.saveBtn, { flex: 1, backgroundColor: cardBg, opacity: safeChapterNum > 1 ? 1 : 0.4 }]}
                    disabled={safeChapterNum <= 1}
                    onPress={() => {
                      setSelectedChapterNum((prev) => Math.max(prev - 1, 1));
                      bibleScrollRef.current?.scrollTo({ y: 0, animated: true });
                    }}
                  >
                    <Text style={{ color: textPrimary, fontWeight: 'bold' }}>‹ {Math.max(safeChapterNum - 1, 1)}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.saveBtn, { flex: 1, backgroundColor: gold }]}
                    onPress={() => {
                      if (safeChapterNum < activeCanonBook.chapters) {
                        setSelectedChapterNum((prev) => prev + 1);
                      } else {
                        const currIdx = visibleCanonBooks.findIndex((b) => b.id === activeCanonBook.id);
                        const nextBook = visibleCanonBooks[(currIdx + 1) % visibleCanonBooks.length];
                        if (nextBook) {
                          setSelectedBookId(nextBook.id);
                          setSelectedChapterNum(1);
                        }
                      }
                      bibleScrollRef.current?.scrollTo({ y: 0, animated: true });
                    }}
                  >
                    <Text style={{ color: '#0F172A', fontWeight: 'bold' }}>
                      {safeChapterNum < activeCanonBook.chapters ? `${safeChapterNum + 1} ›` : 'Next Book ›'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </ScrollView>
        )}

        {/* 3. SEKME: ZİKİRMATİK & SVG DOLUMLU DUA HALKASI */}
        {activeTab === 'rosary' && (
          <ScrollView style={styles.content} contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}>
            <View style={[styles.totalCard, { backgroundColor: cardBg, alignItems: 'center' }]}>
              <Text style={{ color: textSecondary, fontSize: 12 }}>{t.rosaryTitle}</Text>
              <Text style={{ color: gold, fontSize: 28, fontWeight: 'bold' }}>{totalLifetimeCount.toLocaleString()}</Text>
            </View>

            {milestoneBanner && (
              <View style={styles.milestoneBox}>
                <Text style={{ color: '#FFF', fontWeight: 'bold', textAlign: 'center', fontSize: 14 }}>{milestoneBanner}</Text>
              </View>
            )}

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 10 }} contentContainerStyle={{ gap: 8 }}>
              {currentPrayers.map((pr, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.bookChip, { backgroundColor: selectedPrayerIdx === idx ? gold : cardBg }]}
                  onPress={() => {
                    setSelectedPrayerIdx(idx);
                    setBeadCount(0);
                  }}
                >
                  <Text style={{ color: selectedPrayerIdx === idx ? '#0F172A' : textPrimary, fontWeight: '600', fontSize: 12 }}>{pr.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={[styles.card, { backgroundColor: cardBg, width: '100%' }]}>
              <Text style={{ color: gold, fontWeight: 'bold', marginBottom: 6 }}>{activePrayer.title}</Text>
              <Text style={{ color: textPrimary, fontSize: 15, lineHeight: 22, fontStyle: 'italic' }}>"{activePrayer.text}"</Text>
            </View>

            <Animated.View style={{ transform: [{ scale: beadScaleAnim }], marginVertical: 16 }}>
              <TouchableOpacity style={[styles.beadCircleSvgWrap, { backgroundColor: cardBg }]} onPress={handleBeadPress} activeOpacity={0.85}>
                <Svg width="210" height="210" style={{ position: 'absolute' }}>
                  <Circle
                    cx="105"
                    cy="105"
                    r={ringRadius}
                    stroke={isDark ? '#1E293B' : '#E2E8F0'}
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <Circle
                    cx="105"
                    cy="105"
                    r={ringRadius}
                    stroke={beadCount === activePrayer.target ? '#10B981' : gold}
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${ringCircumference} ${ringCircumference}`}
                    strokeDashoffset={ringStrokeDashoffset}
                    strokeLinecap="round"
                    rotation="-90"
                    origin="105, 105"
                  />
                </Svg>
                <Text style={{ color: beadCount === activePrayer.target ? '#10B981' : gold, fontSize: 52, fontWeight: 'bold' }}>{beadCount}</Text>
                <Text style={{ color: textSecondary, fontSize: 13 }}>/ {activePrayer.target}</Text>
                <Text style={{ color: gold, fontSize: 11, marginTop: 6 }}>{t.rosarySub}</Text>
              </TouchableOpacity>
            </Animated.View>

            <View style={{ flexDirection: 'row', gap: 16 }}>
              <TouchableOpacity style={[styles.resetPill, { backgroundColor: cardBg }]} onPress={() => setBeadCount(0)}>
                <RotateCcw color={textSecondary} size={16} />
                <Text style={{ color: textSecondary, marginLeft: 6, fontSize: 13 }}>{t.reset}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.resetPill, { backgroundColor: cardBg }]} onPress={resetTotalCounter}>
                <RotateCcw color="#EF4444" size={16} />
                <Text style={{ color: '#EF4444', marginLeft: 6, fontSize: 13 }}>{t.resetAll}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}

        {/* 4. SEKME: GERÇEKÇİ MUM YAKMA DENEYİMİ & DUA KARDEŞLİĞİ */}
        {activeTab === 'candles' && (
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={[styles.card, { backgroundColor: cardBg, alignItems: 'center', paddingVertical: 18 }]}>
              <Text style={{ color: gold, fontWeight: 'bold', fontSize: 15, marginBottom: 12 }}>🕯️ {t.candleTitle}</Text>

              <TouchableOpacity onPress={igniteInteractiveCandle} activeOpacity={0.85} style={styles.interactiveCandleStage}>
                {isMainCandleLit && (
                  <Animated.View
                    style={{
                      width: 10,
                      height: 18,
                      borderRadius: 5,
                      backgroundColor: '#CBD5E1',
                      opacity: smokeOpacity,
                      transform: [{ translateY: smokeTranslateY }],
                      marginBottom: 2,
                    }}
                  />
                )}

                {isMainCandleLit ? (
                  <Animated.View style={[styles.flameOuter, { transform: [{ scale: flameFlickerAnim }] }]}>
                    <View style={styles.flameInner} />
                  </Animated.View>
                ) : (
                  <View style={styles.unlitWickHint}>
                    <View style={styles.wickStick} />
                  </View>
                )}

                <LinearGradient colors={['#FEF3C7', '#FDE68A', '#D97706']} style={styles.waxBody}>
                  <Text style={{ color: '#78350F', fontWeight: 'bold', fontSize: 14 }}>✝</Text>
                </LinearGradient>
                <View style={styles.candleHolder} />
              </TouchableOpacity>

              <Text style={{ color: isMainCandleLit ? '#10B981' : textSecondary, fontSize: 12, fontWeight: '600', marginTop: 8, marginBottom: 12 }}>
                {isMainCandleLit ? `✨ ${t.candleLitStatus}` : `👆 ${t.tapWickToLight}`}
              </Text>

              <TextInput
                style={[styles.input, { width: '100%', color: textPrimary, borderColor: isDark ? '#334155' : '#CBD5E1', borderWidth: 1, marginBottom: 8 }]}
                placeholder={AUTHOR_NAME_PLACEHOLDER[lang] || AUTHOR_NAME_PLACEHOLDER.en}
                placeholderTextColor={textSecondary}
                value={candleAuthorName}
                onChangeText={setCandleAuthorName}
              />

              <TextInput
                style={[styles.input, { width: '100%', color: textPrimary, borderColor: isDark ? '#334155' : '#CBD5E1', borderWidth: 1 }]}
                placeholder={t.candlePlaceholder}
                placeholderTextColor={textSecondary}
                value={newCandleText}
                onChangeText={setNewCandleText}
              />

              <Text style={{ color: textSecondary, fontSize: 11, alignSelf: 'flex-start', marginBottom: 6 }}>{t.candleQuickLabel}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12, width: '100%' }} contentContainerStyle={{ gap: 6 }}>
                {quickPrayerPresets.map((preset, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.quickPresetChip, { borderColor: isDark ? '#334155' : '#CBD5E1' }]}
                    onPress={() => setNewCandleText(preset)}
                  >
                    <Text style={{ color: textPrimary, fontSize: 11 }} numberOfLines={1}>{preset}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity style={[styles.saveBtn, { backgroundColor: gold, width: '100%' }]} onPress={igniteInteractiveCandle}>
                <Text style={{ color: '#0F172A', fontWeight: 'bold' }}>🕯️ {t.save}</Text>
              </TouchableOpacity>
            </View>

            {candles.map((c) => {
              const isLiked = !!likedIds[c.id];
              return (
                <View key={c.id} style={[styles.card, { backgroundColor: cardBg }]}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Text style={{ color: gold, fontWeight: 'bold', fontSize: 13 }}>🕯️ {c.author}</Text>
                    <TouchableOpacity
                      style={[styles.likeBtn, isLiked && { backgroundColor: 'rgba(212,175,55,0.2)', borderColor: gold }]}
                      onPress={() => toggleCandleLike(c.id)}
                    >
                      <Heart color={isLiked ? gold : textSecondary} fill={isLiked ? gold : 'transparent'} size={15} />
                      <Text style={{ color: isLiked ? gold : textSecondary, marginLeft: 5, fontSize: 12, fontWeight: 'bold' }}>
                        🙏 ({c.count})
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={{ color: textPrimary, fontSize: 14, lineHeight: 20 }}>{c.text}</Text>
                </View>
              );
            })}
            <View style={{ height: 24 }} />
          </ScrollView>
        )}

        {/* 5. SEKME: KİLİSELER & HARİTA (25 - 1000 KM + ŞEHİR ARAMA + 4.088+ KİLİSE) */}
        {activeTab === 'map' && (
          <View style={{ flex: 1 }}>
            {/* Şehir / Kilise Arama Kutusu */}
            <View style={{ paddingHorizontal: 12, paddingTop: 8 }}>
              <View style={[styles.searchBox, { backgroundColor: cardBg, marginBottom: 6, height: 40 }]}>
                <Search color={textSecondary} size={16} />
                <TextInput
                  style={{ flex: 1, color: textPrimary, marginLeft: 8, fontSize: 13 }}
                  placeholder={CHURCH_SEARCH_PLACEHOLDER[lang] || CHURCH_SEARCH_PLACEHOLDER.en}
                  placeholderTextColor={textSecondary}
                  value={churchSearch}
                  onChangeText={setChurchSearch}
                />
                {churchSearch.length > 0 && (
                  <TouchableOpacity onPress={() => setChurchSearch('')}>
                    <X color={textSecondary} size={16} />
                  </TouchableOpacity>
                )}
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingBottom: 4 }}>
                {RADIUS_OPTIONS.map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[styles.radiusChip, { backgroundColor: radiusKm === r && !trimmedChurchSearch ? gold : cardBg, paddingVertical: 5 }]}
                    onPress={() => {
                      setChurchSearch('');
                      setRadiusKm(r);
                    }}
                  >
                    <Text style={{ color: radiusKm === r && !trimmedChurchSearch ? '#0F172A' : textPrimary, fontWeight: 'bold', fontSize: 11 }}>
                      {r} km
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingBottom: 4 }}>
                {(
                  [
                    { key: 'all', label: '★' },
                    { key: 'Catholic', label: t.catholic },
                    { key: 'Orthodox', label: t.orthodox },
                    { key: 'Armenian', label: t.armenian },
                    { key: 'Syriac', label: t.syriac },
                    { key: 'Protestant', label: t.protestant },
                  ] as const
                ).map((df) => (
                  <TouchableOpacity
                    key={df.key}
                    style={[styles.radiusChip, { backgroundColor: mapDenomFilter === df.key ? gold : cardBg, paddingHorizontal: 10, paddingVertical: 4 }]}
                    onPress={() => setMapDenomFilter(df.key)}
                  >
                    <Text style={{ color: mapDenomFilter === df.key ? '#0F172A' : textPrimary, fontWeight: '600', fontSize: 11 }}>
                      {df.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {!mapReady ? (
              <View style={{ height: '42%', alignItems: 'center', justifyContent: 'center', backgroundColor: isDark ? '#0B1322' : '#E2E8F0' }}>
                <ActivityIndicator color={gold} size="large" />
              </View>
            ) : (
              <View style={{ height: '44%', width: '100%', overflow: 'hidden' }} renderToHardwareTextureAndroid={true}>
                <WebView
                  ref={mapWebViewRef}
                  originWhitelist={['*']}
                  source={{ html: osmMapHtml }}
                  userAgent="Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
                  style={{ flex: 1, backgroundColor: '#E5E3DF' }}
                  androidLayerType="hardware"
                  cacheEnabled={true}
                  overScrollMode="never"
                  bounces={false}
                  scrollEnabled={false}
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                  javaScriptEnabled={true}
                  domStorageEnabled={true}
                  mixedContentMode="always"
                  onMessage={(event) => {
                    try {
                      const msg = JSON.parse(event.nativeEvent.data);
                      if (msg?.type === 'mapLoaded') {
                        pushMapSync(true);
                      } else if (msg?.type === 'selectChurch' && msg?.id) {
                        const found = filteredChurches.find((ch) => String(ch.id) === String(msg.id));
                        if (found) openChurchDetails(found);
                      } else if (msg?.type === 'requestLocation') {
                        requestAndFetchLocation(true).then((ok) => {
                          if (!ok) {
                            Alert.alert(
                              lang === 'tr' ? '📍 Konum İzni Kapalı' : '📍 Location Disabled',
                              lang === 'tr'
                                ? 'Kendi konumunuzu ve kiliselere olan km mesafesini görmek için konum izni verebilirsiniz.'
                                : 'Allow location access to see your position and distance to churches.',
                              [
                                { text: t.cancel, style: 'cancel' },
                                { text: lang === 'tr' ? 'Ayarları Aç' : 'Open Settings', onPress: () => Linking.openSettings() },
                              ]
                            );
                          }
                        });
                      }
                    } catch (e) {}
                  }}
                />
              </View>
            )}

            <FlatList
              style={{ flex: 1 }}
              contentContainerStyle={{ padding: 12, paddingBottom: 24 }}
              data={filteredChurches.slice(0, 120)}
              keyExtractor={(item) => String(item.id)}
              initialNumToRender={12}
              maxToRenderPerBatch={14}
              windowSize={5}
              removeClippedSubviews={Platform.OS === 'android'}
              ListHeaderComponent={
                <View>
                  {!hasLocationPermission && (
                    <TouchableOpacity
                      style={{ backgroundColor: 'rgba(229,184,75,0.14)', borderColor: gold, borderWidth: 1, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12, marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                      onPress={async () => {
                        const ok = await requestAndFetchLocation(true);
                        if (!ok) Linking.openSettings();
                      }}
                    >
                      <Text style={{ color: textPrimary, fontSize: 11, fontWeight: '600', flex: 1, paddingRight: 8 }}>
                        {lang === 'tr'
                          ? '📍 Konum kapalı — Kendi yerinizi ve km bilgisini görmek için izin verin'
                          : '📍 Location off — Tap to show your position & km distance'}
                      </Text>
                      <Text style={{ color: gold, fontSize: 11, fontWeight: '800' }}>
                        {lang === 'tr' ? 'Konumu Aç ›' : 'Enable ›'}
                      </Text>
                    </TouchableOpacity>
                  )}
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <Text style={{ color: textPrimary, fontWeight: 'bold', fontSize: 13 }}>
                      {t.nearbyChurches} ({filteredChurches.length} / {totalDbCount || allChurches.length})
                    </Text>
                    <TouchableOpacity onPress={fetchChurches}>
                      <Text style={{ color: gold, fontSize: 12, fontWeight: '600' }}>↻</Text>
                    </TouchableOpacity>
                  </View>
                  {dbFetchError ? <Text style={{ color: '#EF4444', fontSize: 12, marginBottom: 8 }}>{dbFetchError}</Text> : null}
                </View>
              }
              renderItem={({ item }) => (
                <TouchableOpacity style={[styles.churchCard, { backgroundColor: cardBg }]} onPress={() => openChurchDetails(item)}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: textPrimary, fontWeight: 'bold', fontSize: 15 }}>{item.name}</Text>
                    <Text style={{ color: textSecondary, fontSize: 12, marginTop: 3 }}>
                      {hasLocationPermission
                        ? `${item.city} • ${item.denomination} • ${item.distance.toFixed(1)} ${t.away}`
                        : `${item.city} • ${item.denomination}`}
                    </Text>
                  </View>
                  <Navigation color={gold} size={20} />
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* DENGELİ VE ŞIK ALT GEZİNME ÇUBUĞU */}
        {!showSettingsModal && !showCompassModal && !showVerseCardModal && (
          <View style={[styles.tabBar, { backgroundColor: isDark ? activeTheme.tabDark : activeTheme.tabLight, borderTopColor: isDark ? 'rgba(255,255,255,0.08)' : '#E2E8F0' }]}>
            {(
              [
                { key: 'home', label: t.home, Icon: Clock },
                { key: 'bible', label: t.bible, Icon: BookOpen },
                { key: 'rosary', label: t.rosary, Icon: Sparkles },
                { key: 'candles', label: t.candles, Icon: Flame },
                { key: 'map', label: t.churches, Icon: MapPin },
              ] as const
            ).map(({ key, label, Icon }) => {
              const isAct = activeTab === key;
              return (
                <TouchableOpacity
                  key={key}
                  style={styles.tabItem}
                  onPress={() => handleSelectTab(key)}
                  activeOpacity={0.75}
                  hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                >
                  <View
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 4,
                      borderRadius: 20,
                      backgroundColor: isAct ? `${gold}22` : 'transparent',
                      borderWidth: isAct ? 1 : 0,
                      borderColor: isAct ? `${gold}44` : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon color={isAct ? gold : '#64748B'} size={20} />
                  </View>
                  <Text style={[styles.tabText, isAct && { color: gold, fontWeight: '700' }]} numberOfLines={1}>
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        </View>

        {/* AYET HİKAYE KARTI OLUŞTURUCU MODALI */}
        {showVerseCardModal && (<Modal visible={true} animationType="slide" presentationStyle="fullScreen">
          <View style={{ flex: 1, backgroundColor: isDark ? '#090D16' : '#F8FAFC' }}>
            <SafeAreaView style={{ flex: 1 }}>
              <View style={[styles.header, { borderBottomColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
                <Text style={[styles.headerTitle, { color: gold }]}>✨ {t.verseCardTitle}</Text>
                <TouchableOpacity onPress={() => { setShowVerseCardModal(false); setCustomCardVerse(''); setCustomCardRef(''); }}><X color={textPrimary} size={26} /></TouchableOpacity>
              </View>

              <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
                <View
                  ref={verseCardShotRef}
                  collapsable={false}
                  style={{ width: isWideScreen ? Math.min(screenHeight * 0.38, 360) : '82%', aspectRatio: 9 / 16, borderRadius: 24, overflow: 'hidden' }}
                >
                  <LinearGradient
                    colors={activeCardTheme.colors}
                    style={[styles.storyCardPreview, { borderColor: activeCardTheme.border, flex: 1, aspectRatio: undefined }]}
                  >
                    <Text style={{ color: activeCardTheme.accent, fontSize: 12, fontWeight: 'bold', letterSpacing: 2, marginBottom: 18 }}>
                      {(customCardRef || t.dailyVerse).toUpperCase()}
                    </Text>
                    <Text style={{ color: activeCardTheme.text, fontSize: 18, fontStyle: 'italic', textAlign: 'center', lineHeight: 27 }}>
                      {customCardVerse || dailyVerseText}
                    </Text>
                    <View style={{ width: 64, height: 1.5, backgroundColor: activeCardTheme.border, marginVertical: 20 }} />
                    <Text style={{ color: activeCardTheme.accent, fontSize: 12, fontWeight: '700' }}>{t.appTitle}</Text>
                    <Text style={{ color: activeCardTheme.accent, fontSize: 10, opacity: 0.75, marginTop: 4 }}>
                      {seasonLabelMap[liturgical.key]}
                    </Text>
                  </LinearGradient>
                </View>

                <View style={{ flexDirection: 'row', gap: 12, marginVertical: 20 }}>
                  {VERSE_CARD_THEMES.map((th, idx) => (
                    <TouchableOpacity
                      key={th.id}
                      onPress={() => setVerseCardThemeIdx(idx)}
                      style={[
                        styles.themeSwatch,
                        { backgroundColor: th.colors[1], borderColor: verseCardThemeIdx === idx ? '#FFFFFF' : th.border, borderWidth: verseCardThemeIdx === idx ? 3 : 1.5 },
                      ]}
                    />
                  ))}
                </View>

                <TouchableOpacity style={[styles.saveBtn, { backgroundColor: gold, width: '100%' }]} onPress={handleShareVerseCard}>
                  <Text style={{ color: '#0F172A', fontWeight: 'bold', fontSize: 15 }}>📤 {t.shareTextBtn}</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </View>
        </Modal>

        )}

        {/* 60 FPS GPU HIZLANDIRMALI MODERN KUDÜS PUSULASI */}
        <SmoothCompassModal
          visible={showCompassModal}
          onClose={() => setShowCompassModal(false)}
          userLat={userCoords.latitude}
          userLon={userCoords.longitude}
          isDark={isDark}
          gold={gold}
          textPrimary={textPrimary}
          textSecondary={textSecondary}
          titleLabel={t.jerusalemCompass}
          jerusalemLabel={t.jerusalem}
          alignedHint={lang === 'tr' ? '✨ Kudüs yönüyle tam hizalandınız' : '✨ Aligned with Jerusalem'}
          rotateHint={lang === 'tr' ? 'Telefonu düz tutarak haç ucunu yukarı çevirin' : 'Hold phone flat and point the cross upward'}
        />

        {/* AYARLAR EKRANI (TAM EKRAN - ALTTAKİ SAYFA GÖRÜNMEZ) */}
        {showSettingsModal && (<Modal visible={true} animationType="slide" presentationStyle="fullScreen" transparent={false} statusBarTranslucent={true}>
          <View style={[StyleSheet.absoluteFillObject, { flex: 1, backgroundColor: isDark ? activeTheme.darkBg[0] : activeTheme.lightBg[0] }]}>
            <SafeAreaView style={[{ flex: 1 }, responsiveContainerStyle]}>
              <View style={[styles.header, { borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : '#E2E8F0', backgroundColor: isDark ? activeTheme.darkBg[0] : activeTheme.lightBg[0] }]}>
                <Text style={[styles.headerTitle, { color: gold }]}>⚙️ {t.settings}</Text>
                <TouchableOpacity onPress={() => setShowSettingsModal(false)}><X color={textPrimary} size={26} /></TouchableOpacity>
              </View>

              <ScrollView style={styles.content}>
                <View style={[styles.card, { backgroundColor: cardBg }]}>
                  <View style={styles.settingRow}>
                    <Text style={{ color: textPrimary, fontSize: 15 }}>{t.notifications}</Text>
                    <Switch
                      value={notificationsEnabled}
                      onValueChange={handleToggleNotificationsPref}
                      trackColor={{ false: isDark ? '#334155' : '#CBD5E1', true: gold }}
                      thumbColor={notificationsEnabled ? '#FFFFFF' : (isDark ? '#94A3B8' : '#F8FAFC')}
                      ios_backgroundColor={isDark ? '#334155' : '#CBD5E1'}
                    />
                  </View>
                  <View style={styles.settingRow}>
                    <Text style={{ color: textPrimary, fontSize: 15 }}>{t.silentMode}</Text>
                    <Switch
                      value={silentMode}
                      onValueChange={handleToggleSilentMode}
                      trackColor={{ false: isDark ? '#334155' : '#CBD5E1', true: gold }}
                      thumbColor={silentMode ? '#FFFFFF' : (isDark ? '#94A3B8' : '#F8FAFC')}
                      ios_backgroundColor={isDark ? '#334155' : '#CBD5E1'}
                    />
                  </View>
                  <View style={styles.settingRow}>
                    <Text style={{ color: textPrimary, fontSize: 15 }}>{t.darkTheme}</Text>
                    <Switch
                      value={isDark}
                      onValueChange={setIsDark}
                      trackColor={{ false: isDark ? '#334155' : '#CBD5E1', true: gold }}
                      thumbColor={isDark ? '#FFFFFF' : '#F8FAFC'}
                      ios_backgroundColor={isDark ? '#334155' : '#CBD5E1'}
                    />
                  </View>

                  <View style={{ marginTop: 10, paddingTop: 10, borderTopWidth: 0.5, borderTopColor: isDark ? '#334155' : '#CBD5E1', gap: 8 }}>
                    <TouchableOpacity
                      style={[styles.saveBtn, { backgroundColor: gold, paddingVertical: 11 }]}
                      onPress={triggerClosedAppAlarmTest}
                    >
                      <Text style={{ color: '#0F172A', fontWeight: '800', fontSize: 13 }}>
                        {lang === 'tr' ? '⏰ Kapalı Ekran Alarm Testi (15 Sn)' : '⏰ Closed-App Alarm Test (15s)'}
                      </Text>
                    </TouchableOpacity>

                    {Platform.OS === 'android' && (
                      <TouchableOpacity
                        style={[styles.saveBtn, { backgroundColor: 'rgba(229,184,75,0.14)', borderWidth: 1, borderColor: gold, paddingVertical: 10 }]}
                        onPress={() => {
                          Alert.alert(
                            lang === 'tr' ? '🔋 Arka Plan Pil Ayarı' : '🔋 Battery Optimization',
                            lang === 'tr'
                              ? 'Xiaomi, Samsung, Oppo veya Huawei cihazlarda uygulama geçmişten silindiğinde bile alarmın engellenmemesi için açılan ekranda Pil -> "Kısıtlama Yok" (Unrestricted) seçeneğini işaretleyin.'
                              : 'Select Battery -> "Unrestricted" on the next screen so OEM battery savers never block alarms when swiped away.',
                            [
                              { text: t.cancel, style: 'cancel' },
                              { text: lang === 'tr' ? 'Ayarları Aç' : 'Open Settings', onPress: () => Linking.openSettings() },
                            ]
                          );
                        }}
                      >
                        <Text style={{ color: gold, fontWeight: '700', fontSize: 12 }}>
                          {lang === 'tr' ? '🔋 Pil Kısıtlamasını Kaldır (Her Türlü Çalsın)' : '🔋 Disable Battery Restriction'}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <Text style={[styles.sectionTitle, { color: textPrimary }]}>
                  {COLOR_THEME_TITLE_BY_LANG[lang] || COLOR_THEME_TITLE_BY_LANG.en}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {(Object.values(APP_THEMES)).map((th) => {
                    const isSel = appThemeKey === th.id;
                    const themeNames = APP_THEME_LABELS_BY_LANG[lang] || APP_THEME_LABELS_BY_LANG.en;
                    const localizedThemeLabel = themeNames[th.id] || th.label;
                    return (
                      <TouchableOpacity
                        key={th.id}
                        style={[
                          styles.langCard,
                          {
                            backgroundColor: isSel ? th.accent : cardBg,
                            borderWidth: 1.5,
                            borderColor: isSel ? th.accent : 'rgba(148,163,184,0.2)',
                          },
                        ]}
                        onPress={() => {
                          Haptics.selectionAsync();
                          setAppThemeKey(th.id);
                          AsyncStorage.setItem('user_app_theme', th.id).catch(() => {});
                        }}
                      >
                        <Text style={{ color: isSel ? '#0F172A' : textPrimary, fontWeight: '700', fontSize: 13 }}>
                          {localizedThemeLabel}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={[styles.sectionTitle, { color: textPrimary }]}>{t.denomination}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {(['Catholic', 'Orthodox', 'Armenian', 'Syriac', 'Protestant'] as const).map((d) => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.bookChip, { backgroundColor: denomination === d ? gold : cardBg }]}
                      onPress={() => chooseDenomination(d)}
                    >
                      <Text style={{ color: denomination === d ? '#0F172A' : textPrimary, fontWeight: 'bold' }}>{getDenominationLabel(d)}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={[styles.sectionTitle, { color: textPrimary }]}>{t.language}</Text>
                <View style={styles.langGrid}>
                  {LANGUAGES.map((item) => (
                    <TouchableOpacity
                      key={item.code}
                      style={[styles.langCard, { backgroundColor: lang === item.code ? gold : cardBg }]}
                      onPress={() => changeLanguage(item.code)}
                    >
                      <Text style={{ color: lang === item.code ? '#0F172A' : textPrimary, fontWeight: '600' }}>{item.flag} {item.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </SafeAreaView>
          </View>
        </Modal>

        )}

        {/* İLK AÇILIŞ MEZHEP SEÇİM EKRANI */}
        <Modal visible={showOnboarding} animationType="fade" presentationStyle="fullScreen" transparent={false}>
          <LinearGradient colors={['#090D16', '#131C31']} style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
            <Text style={{ color: gold, fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>✝️ {t.welcomeTitle}</Text>
            <Text style={{ color: '#CBD5E1', textAlign: 'center', marginBottom: 24 }}>{t.welcomeSub}</Text>
            {(['Catholic', 'Orthodox', 'Armenian', 'Syriac', 'Protestant'] as const).map((d) => (
              <TouchableOpacity key={d} style={styles.onboardBtn} onPress={() => chooseDenomination(d)}>
                <Text style={{ color: '#FFF', fontSize: 17, fontWeight: 'bold' }}>{getDenominationLabel(d)}</Text>
                <CheckCircle2 color={gold} size={22} />
              </TouchableOpacity>
            ))}
          </LinearGradient>
        </Modal>

        {/* KİLİSE DETAY MODALI (AYİN SAATLERİ + "+ AYİN SAATİ EKLE" + "BU SAAT DOĞRU MU? ✓") */}
        <Modal visible={!!selectedChurch} animationType="slide" transparent={true}>
          <View style={styles.modalOverlay}>
            <View style={[styles.halfModal, { backgroundColor: isDark ? '#0F172A' : '#FFFFFF', height: '75%' }]}>
              <TouchableOpacity style={{ alignSelf: 'flex-end' }} onPress={() => setSelectedChurch(null)}><X color={textPrimary} size={24} /></TouchableOpacity>
              {selectedChurch && (
                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={{ color: gold, fontSize: 20, fontWeight: 'bold' }}>{selectedChurch.name}</Text>
                  <Text style={{ color: textSecondary, marginVertical: 6 }}>{selectedChurch.address}</Text>

                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                    <TouchableOpacity
                      style={[styles.saveBtn, { flex: 1, backgroundColor: gold }]}
                      onPress={() => {
                        const lat = selectedChurch.latitude;
                        const lon = selectedChurch.longitude;
                        const label = encodeURIComponent(selectedChurch.name || 'Church');
                        const url = Platform.OS === 'ios'
                          ? `maps://?daddr=${lat},${lon}&q=${label}`
                          : `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
                        Linking.openURL(url);
                      }}
                    >
                      <Text style={{ color: '#0F172A', fontWeight: 'bold', fontSize: 13 }}>🗺️ {t.getDirections}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.saveBtn, { flex: 1, backgroundColor: 'rgba(212,175,55,0.18)', borderWidth: 1, borderColor: gold }]}
                      onPress={() => setShowAddScheduleForm(!showAddScheduleForm)}
                    >
                      <Text style={{ color: gold, fontWeight: 'bold', fontSize: 13 }}>+ {t.addTime}</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Kullanıcı Katkısı Formu: Ayin Saati Ekle */}
                  {showAddScheduleForm && (
                    <View style={[styles.card, { backgroundColor: isDark ? '#1E293B' : '#F1F5F9', borderWidth: 1, borderColor: gold }]}>
                      <Text style={{ color: gold, fontWeight: 'bold', marginBottom: 8 }}>{t.addTime}</Text>
                      <TextInput
                        style={[styles.input, { color: textPrimary, borderColor: '#475569', borderWidth: 1 }]}
                        placeholder={t.day}
                        placeholderTextColor={textSecondary}
                        keyboardType="numeric"
                        value={newSchedDay}
                        onChangeText={setNewSchedDay}
                      />
                      <TextInput
                        style={[styles.input, { color: textPrimary, borderColor: '#475569', borderWidth: 1 }]}
                        placeholder={t.time}
                        placeholderTextColor={textSecondary}
                        value={newSchedTime}
                        onChangeText={setNewSchedTime}
                      />
                      <TextInput
                        style={[styles.input, { color: textPrimary, borderColor: '#475569', borderWidth: 1 }]}
                        placeholder={t.langLabel}
                        placeholderTextColor={textSecondary}
                        value={newSchedLang}
                        onChangeText={setNewSchedLang}
                      />
                      <TouchableOpacity style={[styles.saveBtn, { backgroundColor: gold }]} onPress={handleAddChurchSchedule}>
                        <Text style={{ color: '#0F172A', fontWeight: 'bold' }}>{t.save}</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  <Text style={{ color: textPrimary, fontWeight: 'bold', marginBottom: 8 }}>{t.massTimes}</Text>
                  {schedules.length === 0 ? (
                    <Text style={{ color: textSecondary }}>{t.noSchedules}</Text>
                  ) : (
                    schedules.map((s) => {
                      const isVerified = !!verifiedScheduleIds[String(s.id)];
                      return (
                        <View key={s.id} style={[styles.prayerRow, { borderBottomColor: '#334155' }]}>
                          <View style={{ flex: 1 }}>
                            <Text style={{ color: textPrimary, fontWeight: '500' }}>{s.service_type || t.sundayService}</Text>
                            <Text style={{ color: gold, fontWeight: 'bold', fontSize: 13 }}>{s.time_str} ({s.language})</Text>
                          </View>
                          <TouchableOpacity
                            style={[styles.verifyPill, isVerified && { backgroundColor: 'rgba(16,185,129,0.2)', borderColor: '#10B981' }]}
                            onPress={() => handleVerifySchedule(String(s.id))}
                          >
                            <Text style={{ color: isVerified ? '#10B981' : textSecondary, fontSize: 11, fontWeight: '600' }}>
                              {isVerified ? t.verifiedThanks : t.verifyTimeBtn}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      );
                    })
                  )}
                </ScrollView>
              )}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  splashOverlay: { ...StyleSheet.absoluteFillObject, zIndex: 999 },
  splashGradient: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  splashEmblemRing: { width: 112, height: 112, borderRadius: 56, borderWidth: 2.5, borderColor: '#D4AF37', backgroundColor: 'rgba(212,175,55,0.12)', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  splashTitle: { color: '#D4AF37', fontSize: 30, fontWeight: 'bold', letterSpacing: 1, textAlign: 'center', marginBottom: 8 },
  splashSubtitle: { color: '#CBD5E1', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  header: { paddingHorizontal: 14, paddingVertical: 12, paddingTop: Platform.OS === 'android' ? 38 : 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1 },
  headerLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 8, overflow: 'hidden' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 0 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', flexShrink: 1 },
  badge: { backgroundColor: 'rgba(212,175,55,0.15)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, borderWidth: 1, flexShrink: 1 },
  badgeText: { fontSize: 10, fontWeight: 'bold' },
  content: { flex: 1, padding: 16 },
  cathedralCardFrame: { borderRadius: 24, borderWidth: 1, marginBottom: 18, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 8 },
  countdownCard: { paddingVertical: 26, paddingHorizontal: 22, borderRadius: 23, alignItems: 'center' },
  cardSubtitle: { fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 },
  prayerTitle: { fontSize: 19, fontWeight: '600', marginBottom: 6 },
  timerText: { fontSize: 46, fontWeight: '800', letterSpacing: 2.5, fontVariant: ['tabular-nums'] },
  seasonPill: { marginTop: 10, paddingHorizontal: 14, paddingVertical: 4, borderRadius: 14, borderWidth: 1, backgroundColor: 'rgba(212,175,55,0.12)' },
  card: { borderRadius: 18, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(148,163,184,0.14)' },
  prayerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11, borderBottomWidth: 0.5 },
  ambienceChip: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 6, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(148,163,184,0.22)', overflow: 'hidden' },
  quickCard: { flex: 1, padding: 16, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 5, borderWidth: 1, borderColor: 'rgba(148,163,184,0.14)' },
  quickTitle: { fontWeight: '600', fontSize: 14, marginTop: 2 },
  radioNavBtn: { padding: 7, borderRadius: 10, backgroundColor: 'rgba(212,175,55,0.14)' },
  sharePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(212,175,55,0.14)', paddingHorizontal: 11, paddingVertical: 5, borderRadius: 14 },
  verifyPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(148,163,184,0.3)' },
  bookChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(148,163,184,0.12)' },
  searchBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, height: 44, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(148,163,184,0.15)' },
  audioBar: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(148,163,184,0.14)' },
  playBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 9, borderRadius: 12 },
  verseItem: { padding: 16, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(148,163,184,0.1)' },
  totalCard: { width: '100%', padding: 16, borderRadius: 18, alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: 'rgba(212,175,55,0.28)' },
  milestoneBox: { backgroundColor: '#10B981', padding: 12, borderRadius: 14, width: '100%', marginBottom: 10 },
  beadCircleSvgWrap: { width: 214, height: 214, borderRadius: 107, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, elevation: 6 },
  resetPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(148,163,184,0.15)' },
  interactiveCandleStage: { alignItems: 'center', justifyContent: 'flex-end', height: 125, width: 120 },
  flameOuter: { width: 24, height: 36, borderRadius: 14, backgroundColor: '#F59E0B', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 4, shadowColor: '#F59E0B', shadowOpacity: 0.9, shadowRadius: 14, elevation: 8 },
  flameInner: { width: 11, height: 18, borderRadius: 8, backgroundColor: '#FEF9C3' },
  unlitWickHint: { height: 24, justifyContent: 'flex-end', alignItems: 'center' },
  wickStick: { width: 3, height: 12, backgroundColor: '#64748B', borderRadius: 2 },
  waxBody: { width: 38, height: 64, borderTopLeftRadius: 6, borderTopRightRadius: 6, alignItems: 'center', justifyContent: 'center' },
  candleHolder: { width: 54, height: 8, borderRadius: 4, backgroundColor: '#B45309' },
  input: { padding: 12, borderRadius: 10, marginBottom: 10 },
  quickPresetChip: { maxWidth: 220, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1 },
  saveBtn: { padding: 14, borderRadius: 14, alignItems: 'center' },
  likeBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, paddingVertical: 5, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(148,163,184,0.3)' },
  radiusChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderWidth: 1, borderColor: 'rgba(148,163,184,0.14)' },
  churchCard: { padding: 16, borderRadius: 16, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(148,163,184,0.14)' },
  tabBar: { flexDirection: 'row', paddingTop: 8, paddingBottom: Platform.OS === 'ios' ? 6 : 10, borderTopWidth: 1, minHeight: 58 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2, paddingVertical: 2 },
  tabText: { color: '#64748B', fontSize: 11, fontWeight: '500', marginTop: 3 },
  storyCardPreview: { width: '100%', aspectRatio: 0.78, borderRadius: 24, borderWidth: 2, padding: 28, alignItems: 'center', justifyContent: 'center' },
  themeSwatch: { width: 38, height: 38, borderRadius: 19 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  halfModal: { borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 22, minHeight: '45%' },
  compassOuterRing: { width: 180, height: 180, borderRadius: 90, borderWidth: 4, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', marginBottom: 10 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  langGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingBottom: 30 },
  langCard: { width: '48%', padding: 12, borderRadius: 10 },
  onboardBtn: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1E293B', padding: 18, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
});
