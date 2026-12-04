import type { Locale } from '../i18n/translations';

type GospelVerse = {
  reference: string;
  tr: string;
  en: string;
};

const VERSES: GospelVerse[] = [
  {
    reference: 'John 14:27',
    tr: 'Size esenlik bırakıyorum, size benim esenliğimi veriyorum.',
    en: 'Peace I leave with you, my peace I give unto you.',
  },
  {
    reference: 'Matthew 11:28',
    tr: 'Ey bütün yorgunlar ve yükü ağır olanlar! Bana gelin, ben size rahat veririm.',
    en: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
  },
  {
    reference: 'Psalm 23:1',
    tr: 'Rab benim çobanımdır, eksiğim olmaz.',
    en: 'The Lord is my shepherd; I shall not want.',
  },
  {
    reference: 'John 1:14',
    tr: 'Kelam beden olup aramızda yaşadı.',
    en: 'And the Word was made flesh, and dwelt among us.',
  },
  {
    reference: 'Matthew 5:9',
    tr: 'Ne mutlu barışı sağlayanlara! Çünkü onlara Tanrı oğulları denecek.',
    en: 'Blessed are the peacemakers: for they shall be called the children of God.',
  },
  {
    reference: 'John 8:12',
    tr: 'Ben dünyanın ışığıyım. Benim ardımdan gelen, karanlıkta yürümez.',
    en: 'I am the light of the world: he that followeth me shall not walk in darkness.',
  },
  {
    reference: 'Philippians 4:7',
    tr: 'Tanrı’nın her kavrayışı aşan esenliği, yüreklerinizi ve düşüncelerinizi Mesih İsa’da koruyacaktır.',
    en: 'And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
  },
];

export function gospelForDay(date: Date, locale: Locale) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start) / 86_400_000);
  const verse = VERSES[((dayOfYear % VERSES.length) + VERSES.length) % VERSES.length];
  return {
    reference: verse.reference,
    text: locale === 'tr' ? verse.tr : verse.en,
  };
}
