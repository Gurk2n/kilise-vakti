export interface BibleVerse {
  num: number;
  text: string;
}

export interface BibleChapter {
  chapter: number;
  title: string;
  humanAudioUrl: string;
  verses: BibleVerse[];
}

export interface BibleBook {
  id: string;
  name: string;
  chapters: BibleChapter[];
}

export interface PrayerItem {
  title: string;
  text: string;
  target: number;
}

export interface CandleItem {
  id: string;
  author: string;
  text: string;
  count: number;
}

// Wordproject Real Human Voice Audio Folders per Language (Publicly accessible MP3 streams)
// Book codes: b40 = Matthew, b43 = John, b19 = Psalms, b20 = Proverbs, b45 = Romans, b46 = 1 Corinthians
const AUDIO_LANG_PREFIX: Record<string, string> = {
  en: '01_english',
  es: '06_spanish',
  pt: '02_portuguese',
  fr: '07_french',
  it: '08_italian',
  de: '09_german',
  ru: '10_russian',
  el: '11_greek',
  ro: '23_romanian',
  tl: '37_tagalog',
  ar: '12_arabic',
  tr: '27_turkish',
};

function getHumanAudioUrl(lang: string, bookCode: string, chapterNum: number): string {
  const folder = AUDIO_LANG_PREFIX[lang] || '01_english';
  const paddedChapter = String(chapterNum).padStart(3, '0');
  return `https://www.wordproject.org/bibles/audio/${folder}/${bookCode}/${bookCode}_${paddedChapter}.mp3`;
}

const BIBLE_TR: BibleBook[] = [
  {
    id: 'matthew',
    name: 'Matta (Matthew)',
    chapters: [
      {
        chapter: 5,
        title: 'Dağdaki Vaaz (Ne Mutlu)',
        humanAudioUrl: getHumanAudioUrl('tr', 'b40', 5),
        verses: [
          { num: 3, text: 'Ne mutlu ruhta yoksul olanlara! Çünkü Göklerin Egemenliği onlarındır.' },
          { num: 4, text: 'Ne mutlu yaslı olanlara! Çünkü onlar teselli edilecekler.' },
          { num: 5, text: 'Ne mutlu yumuşak huylu olanlara! Çünkü onlar yeryüzünü miras alacaklar.' },
          { num: 6, text: 'Ne mutlu doğruluğa acıkıp susayanlara! Çünkü onlar doyurulacaklar.' },
          { num: 7, text: 'Ne mutlu merhametli olanlara! Çünkü onlar merhamet bulacaklar.' },
          { num: 8, text: 'Ne mutlu yüreği temiz olanlara! Çünkü onlar Tanrı’yı görecekler.' },
          { num: 9, text: 'Ne mutlu barışı sağlayanlara! Çünkü onlara Tanrı oğulları denecek.' },
        ],
      },
      {
        chapter: 6,
        title: 'Rab’bin Duası',
        humanAudioUrl: getHumanAudioUrl('tr', 'b40', 6),
        verses: [
          { num: 9, text: 'Bunun için siz şöyle dua edin: Göklerdeki Babamız, adın kutsal kılınsın.' },
          { num: 10, text: 'Egemenliğin gelsin. Gökte olduğu gibi yeryüzünde de senin istediğin olsun.' },
          { num: 11, text: 'Bugün bize gündelik ekmeğimizi ver.' },
          { num: 12, text: 'Bize karşı suç işleyenleri bağışladığımız gibi, sen de bizim suçlarımızı bağışla.' },
          { num: 13, text: 'Ayartılmamıza izin verme. Bizi kötü olandan kurtar. Çünkü egemenlik, güç ve yücelik sonsuzlara dek senindir! Amin.' },
        ],
      },
    ],
  },
  {
    id: 'john',
    name: 'Yuhanna (John)',
    chapters: [
      {
        chapter: 1,
        title: 'Başlangıçta Söz Vardı',
        humanAudioUrl: getHumanAudioUrl('tr', 'b43', 1),
        verses: [
          { num: 1, text: 'Başlangıçta Söz vardı. Söz Tanrı’yla birlikteydi ve Söz Tanrı’ydı.' },
          { num: 4, text: 'Yaşam O’ndaydı ve yaşam insanların ışığıydı.' },
          { num: 5, text: 'Işık karanlıkta parlar ve karanlık onu alt edemedi.' },
          { num: 12, text: 'Kendisini kabul edip adına iman edenlerin hepsine Tanrı’nın çocukları olma hakkını verdi.' },
        ],
      },
      {
        chapter: 3,
        title: 'Tanrı Dünyayı Öyle Sevdi Ki',
        humanAudioUrl: getHumanAudioUrl('tr', 'b43', 3),
        verses: [
          { num: 16, text: 'Çünkü Tanrı dünyayı o kadar çok sevdi ki, biricik Oğlu’nu verdi. Öyle ki, O’na iman edenlerin hiçbiri mahvolmasın, hepsi sonsuz yaşama kavuşsun.' },
          { num: 17, text: 'Tanrı, Oğlu’nu dünyayı yargılamak için değil, dünyayı O’nun aracılığıyla kurtarmak için gönderdi.' },
        ],
      },
    ],
  },
  {
    id: 'psalms',
    name: 'Mezmurlar (Psalms)',
    chapters: [
      {
        chapter: 23,
        title: 'Rab Çobanımdır',
        humanAudioUrl: getHumanAudioUrl('tr', 'b19', 23),
        verses: [
          { num: 1, text: 'Rab çobanımdır, eksiğim olmaz.' },
          { num: 2, text: 'Beni yemyeşil çayırlarda yatırır, sakin suların kıyısına götürür.' },
          { num: 3, text: 'İçimi tazeler, adı uğruna bana doğru yollarda öncülük eder.' },
          { num: 4, text: 'Karanlık ölüm vadisinden geçsem bile, kötülükten korkmam. Çünkü sen benimlesin; çomağın, değneğin güven verir bana.' },
          { num: 6, text: 'Ömrüm boyunca yalnız iyilik ve sevgi izleyecek beni, hep Rab’bin evinde oturacağım.' },
        ],
      },
      {
        chapter: 91,
        title: 'Yüceler Yücesi’nin Koruması',
        humanAudioUrl: getHumanAudioUrl('tr', 'b19', 91),
        verses: [
          { num: 1, text: 'Yüceler Yücesi’nin barınağında oturan, Her Şeye Gücü Yeten’in gölgesinde barınır.' },
          { num: 2, text: 'Rab için, "O benim sığınağım, kalemdir, Tanrım’dır, O’na güvenirim" derim.' },
          { num: 11, text: 'Çünkü Tanrı senin için meleklerine buyruk verecek, gideceğin her yerde seni korusunlar diye.' },
        ],
      },
    ],
  },
  {
    id: 'corinthians',
    name: '1. Korintliler (1 Corinthians)',
    chapters: [
      {
        chapter: 13,
        title: 'Sevgi Üstüne',
        humanAudioUrl: getHumanAudioUrl('tr', 'b46', 13),
        verses: [
          { num: 4, text: 'Sevgi sabırlıdır, sevgi şefkatlidir. Sevgi kıskanmaz, övünmez, böbürlenmez.' },
          { num: 7, text: 'Her şeye katlanır, her şeye inanır, her şeyi umut eder, her şeye dayanır.' },
          { num: 13, text: 'İşte kalıcı olan üç şey vardır: İman, umut, sevgi. Bunların en üstünü de sevgidir.' },
        ],
      },
    ],
  },
  {
    id: 'proverbs',
    name: 'Özdeyişler (Proverbs)',
    chapters: [
      {
        chapter: 3,
        title: 'Rab’be Güven',
        humanAudioUrl: getHumanAudioUrl('tr', 'b20', 3),
        verses: [
          { num: 5, text: 'Rab’be bütün yüreğinle güven, kendi aklına bel bağlama.' },
          { num: 6, text: 'Yaptığın her işte Rab’bi an, O senin yolunu düze çıkarır.' },
        ],
      },
    ],
  },
];

const BIBLE_EN: BibleBook[] = [
  {
    id: 'matthew',
    name: 'Matthew',
    chapters: [
      {
        chapter: 5,
        title: 'The Sermon on the Mount (Beatitudes)',
        humanAudioUrl: getHumanAudioUrl('en', 'b40', 5),
        verses: [
          { num: 3, text: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.' },
          { num: 4, text: 'Blessed are those who mourn, for they will be comforted.' },
          { num: 5, text: 'Blessed are the meek, for they will inherit the earth.' },
          { num: 6, text: 'Blessed are those who hunger and thirst for righteousness, for they will be filled.' },
          { num: 7, text: 'Blessed are the merciful, for they will be shown mercy.' },
          { num: 8, text: 'Blessed are the pure in heart, for they will see God.' },
          { num: 9, text: 'Blessed are the peacemakers, for they will be called children of God.' },
        ],
      },
      {
        chapter: 6,
        title: 'The Lord’s Prayer',
        humanAudioUrl: getHumanAudioUrl('en', 'b40', 6),
        verses: [
          { num: 9, text: 'This, then, is how you should pray: Our Father in heaven, hallowed be your name,' },
          { num: 10, text: 'your kingdom come, your will be done, on earth as it is in heaven.' },
          { num: 11, text: 'Give us today our daily bread.' },
          { num: 12, text: 'And forgive us our debts, as we also have forgiven our debtors.' },
          { num: 13, text: 'And lead us not into temptation, but deliver us from the evil one. Amen.' },
        ],
      },
    ],
  },
  {
    id: 'john',
    name: 'John',
    chapters: [
      {
        chapter: 1,
        title: 'In the Beginning Was the Word',
        humanAudioUrl: getHumanAudioUrl('en', 'b43', 1),
        verses: [
          { num: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.' },
          { num: 4, text: 'In him was life, and that life was the light of all mankind.' },
          { num: 5, text: 'The light shines in the darkness, and the darkness has not overcome it.' },
          { num: 12, text: 'Yet to all who did receive him, to those who believed in his name, he gave the right to become children of God.' },
        ],
      },
      {
        chapter: 3,
        title: 'For God So Loved the World',
        humanAudioUrl: getHumanAudioUrl('en', 'b43', 3),
        verses: [
          { num: 16, text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.' },
          { num: 17, text: 'For God did not send his Son into the world to condemn the world, but to save the world through him.' },
        ],
      },
    ],
  },
  {
    id: 'psalms',
    name: 'Psalms',
    chapters: [
      {
        chapter: 23,
        title: 'The Lord Is My Shepherd',
        humanAudioUrl: getHumanAudioUrl('en', 'b19', 23),
        verses: [
          { num: 1, text: 'The Lord is my shepherd, I lack nothing.' },
          { num: 2, text: 'He makes me lie down in green pastures, he leads me beside quiet waters.' },
          { num: 3, text: 'He refreshes my soul. He guides me along the right paths for his name’s sake.' },
          { num: 4, text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.' },
          { num: 6, text: 'Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.' },
        ],
      },
      {
        chapter: 91,
        title: 'Shelter of the Most High',
        humanAudioUrl: getHumanAudioUrl('en', 'b19', 91),
        verses: [
          { num: 1, text: 'Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty.' },
          { num: 2, text: 'I will say of the Lord, "He is my refuge and my fortress, my God, in whom I trust."' },
          { num: 11, text: 'For he will command his angels concerning you to guard you in all your ways.' },
        ],
      },
    ],
  },
  {
    id: 'corinthians',
    name: '1 Corinthians',
    chapters: [
      {
        chapter: 13,
        title: 'The Way of Love',
        humanAudioUrl: getHumanAudioUrl('en', 'b46', 13),
        verses: [
          { num: 4, text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.' },
          { num: 7, text: 'It always protects, always trusts, always hopes, always perseveres.' },
          { num: 13, text: 'And now these three remain: faith, hope and love. But the greatest of these is love.' },
        ],
      },
    ],
  },
  {
    id: 'proverbs',
    name: 'Proverbs',
    chapters: [
      {
        chapter: 3,
        title: 'Trust in the Lord',
        humanAudioUrl: getHumanAudioUrl('en', 'b20', 3),
        verses: [
          { num: 5, text: 'Trust in the Lord with all your heart and lean not on your own understanding.' },
          { num: 6, text: 'In all your ways submit to him, and he will make your paths straight.' },
        ],
      },
    ],
  },
];

// Build localized book sets for the remaining 10 languages with native chapter/verse texts + native human audio streams
function makeLocalizedBooks(
  lang: string,
  names: { matthew: string; john: string; psalms: string; corinthians: string; proverbs: string },
  titles: { m5: string; m6: string; j1: string; j3: string; p23: string; p91: string; c13: string; pr3: string },
  verses: {
    m5: BibleVerse[];
    m6: BibleVerse[];
    j1: BibleVerse[];
    j3: BibleVerse[];
    p23: BibleVerse[];
    p91: BibleVerse[];
    c13: BibleVerse[];
    pr3: BibleVerse[];
  }
): BibleBook[] {
  return [
    {
      id: 'matthew',
      name: names.matthew,
      chapters: [
        { chapter: 5, title: titles.m5, humanAudioUrl: getHumanAudioUrl(lang, 'b40', 5), verses: verses.m5 },
        { chapter: 6, title: titles.m6, humanAudioUrl: getHumanAudioUrl(lang, 'b40', 6), verses: verses.m6 },
      ],
    },
    {
      id: 'john',
      name: names.john,
      chapters: [
        { chapter: 1, title: titles.j1, humanAudioUrl: getHumanAudioUrl(lang, 'b43', 1), verses: verses.j1 },
        { chapter: 3, title: titles.j3, humanAudioUrl: getHumanAudioUrl(lang, 'b43', 3), verses: verses.j3 },
      ],
    },
    {
      id: 'psalms',
      name: names.psalms,
      chapters: [
        { chapter: 23, title: titles.p23, humanAudioUrl: getHumanAudioUrl(lang, 'b19', 23), verses: verses.p23 },
        { chapter: 91, title: titles.p91, humanAudioUrl: getHumanAudioUrl(lang, 'b19', 91), verses: verses.p91 },
      ],
    },
    {
      id: 'corinthians',
      name: names.corinthians,
      chapters: [
        { chapter: 13, title: titles.c13, humanAudioUrl: getHumanAudioUrl(lang, 'b46', 13), verses: verses.c13 },
      ],
    },
    {
      id: 'proverbs',
      name: names.proverbs,
      chapters: [
        { chapter: 3, title: titles.pr3, humanAudioUrl: getHumanAudioUrl(lang, 'b20', 3), verses: verses.pr3 },
      ],
    },
  ];
}

const BIBLE_ES = makeLocalizedBooks(
  'es',
  { matthew: 'Mateo', john: 'Juan', psalms: 'Salmos', corinthians: '1 Corintios', proverbs: 'Proverbios' },
  {
    m5: 'El Sermón del Monte (Bienaventuranzas)',
    m6: 'El Padre Nuestro',
    j1: 'En el Principio Era el Verbo',
    j3: 'Porque de Tal Manera Amó Dios al Mundo',
    p23: 'El Señor Es Mi Pastor',
    p91: 'Abrigo del Altísimo',
    c13: 'La Preeminencia del Amor',
    pr3: 'Confía en el Señor',
  },
  {
    m5: [
      { num: 3, text: 'Bienaventurados los pobres en espíritu, porque de ellos es el reino de los cielos.' },
      { num: 4, text: 'Bienaventurados los que lloran, porque ellos recibirán consolación.' },
      { num: 5, text: 'Bienaventurados los mansos, porque ellos recibirán la tierra por heredad.' },
      { num: 6, text: 'Bienaventurados los que tienen hambre y sed de justicia, porque ellos serán saciados.' },
      { num: 7, text: 'Bienaventurados los misericordiosos, porque ellos alcanzarán misericordia.' },
      { num: 8, text: 'Bienaventurados los de limpio corazón, porque ellos verán a Dios.' },
      { num: 9, text: 'Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.' },
    ],
    m6: [
      { num: 9, text: 'Vosotros, pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre.' },
      { num: 10, text: 'Venga tu reino. Hágase tu voluntad, como en el cielo, así también en la tierra.' },
      { num: 11, text: 'El pan nuestro de cada día, dánoslo hoy.' },
      { num: 12, text: 'Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores.' },
      { num: 13, text: 'Y no nos metas en tentación, mas líbranos del mal. Amén.' },
    ],
    j1: [
      { num: 1, text: 'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.' },
      { num: 4, text: 'En él estaba la vida, y la vida era la luz de los hombres.' },
      { num: 5, text: 'La luz en las tinieblas resplandece, y las tinieblas no prevalecieron contra ella.' },
      { num: 12, text: 'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.' },
    ],
    j3: [
      { num: 16, text: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.' },
      { num: 17, text: 'Porque no envió Dios a su Hijo al mundo para condenar al mundo, sino para que el mundo sea salvo por él.' },
    ],
    p23: [
      { num: 1, text: 'Jehová es mi pastor; nada me faltará.' },
      { num: 2, text: 'En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará.' },
      { num: 3, text: 'Confortará mi alma; me guiará por sendas de justicia por amor de su nombre.' },
      { num: 4, text: 'Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo.' },
      { num: 6, text: 'Ciertamente el bien y la misericordia me seguirán todos los días de mi vida, y en la casa de Jehová moraré por largos días.' },
    ],
    p91: [
      { num: 1, text: 'El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.' },
      { num: 2, text: 'Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré.' },
      { num: 11, text: 'Pues a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.' },
    ],
    c13: [
      { num: 4, text: 'El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.' },
      { num: 7, text: 'Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.' },
      { num: 13, text: 'Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor.' },
    ],
    pr3: [
      { num: 5, text: 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.' },
      { num: 6, text: 'Reconócelo en todos tus caminos, y él enderezará tus veredas.' },
    ],
  }
);

const BIBLE_PT = makeLocalizedBooks(
  'pt',
  { matthew: 'Mateus', john: 'João', psalms: 'Salmos', corinthians: '1 Coríntios', proverbs: 'Provérbios' },
  {
    m5: 'O Sermão do Monte (Bem-aventuranças)',
    m6: 'O Pai Nosso',
    j1: 'No Princípio Era o Verbo',
    j3: 'Porque Deus Amou o Mundo',
    p23: 'O Senhor É o Meu Pastor',
    p91: 'O Abrigo do Altíssimo',
    c13: 'A Supremacia do Amor',
    pr3: 'Confia no Senhor',
  },
  {
    m5: [
      { num: 3, text: 'Bem-aventurados os pobres de espírito, porque deles é o Reino dos céus.' },
      { num: 4, text: 'Bem-aventurados os que choram, porque eles serão consolados.' },
      { num: 5, text: 'Bem-aventurados os mansos, porque eles herdarão a terra.' },
      { num: 6, text: 'Bem-aventurados os que têm fome e sede de justiça, porque eles serão fartos.' },
      { num: 7, text: 'Bem-aventurados os misericordiosos, porque eles alcançarão misericórdia.' },
      { num: 8, text: 'Bem-aventurados os limpos de coração, porque eles verão a Deus.' },
      { num: 9, text: 'Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus.' },
    ],
    m6: [
      { num: 9, text: 'Portanto, vós orareis assim: Pai nosso, que estás nos céus, santificado seja o teu nome.' },
      { num: 10, text: 'Venha o teu Reino. Seja feita a tua vontade, assim na terra como no céu.' },
      { num: 11, text: 'O pão nosso de cada dia dá-nos hoje.' },
      { num: 12, text: 'Perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.' },
      { num: 13, text: 'E não nos induzas à tentação, mas livra-nos do mal. Amém.' },
    ],
    j1: [
      { num: 1, text: 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.' },
      { num: 4, text: 'Nele estava a vida, e a vida era a luz dos homens.' },
      { num: 5, text: 'E a luz resplandece nas trevas, e as trevas não a compreenderam.' },
      { num: 12, text: 'Mas a todos quantos o receberam deu-lhes o poder de serem feitos filhos de Deus, aos que creem no seu nome.' },
    ],
    j3: [
      { num: 16, text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.' },
      { num: 17, text: 'Porque Deus enviou o seu Filho ao mundo não para que condenasse o mundo, mas para que o mundo fosse salvo por ele.' },
    ],
    p23: [
      { num: 1, text: 'O Senhor é o meu pastor; nada me faltará.' },
      { num: 2, text: 'Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.' },
      { num: 3, text: 'Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.' },
      { num: 4, text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo.' },
      { num: 6, text: 'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na Casa do Senhor por longos dias.' },
    ],
    p91: [
      { num: 1, text: 'Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará.' },
      { num: 2, text: 'Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.' },
      { num: 11, text: 'Porque aos seus anjos dará ordem a teu respeito, para te guardarem em todos os teus caminhos.' },
    ],
    c13: [
      { num: 4, text: 'O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece.' },
      { num: 7, text: 'Tudo sofre, tudo crê, tudo espera, tudo suporta.' },
      { num: 13, text: 'Agora, pois, permanecem a fé, a esperança e o amor, estes três; mas o maior destes é o amor.' },
    ],
    pr3: [
      { num: 5, text: 'Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.' },
      { num: 6, text: 'Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.' },
    ],
  }
);

const BIBLE_FR = makeLocalizedBooks(
  'fr',
  { matthew: 'Matthieu', john: 'Jean', psalms: 'Psaumes', corinthians: '1 Corinthiens', proverbs: 'Proverbes' },
  {
    m5: 'Le Sermon sur la Montagne (Béatitudes)',
    m6: 'Le Notre Père',
    j1: 'Au Commencement Était la Parole',
    j3: 'Car Dieu a Tant Aimé le Monde',
    p23: 'L’Éternel Est Mon Berger',
    p91: 'Sous l’Abri du Très-Haut',
    c13: 'L’Hymne à l’Amour',
    pr3: 'Confie-toi en l’Éternel',
  },
  {
    m5: [
      { num: 3, text: 'Heureux les pauvres en esprit, car le royaume des cieux est à eux !' },
      { num: 4, text: 'Heureux les affligés, car ils seront consolés !' },
      { num: 5, text: 'Heureux les débonnaires, car ils hériteront la terre !' },
      { num: 6, text: 'Heureux ceux qui ont faim et soif de la justice, car ils seront rassasiés !' },
      { num: 7, text: 'Heureux les miséricordieux, car ils obtiendront miséricorde !' },
      { num: 8, text: 'Heureux ceux qui ont le cœur pur, car ils verront Dieu !' },
      { num: 9, text: 'Heureux ceux qui procurent la paix, car ils seront appelés fils de Dieu !' },
    ],
    m6: [
      { num: 9, text: 'Voici donc comment vous devez prier : Notre Père qui es aux cieux ! Que ton nom soit sanctifié ;' },
      { num: 10, text: 'que ton règne vienne ; que ta volonté soit faite sur la terre comme au ciel.' },
      { num: 11, text: 'Donne-nous aujourd’hui notre pain quotidien ;' },
      { num: 12, text: 'pardonne-nous nos offenses, comme nous aussi nous pardonnons à ceux qui nous ont offensés ;' },
      { num: 13, text: 'ne nous induis pas en tentation, mais délivre-nous du malin. Amen.' },
    ],
    j1: [
      { num: 1, text: 'Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.' },
      { num: 4, text: 'En elle était la vie, et la vie était la lumière des hommes.' },
      { num: 5, text: 'La lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue.' },
      { num: 12, text: 'Mais à tous ceux qui l’ont reçue, à ceux qui croient en son nom, elle a donné le pouvoir de devenir enfants de Dieu.' },
    ],
    j3: [
      { num: 16, text: 'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.' },
      { num: 17, text: 'Dieu, en effet, n’a pas envoyé son Fils dans le monde pour qu’il juge le monde, mais pour que le monde soit sauvé par lui.' },
    ],
    p23: [
      { num: 1, text: 'L’Éternel est mon berger : je ne manquerai de rien.' },
      { num: 2, text: 'Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.' },
      { num: 3, text: 'Il restaure mon âme, il me conduit dans les sentiers de la justice, à cause de son nom.' },
      { num: 4, text: 'Quand je marche dans la vallée de l’ombre de la mort, je ne crains aucun mal, car tu es avec moi.' },
      { num: 6, text: 'Oui, le bonheur et la grâce m’accompagneront tous les jours de ma vie, et j’habiterai dans la maison de l’Éternel jusqu’à la fin de mes jours.' },
    ],
    p91: [
      { num: 1, text: 'Celui qui demeure sous l’abri du Très-Haut repose à l’ombre du Tout-Puissant.' },
      { num: 2, text: 'Je dis à l’Éternel : Mon refuge et ma forteresse, mon Dieu en qui je me confie !' },
      { num: 11, text: 'Car il ordonnera à ses anges de te garder dans toutes tes voies.' },
    ],
    c13: [
      { num: 4, text: 'La charité est patiente, elle est pleine de bonté ; la charité n’est point envieuse ; la charité ne se vante point, elle ne s’enfle point d’orgueil.' },
      { num: 7, text: 'Elle excuse tout, elle croit tout, elle espère tout, elle supporte tout.' },
      { num: 13, text: 'Maintenant donc ces trois choses demeurent : la foi, l’espérance, la charité ; mais la plus grande de ces choses, c’est la charité.' },
    ],
    pr3: [
      { num: 5, text: 'Confie-toi en l’Éternel de tout ton cœur, et ne t’appuie pas sur ta sagesse.' },
      { num: 6, text: 'Reconnais-le dans toutes tes voies, et il aplanira tes sentiers.' },
    ],
  }
);

const BIBLE_IT = makeLocalizedBooks(
  'it',
  { matthew: 'Matteo', john: 'Giovanni', psalms: 'Salmi', corinthians: '1 Corinzi', proverbs: 'Proverbi' },
  {
    m5: 'Il Discorso della Montagna (Beatitudini)',
    m6: 'Il Padre Nostro',
    j1: 'Nel Principio Era la Parola',
    j3: 'Perché Dio Ha Tanto Amato il Mondo',
    p23: 'Il Signore È il Mio Pastore',
    p91: 'Al Riparo dell’Altissimo',
    c13: 'L’Inno all’Amore',
    pr3: 'Confida nel Signore',
  },
  {
    m5: [
      { num: 3, text: 'Beati i poveri in spirito, perché di essi è il regno dei cieli.' },
      { num: 4, text: 'Beati quelli che fanno cordoglio, perché essi saranno consolati.' },
      { num: 5, text: 'Beati i mansueti, perché essi erediteranno la terra.' },
      { num: 6, text: 'Beati quelli che sono affamati e assetati di giustizia, perché essi saranno saziati.' },
      { num: 7, text: 'Beati i misericordiosi, perché a essi misericordia sarà fatta.' },
      { num: 8, text: 'Beati i puri di cuore, perché essi vedranno Dio.' },
      { num: 9, text: 'Beati quelli che si adoperano per la pace, perché essi saranno chiamati figli di Dio.' },
    ],
    m6: [
      { num: 9, text: 'Voi dunque pregate così: Padre nostro che sei nei cieli, sia santificato il tuo nome;' },
      { num: 10, text: 'venga il tuo regno; sia fatta la tua volontà, come in cielo, anche in terra.' },
      { num: 11, text: 'Dacci oggi il nostro pane quotidiano;' },
      { num: 12, text: 'rimettici i nostri debiti come anche noi li abbiamo rimessi ai nostri debitori;' },
      { num: 13, text: 'e non ci esporre alla tentazione, ma liberaci dal maligno. Amen.' },
    ],
    j1: [
      { num: 1, text: 'Nel principio era la Parola, la Parola era con Dio, e la Parola era Dio.' },
      { num: 4, text: 'In lei era la vita, e la vita era la luce degli uomini.' },
      { num: 5, text: 'La luce splende nelle tenebre, e le tenebre non l’hanno sopraffatta.' },
      { num: 12, text: 'Ma a tutti quelli che l’hanno ricevuta egli ha dato il diritto di diventare figli di Dio, a quelli cioè che credono nel suo nome.' },
    ],
    j3: [
      { num: 16, text: 'Perché Dio ha tanto amato il mondo, che ha dato il suo unigenito Figlio, affinché chiunque crede in lui non perisca, ma abbia vita eterna.' },
      { num: 17, text: 'Infatti Dio non ha mandato suo Figlio nel mondo per giudicare il mondo, ma perché il mondo sia salvato per mezzo di lui.' },
    ],
    p23: [
      { num: 1, text: 'Il Signore è il mio pastore: nulla mi manca.' },
      { num: 2, text: 'Egli mi fa riposare in verdeggianti pascoli, mi guida lungo le acque calme.' },
      { num: 3, text: 'Egli mi ristora l’anima, mi conduce per sentieri di giustizia, per amor del suo nome.' },
      { num: 4, text: 'Quand’anche camminassi nella valle dell’ombra della morte, io non temerei alcun male, perché tu sei con me.' },
      { num: 6, text: 'Certo, beni e bontà m’accompagneranno tutti i giorni della mia vita; e io abiterò nella casa del Signore per lunghi giorni.' },
    ],
    p91: [
      { num: 1, text: 'Chi abita al riparo dell’Altissimo riposa all’ombra dell’Onnipotente.' },
      { num: 2, text: 'Io dico al Signore: «Tu sei il mio rifugio e la mia fortezza, il mio Dio, in cui confido!»' },
      { num: 11, text: 'Poiché egli comanderà ai suoi angeli di proteggerti in tutte le tue vie.' },
    ],
    c13: [
      { num: 4, text: 'L’amore è paziente, è benevolo; l’amore non invidia; l’amore non si vanta, non si gonfia.' },
      { num: 7, text: 'Ogni cosa copre, ogni cosa crede, ogni cosa spera, ogni cosa sopporta.' },
      { num: 13, text: 'Ora dunque queste tre cose durano: fede, speranza, amore; ma la più grande di esse è l’amore.' },
    ],
    pr3: [
      { num: 5, text: 'Confida nel Signore con tutto il cuore e non ti appoggiare sul tuo discernimento.' },
      { num: 6, text: 'Riconoscilo in tutte le tue vie ed egli appianerà i tuoi sentieri.' },
    ],
  }
);

const BIBLE_DE = makeLocalizedBooks(
  'de',
  { matthew: 'Matthäus', john: 'Johannes', psalms: 'Psalmen', corinthians: '1. Korinther', proverbs: 'Sprüche' },
  {
    m5: 'Die Bergpredigt (Seligpreisungen)',
    m6: 'Das Vaterunser',
    j1: 'Im Anfang War das Wort',
    j3: 'Denn Also Hat Gott die Welt Geliebt',
    p23: 'Der Herr Ist Mein Hirte',
    p91: 'Unter dem Schirm des Höchsten',
    c13: 'Das Hohelied der Liebe',
    pr3: 'Verlass Dich auf den Herrn',
  },
  {
    m5: [
      { num: 3, text: 'Selig sind, die da geistlich arm sind; denn ihrer ist das Himmelreich.' },
      { num: 4, text: 'Selig sind, die da Leid tragen; denn sie sollen getröstet werden.' },
      { num: 5, text: 'Selig sind die Sanftmütigen; denn sie werden das Erdreich besitzen.' },
      { num: 6, text: 'Selig sind, die da hungert und dürstet nach der Gerechtigkeit; denn sie sollen satt werden.' },
      { num: 7, text: 'Selig sind die Barmherzigen; denn sie werden Barmherzigkeit erlangen.' },
      { num: 8, text: 'Selig sind, die reines Herzens sind; denn sie werden Gott schauen.' },
      { num: 9, text: 'Selig sind die Friedfertigen; denn sie werden Gottes Kinder heißen.' },
    ],
    m6: [
      { num: 9, text: 'Darum sollt ihr so beten: Vater unser im Himmel! Geheiligt werde dein Name.' },
      { num: 10, text: 'Dein Reich komme. Dein Wille geschehe wie im Himmel so auf Erden.' },
      { num: 11, text: 'Unser tägliches Brot gib uns heute.' },
      { num: 12, text: 'Und vergib uns unsere Schuld, wie auch wir vergeben unseren Schuldigern.' },
      { num: 13, text: 'Und führe uns nicht in Versuchung, sondern erlöse uns von dem Bösen. Amen.' },
    ],
    j1: [
      { num: 1, text: 'Im Anfang war das Wort, und das Wort war bei Gott, und Gott war das Wort.' },
      { num: 4, text: 'In ihm war das Leben, und das Leben war das Licht der Menschen.' },
      { num: 5, text: 'Und das Licht scheint in der Finsternis, und die Finsternis hat’s nicht ergriffen.' },
      { num: 12, text: 'Wie viele ihn aber aufnahmen, denen gab er Macht, Gottes Kinder zu werden, denen, die an seinen Namen glauben.' },
    ],
    j3: [
      { num: 16, text: 'Denn also hat Gott die Welt geliebt, dass er seinen eingeborenen Sohn gab, damit alle, die an ihn glauben, nicht verloren werden, sondern das ewige Leben haben.' },
      { num: 17, text: 'Denn Gott hat seinen Sohn nicht in die Welt gesandt, dass er die Welt richte, sondern dass die Welt durch ihn gerettet werde.' },
    ],
    p23: [
      { num: 1, text: 'Der Herr ist mein Hirte, mir wird nichts mangeln.' },
      { num: 2, text: 'Er weidet mich auf einer grünen Aue und führet mich zum frischen Wasser.' },
      { num: 3, text: 'Er erquicket meine Seele. Er führet mich auf rechter Straße um seines Namens willen.' },
      { num: 4, text: 'Und ob ich schon wanderte im finstern Tal, fürchte ich kein Unglück; denn du bist bei mir.' },
      { num: 6, text: 'Gutes und Barmherzigkeit werden mir folgen mein Leben lang, und ich werde bleiben im Hause des Herrn immerdar.' },
    ],
    p91: [
      { num: 1, text: 'Wer unter dem Schirm des Höchsten sitzt und unter dem Schatten des Allmächtigen bleibt,' },
      { num: 2, text: 'der spricht zu dem Herrn: Meine Zuversicht und meine Burg, mein Gott, auf den ich hoffe.' },
      { num: 11, text: 'Denn er hat seinen Engeln befohlen, dass sie dich behüten auf allen deinen Wegen.' },
    ],
    c13: [
      { num: 4, text: 'Die Liebe ist langmütig und freundlich, die Liebe eifert nicht, die Liebe treibt nicht Mutwillen, sie bläht sich nicht auf.' },
      { num: 7, text: 'Sie erträgt alles, sie glaubt alles, sie hofft alles, sie duldet alles.' },
      { num: 13, text: 'Nun aber bleiben Glaube, Hoffnung, Liebe, diese drei; aber die Liebe ist die größte unter ihnen.' },
    ],
    pr3: [
      { num: 5, text: 'Verlass dich auf den Herrn von ganzem Herzen, und verlass dich nicht auf deinen Verstand,' },
      { num: 6, text: 'sondern gedenke an ihn in allen deinen Wegen, so wird er dich recht führen.' },
    ],
  }
);

const BIBLE_RU = makeLocalizedBooks(
  'ru',
  { matthew: 'От Матфея', john: 'От Иоанна', psalms: 'Псалтирь', corinthians: '1-е Коринфянам', proverbs: 'Притчи' },
  {
    m5: 'Нагорная проповедь (Заповеди блаженства)',
    m6: 'Молитва Господня (Отче наш)',
    j1: 'В начале было Слово',
    j3: 'Ибо так возлюбил Бог мир',
    p23: 'Господь — Пастырь мой',
    p91: 'Живущий под кровом Всевышнего',
    c13: 'Гимн любви',
    pr3: 'Надейся на Господа',
  },
  {
    m5: [
      { num: 3, text: 'Блаженны нищие духом, ибо их есть Царство Небесное.' },
      { num: 4, text: 'Блаженны плачущие, ибо они утешатся.' },
      { num: 5, text: 'Блаженны кроткие, ибо они наследуют землю.' },
      { num: 6, text: 'Блаженны алчущие и жаждущие правды, ибо они насытятся.' },
      { num: 7, text: 'Блаженны милостивые, ибо они помилованы будут.' },
      { num: 8, text: 'Блаженны чистые сердцем, ибо они Бога узрят.' },
      { num: 9, text: 'Блаженны миротворцы, ибо они будут наречены сынами Божиими.' },
    ],
    m6: [
      { num: 9, text: 'Молитесь же так: Отче наш, сущий на небесах! да святится имя Твоё;' },
      { num: 10, text: 'да приидет Царствие Твоё; да будет воля Твоя и на земле, как на небе;' },
      { num: 11, text: 'хлеб наш насущный дай нам на сей день;' },
      { num: 12, text: 'и прости нам долги наши, как и мы прощаем должникам нашим;' },
      { num: 13, text: 'и не введи нас в искушение, но избавь нас от лукавого. Аминь.' },
    ],
    j1: [
      { num: 1, text: 'В начале было Слово, и Слово было у Бога, и Слово было Бог.' },
      { num: 4, text: 'В Нём была жизнь, и жизнь была свет человеков.' },
      { num: 5, text: 'И свет во тьме светит, и тьма не объяла его.' },
      { num: 12, text: 'А тем, которые приняли Его, верующим во имя Его, дал власть быть чадами Божиими.' },
    ],
    j3: [
      { num: 16, text: 'Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную.' },
      { num: 17, text: 'Ибо не послал Бог Сына Своего в мир, чтобы судить мир, но чтобы мир спасён был чрез Него.' },
    ],
    p23: [
      { num: 1, text: 'Господь — Пастырь мой; я ни в чём не буду нуждаться:' },
      { num: 2, text: 'Он покоит меня на злачных пажитях и водит меня к водам тихим,' },
      { num: 3, text: 'подкрепляет душу мою, направляет меня на стези правды ради имени Своего.' },
      { num: 4, text: 'Если я пойду и долиною смертной тени, не убоюсь зла, потому что Ты со мной.' },
      { num: 6, text: 'Так, благость и милость да сопровождают меня во все дни жизни моей, и я пребуду в доме Господнем многие дни.' },
    ],
    p91: [
      { num: 1, text: 'Живущий под кровом Всевышнего под сенью Всемогущего покоится,' },
      { num: 2, text: 'говорит Господу: «прибежище моё и защита моя, Бог мой, на Которого я уповаю!»' },
      { num: 11, text: 'Ибо Ангелам Своим заповедает о тебе — охранять тебя на всех путях твоих.' },
    ],
    c13: [
      { num: 4, text: 'Любовь долготерпит, милосердствует, любовь не завидует, любовь не превозносится, не гордится.' },
      { num: 7, text: 'Всё покрывает, всему верит, всего надеется, всё переносит.' },
      { num: 13, text: 'А теперь пребывают сии три: вера, надежда, любовь; но любовь из них больше.' },
    ],
    pr3: [
      { num: 5, text: 'Надейся на Господа всем сердцем твоим, и не полагайся на разум твой.' },
      { num: 6, text: 'Во всех путях твоих познавай Его, и Он направит стези твои.' },
    ],
  }
);

const BIBLE_EL = makeLocalizedBooks(
  'el',
  { matthew: 'Κατά Ματθαίον', john: 'Κατά Ιωάννην', psalms: 'Ψαλμοί', corinthians: 'Α΄ Κορινθίους', proverbs: 'Παροιμίαι' },
  {
    m5: 'Η Επί του Όρους Ομιλία (Μακαρισμοί)',
    m6: 'Η Κυριακή Προσευχή (Πάτερ Ημών)',
    j1: 'Εν Αρχή Ήν ο Λόγος',
    j3: 'Ούτω Γαρ Ηγάπησεν ο Θεός τον Κόσμον',
    p23: 'Κύριος Ποιμαίνει Με',
    p91: 'Ο Κατοικών εν Βοηθεία του Υψίστου',
    c13: 'Ο Ύμνος της Αγάπης',
    pr3: 'Ίσθι Πεποιθώς Επί Θεώ',
  },
  {
    m5: [
      { num: 3, text: 'Μακάριοι οι πτωχοί τω πνεύματι, ότι αυτών εστίν η βασιλεία των ουρανών.' },
      { num: 4, text: 'Μακάριοι οι πενθούντες, ότι αυτοί παρακληθήσονται.' },
      { num: 5, text: 'Μακάριοι οι πραείς, ότι αυτοί κληρονομήσουσι την γην.' },
      { num: 6, text: 'Μακάριοι οι πεινώντες και διψώντες την δικαιοσύνην, ότι αυτοί χορτασθήσονται.' },
      { num: 7, text: 'Μακάριοι οι ελεήμονες, ότι αυτοί ελεηθήσονται.' },
      { num: 8, text: 'Μακάριοι οι καθαροί τη καρδία, ότι αυτοί τον Θεόν όψονται.' },
      { num: 9, text: 'Μακάριοι οι ειρηνοποιοί, ότι αυτοί υιοί Θεού κληθήσονται.' },
    ],
    m6: [
      { num: 9, text: 'Ούτως ουν προσεύχεσθε υμείς· Πάτερ ημών ο εν τοις ουρανοίς, αγιασθήτω το όνομά σου·' },
      { num: 10, text: 'ελθέτω η βασιλεία σου· γενηθήτω το θέλημά σου, ως εν ουρανώ, και επί της γης·' },
      { num: 11, text: 'τον άρτον ημών τον επιούσιον δος ημίν σήμερον·' },
      { num: 12, text: 'και άφες ημίν τα οφειλήματα ημών, ως και ημείς αφίεμεν τοις οφειλέταις ημών·' },
      { num: 13, text: 'και μη εισενέγκης ημάς εις πειρασμόν, αλλά ρύσαι ημάς από του πονηρού. Αμήν.' },
    ],
    j1: [
      { num: 1, text: 'Εν αρχή ήν ο Λόγος, και ο Λόγος ήν προς τον Θεόν, και Θεός ήν ο Λόγος.' },
      { num: 4, text: 'Εν αυτώ ζωή ήν, και η ζωή ήν το φως των ανθρώπων.' },
      { num: 5, text: 'Και το φως εν τη σκοτία φαίνει, και η σκοτία αυτό ου κατέλαβεν.' },
      { num: 12, text: 'Όσοι δε έλαβον αυτόν, έδωκεν αυτοίς εξουσίαν τέκνα Θεού γενέσθαι, τοις πιστεύουσιν εις το όνομα αυτού.' },
    ],
    j3: [
      { num: 16, text: 'Ούτω γαρ ηγάπησεν ο Θεός τον κόσμον, ώστε τον Υιόν αυτού τον μονογενή έδωκεν, ίνα πας ο πιστεύων εις αυτόν μη απόληται αλλ’ έχη ζωήν αιώνιον.' },
      { num: 17, text: 'Ου γαρ απέστειλεν ο Θεός τον Υιόν αυτού εις τον κόσμον ίνα κρίνη τον κόσμον, αλλ’ ίνα σωθή ο κόσμος δι’ αυτού.' },
    ],
    p23: [
      { num: 1, text: 'Κύριος ποιμαίνει με και ουδέν με υστερήσει.' },
      { num: 2, text: 'Εις τόπον χλόης, εκεί με κατεσκήνωσεν, επί ύδατος αναπαύσεως εξέθρεψέ με.' },
      { num: 3, text: 'Την ψυχήν μου επέστρεψεν, ωδήγησέ με επί τρίβους δικαιοσύνης ένεκεν του ονόματος αυτού.' },
      { num: 4, text: 'Εάν γαρ και πορευθώ εν μέσω σκιάς θανάτου, ου φοβηθήσομαι κακά, ότι συ μετ’ εμού ει.' },
      { num: 6, text: 'Και το έλεός σου καταδιώξει με πάσας τας ημέρας της ζωής μου, και το κατοικείν με εν οίκω Κυρίου εις μακρότητα ημερών.' },
    ],
    p91: [
      { num: 1, text: 'Ο κατοικών εν βοηθεία του Υψίστου, εν σκέπη του Θεού του ουρανού αυλισθήσεται.' },
      { num: 2, text: 'Ερεί τω Κυρίω· Αντιλήπτωρ μου ει και καταφυγή μου, ο Θεός μου, και ελπιώ επ’ αυτόν.' },
      { num: 11, text: 'Ότι τοις αγγέλοις αυτού εντελείται περί σου του διαφυλάξαι σε εν πάσαις ταις οδοίς σου.' },
    ],
    c13: [
      { num: 4, text: 'Η αγάπη μακροθυμεί, χρηστεύεται, η αγάπη ου ζηλοί, η αγάπη ου περπερεύεται, ου φυσιούται.' },
      { num: 7, text: 'Πάντα στέγει, πάντα πιστεύει, πάντα ελπίζει, πάντα υπομένει.' },
      { num: 13, text: 'Νυνί δε μένει πίστις, ελπίς, αγάπη, τα τρία ταύτα· μείζων δε τούτων η αγάπη.' },
    ],
    pr3: [
      { num: 5, text: 'Ίσθι πεποιθώς εν όλη καρδία επί Θεώ, επί δε ση σοφία μη επαίρου.' },
      { num: 6, text: 'Εν πάσαις οδοίς σου γνώριζε αυτήν, ίνα ορθοτομή τας οδούς σου.' },
    ],
  }
);

const BIBLE_RO = makeLocalizedBooks(
  'ro',
  { matthew: 'Matei', john: 'Ioan', psalms: 'Psalmii', corinthians: '1 Corinteni', proverbs: 'Proverbele' },
  {
    m5: 'Predica de pe Munte (Fericirile)',
    m6: 'Tatăl Nostru',
    j1: 'La Început Era Cuvântul',
    j3: 'Fiindcă Atât de Mult a Iubit Dumnezeu Lumea',
    p23: 'Domnul Este Păstorul Meu',
    p91: 'Ocrotirea Celui Preaînalt',
    c13: 'Imnul Dragostei',
    pr3: 'Încrede-te în Domnul',
  },
  {
    m5: [
      { num: 3, text: 'Ferice de cei săraci în duh, căci a lor este Împărăția cerurilor!' },
      { num: 4, text: 'Ferice de cei ce plâng, căci ei vor fi mângâiați!' },
      { num: 5, text: 'Ferice de cei blânzi, căci ei vor moșteni pământul!' },
      { num: 6, text: 'Ferice de cei flămânzi și însetați după neprihănire, căci ei vor fi săturați!' },
      { num: 7, text: 'Ferice de cei milostivi, căci ei vor avea parte de milă!' },
      { num: 8, text: 'Ferice de cei cu inima curată, căci ei vor vedea pe Dumnezeu!' },
      { num: 9, text: 'Ferice de cei împăciuitori, căci ei vor fi chemați fii ai lui Dumnezeu!' },
    ],
    m6: [
      { num: 9, text: 'Iată dar cum trebuie să vă rugați: Tatăl nostru care ești în ceruri! Sfințească-se Numele Tău;' },
      { num: 10, text: 'vie Împărăția Ta; facă-se voia Ta, precum în cer și pe pământ.' },
      { num: 11, text: 'Pâinea noastră cea de toate zilele dă-ne-o nouă astăzi;' },
      { num: 12, text: 'și ne iartă nouă greșelile noastre, precum și noi iertăm greșiților noștri;' },
      { num: 13, text: 'și nu ne duce în ispită, ci izbăvește-ne de cel rău. Amin.' },
    ],
    j1: [
      { num: 1, text: 'La început era Cuvântul, și Cuvântul era cu Dumnezeu, și Cuvântul era Dumnezeu.' },
      { num: 4, text: 'În El era viața, și viața era lumina oamenilor.' },
      { num: 5, text: 'Lumina luminează în întuneric, și întunericul n-a biruit-o.' },
      { num: 12, text: 'Dar tuturor celor ce L-au primit, adică celor ce cred în Numele Lui, le-a dat dreptul să se facă copii ai lui Dumnezeu.' },
    ],
    j3: [
      { num: 16, text: 'Fiindcă atât de mult a iubit Dumnezeu lumea, că a dat pe singurul Lui Fiu, pentru ca oricine crede în El să nu piară, ci să aibă viața veșnică.' },
      { num: 17, text: 'Dumnezeu, în adevăr, n-a trimis pe Fiul Său în lume ca să judece lumea, ci ca lumea să fie mântuită prin El.' },
    ],
    p23: [
      { num: 1, text: 'Domnul este Păstorul meu: nu voi duce lipsă de nimic.' },
      { num: 2, text: 'El mă paște în pășuni verzi și mă duce la ape de odihnă;' },
      { num: 3, text: 'îmi înviorează sufletul și mă povățuiește pe cărări drepte, din pricina Numelui Său.' },
      { num: 4, text: 'Chiar dacă ar fi să umblu prin valea umbrei morții, nu mă tem de niciun rău, căci Tu ești cu mine.' },
      { num: 6, text: 'Da, fericirea și îndurarea mă vor însoți în toate zilele vieții mele, și voi locui în Casa Domnului până la sfârșitul zilelor mele.' },
    ],
    p91: [
      { num: 1, text: 'Cel ce stă sub ocrotirea Celui Preaînalt și se odihnește la umbra Celui Atotputernic' },
      { num: 2, text: 'zice despre Domnul: „El este locul meu de scăpare și cetățuia mea, Dumnezeul meu în care mă încred!”' },
      { num: 11, text: 'Căci El va porunci îngerilor Săi să te păzească în toate căile tale.' },
    ],
    c13: [
      { num: 4, text: 'Dragostea este îndelung răbdătoare, este plină de bunătate; dragostea nu pizmuiește; dragostea nu se laudă, nu se umflă de mândrie.' },
      { num: 7, text: 'Acoperă totul, crede totul, nădăjduiește totul, suferă totul.' },
      { num: 13, text: 'Acum dar rămân acestea trei: credința, nădejdea și dragostea; dar cea mai mare dintre ele este dragostea.' },
    ],
    pr3: [
      { num: 5, text: 'Încrede-te în Domnul din toată inima ta și nu te bizui pe înțelepciunea ta!' },
      { num: 6, text: 'Recunoaște-L în toate căile tale, și El îți va netezi cărările.' },
    ],
  }
);

const BIBLE_TL = makeLocalizedBooks(
  'tl',
  { matthew: 'Mateo', john: 'Juan', psalms: 'Mga Awit', corinthians: '1 Corinto', proverbs: 'Mga Kawikaan' },
  {
    m5: 'Ang Pangangaral sa Bundok (Mapapalad)',
    m6: 'Ang Panalangin ng Panginoon',
    j1: 'Sa Pasimula Ay ang Salita',
    j3: 'Gayon na Lamang ang Pag-ibig ng Diyos',
    p23: 'Ang Panginoon ang Aking Pastol',
    p91: 'Ang Kanlungan ng Kataas-taasan',
    c13: 'Ang Kadakilaan ng Pag-ibig',
    pr3: 'Magtiwala sa Panginoon',
  },
  {
    m5: [
      { num: 3, text: 'Mapapalad ang mga mapagpakumbaba, sapagkat mapapabilang sila sa kaharian ng langit.' },
      { num: 4, text: 'Mapapalad ang mga nagdadalamhati, sapagkat aaliwin sila ng Diyos.' },
      { num: 5, text: 'Mapapalad ang mga maamo, sapagkat mamanahin nila ang lupa.' },
      { num: 6, text: 'Mapapalad ang mga nagugutom at nauuhaw sa katuwiran, sapagkat bubusugin sila.' },
      { num: 7, text: 'Mapapalad ang mga mahabagin, sapagkat kahahabagan sila ng Diyos.' },
      { num: 8, text: 'Mapapalad ang mga may malinis na puso, sapagkat makikita nila ang Diyos.' },
      { num: 9, text: 'Mapapalad ang mga gumagawa ng paraan para sa kapayapaan, sapagkat tatawagin silang mga anak ng Diyos.' },
    ],
    m6: [
      { num: 9, text: 'Ganito kayo mananalangin: Ama naming nasa langit, sambahin nawa ang pangalan Mo.' },
      { num: 10, text: 'Dumating nawa ang kaharian Mo. Sundin nawa ang loob Mo dito sa lupa tulad ng sa langit.' },
      { num: 11, text: 'Bigyan Mo kami ngayon ng aming pagkain sa araw-araw;' },
      { num: 12, text: 'at patawarin Mo kami sa aming mga kasalanan, tulad ng pagpapatawad namin sa mga nagkakasala sa amin;' },
      { num: 13, text: 'at huwag Mo kaming hayaang matukso, kundi iligtas Mo kami sa masama. Amen.' },
    ],
    j1: [
      { num: 1, text: 'Sa pasimula ay naroon na ang Salita; ang Salita ay kasama ng Diyos, at ang Salita ay Diyos.' },
      { num: 4, text: 'Sa kanya nagmula ang buhay, at ang buhay na ito ang siyang ilaw ng sangkatauhan.' },
      { num: 5, text: 'Nagliliwanag sa kadiliman ang ilaw, at hindi ito kailanman nagapi ng kadiliman.' },
      { num: 12, text: 'Subalit ang lahat ng tumanggap at sumampalataya sa kanya ay binigyan niya ng karapatang maging mga anak ng Diyos.' },
    ],
    j3: [
      { num: 16, text: 'Sapagkat gayon na lamang ang pag-ibig ng Diyos sa sangkatauhan, kaya’t ibinigay niya ang kanyang kaisa-isang Anak, upang ang sinumang sumampalataya sa kanya ay hindi mapahamak, kundi magkaroon ng buhay na walang hanggan.' },
      { num: 17, text: 'Isinugo ng Diyos ang kanyang Anak, hindi upang hatulang maparusahan ang sanlibutan, kundi upang iligtas ito sa pamamagitan niya.' },
    ],
    p23: [
      { num: 1, text: 'Ang Panginoon ang aking pastol; hindi ako magkukulang.' },
      { num: 2, text: 'Pinapahiga niya ako sa luntiang pastulan, at inaakay niya ako sa tahimik na batisan.' },
      { num: 3, text: 'Pinapanumbalik niya ang aking kaluluwa, at ginagabayan niya ako sa matuwid na landas alang-alang sa kanyang pangalan.' },
      { num: 4, text: 'Dumaan man ako sa madilim na libis ng kamatayan, wala akong katatakutan, pagkat ikaw ay sumasaakin.' },
      { num: 6, text: 'Tunay na ang kabutihan at pag-ibig mo ay sasaiyo sa lahat ng araw ng aking buhay, at maninirahan ako sa bahay ng Panginoon magpakailanman.' },
    ],
    p91: [
      { num: 1, text: 'Ang nananatili sa kanlungan ng Kataas-taasan ay mananatili sa lilim ng Makapangyarihan.' },
      { num: 2, text: 'Masasabi niya sa Panginoon: “Ikaw ang aking kanlungan at kuta, ang aking Diyos na pinagtitiwalaan.”' },
      { num: 11, text: 'Sapagkat uutusan niya ang kanyang mga anghel upang ingatan ka saan ka man magpunta.' },
    ],
    c13: [
      { num: 4, text: 'Ang pag-ibig ay matiyaga at magandang-loob, hindi maiinggitin, hindi mayabang ni mapagmataas man.' },
      { num: 7, text: 'Lahat ay binabata, lahat ay pinaniniwalaan, lahat ay inaasahan, lahat ay tinitiis.' },
      { num: 13, text: 'Kaya’t ang tatlong ito’y nananatili: ang pananampalataya, pag-asa, at pag-ibig; ngunit ang pinakadakila sa mga ito ay ang pag-ibig.' },
    ],
    pr3: [
      { num: 5, text: 'Magtiwala ka nang buong puso sa Panginoon at huwag kang manalig sa iyong sariling karunungan.' },
      { num: 6, text: 'Alalahanin mo siya sa lahat ng iyong lakad, at itutuwid niya ang iyong mga landas.' },
    ],
  }
);

const BIBLE_AR = makeLocalizedBooks(
  'ar',
  { matthew: 'إنجيل متى', john: 'إنجيل يوحنا', psalms: 'المزامير', corinthians: 'كورنثوس الأولى', proverbs: 'الأمثال' },
  {
    m5: 'الموعظة على الجبل (التطويبات)',
    m6: 'الصلاة الربانية (أبانا الذي في السماوات)',
    j1: 'في البدء كان الكلمة',
    j3: 'لأنه هكذا أحب الله العالم',
    p23: 'الرب راعيّ',
    p91: 'في ستر العلي',
    c13: 'نشيد المحبة',
    pr3: 'توكل على الرب',
  },
  {
    m5: [
      { num: 3, text: 'طُوبَى لِلْمَسَاكِينِ بِالرُّوحِ، لأَنَّ لَهُمْ مَلَكُوتَ السَّمَاوَاتِ.' },
      { num: 4, text: 'طُوبَى لِلْحَزَانَى، لأَنَّهُمْ يَتَعَزَّوْنَ.' },
      { num: 5, text: 'طُوبَى لِلْوُدَعَاءِ، لأَنَّهُمْ يَرِثُونَ الأَرْضَ.' },
      { num: 6, text: 'طُوبَى لِلْجِيَاعِ وَالْعِطَاشِ إِلَى الْبِرِّ، لأَنَّهُمْ يُشْبَعُونَ.' },
      { num: 7, text: 'طُوبَى لِلرُّحَمَاءِ، لأَنَّهُمْ يُرْحَمُونَ.' },
      { num: 8, text: 'طُوبَى لِلأَنْقِيَاءِ الْقَلْبِ، لأَنَّهُمْ يُعَايِنُونَ اللهَ.' },
      { num: 9, text: 'طُوبَى لِصَانِعِي السَّلاَمِ، لأَنَّهُمْ أَبْنَاءَ اللهِ يُدْعَوْنَ.' },
    ],
    m6: [
      { num: 9, text: 'فَصَلُّوا أَنْتُمْ هكَذَا: أَبَانَا الَّذِي فِي السَّمَاوَاتِ، لِيَتَقَدَّسِ اسْمُكَ.' },
      { num: 10, text: 'لِيَأْتِ مَلَكُوتُكَ. لِتَكُنْ مَشِيئَتُكَ كَمَا فِي السَّمَاءِ كَذلِكَ عَلَى الأَرْضِ.' },
      { num: 11, text: 'خُبْزَنَا كَفَافَنَا أَعْطِنَا الْيَوْمَ.' },
      { num: 12, text: 'وَاغْفِرْ لَنَا ذُنُوبَنَا كَمَا نَغْفِرُ نَحْنُ أَيْضًا لِلْمُذْنِبِينَ إِلَيْنَا.' },
      { num: 13, text: 'وَلاَ تُدْخِلْنَا فِي تَجْرِبَةٍ، لكِنْ نَجِّنَا مِنَ الشِّرِّيرِ. آمِينَ.' },
    ],
    j1: [
      { num: 1, text: 'فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ، وَكَانَ الْكَلِمَةُ اللهَ.' },
      { num: 4, text: 'فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ.' },
      { num: 5, text: 'وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ، وَالظُّلْمَةُ لَمْ تُدْرِكْهُ.' },
      { num: 12, text: 'وَأَمَّا كُلُّ الَّذِينَ قَبِلُوهُ فَأَعْطَاهُمْ سُلْطَانًا أَنْ يَصِيرُوا أَوْلاَدَ اللهِ، أَيِ الْمُؤْمِنُونَ بِاسْمِهِ.' },
    ],
    j3: [
      { num: 16, text: 'لأَنَّهُ هكَذَا أَحَبَّ اللهُ الْعَالَمَ حَتَّى بَذَلَ ابْنَهُ الْوَحِيدَ، لِكَيْ لاَ يَهْلِكَ كُلُّ مَنْ يُؤْمِنُ بِهِ، بَلْ تَكُونُ لَهُ الْحَيَاةُ الأَبَدِيَّةُ.' },
      { num: 17, text: 'لأَنَّهُ لَمْ يُرْسِلِ اللهُ ابْنَهُ إِلَى الْعَالَمِ لِيَدِينَ الْعَالَمَ، بَلْ لِيَخْلُصَ بِهِ الْعَالَمُ.' },
    ],
    p23: [
      { num: 1, text: 'اَلرَّبُّ رَاعِيَّ فَلاَ يُعْوِزُنِي شَيْءٌ.' },
      { num: 2, text: 'فِي مَرَاعٍ خُضْرٍ يُرْبِضُنِي. إِلَى مِيَاهِ الرَّاحَةِ يُورِدُنِي.' },
      { num: 3, text: 'يَرُدُّ نَفْسِي. يَهْدِينِي إِلَى سُبُلِ الْبِرِّ مِنْ أَجْلِ اسْمِهِ.' },
      { num: 4, text: 'أَيْضًا إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ لاَ أَخَافُ شَرًّا، لأَنَّكَ أَنْتَ مَعِي.' },
      { num: 6, text: 'إِنَّمَا خَيْرٌ وَرَحْمَةٌ يَتْبَعَانِنِي كُلَّ أَيَّامِ حَيَاتِي، وَأَسْكُنُ فِي بَيْتِ الرَّبِّ إِلَى مَدَى الأَيَّامِ.' },
    ],
    p91: [
      { num: 1, text: 'اَلسَّاكِنُ فِي سِتْرِ الْعَلِيِّ، فِي ظِلِّ الْقَدِيرِ يَبِيتُ.' },
      { num: 2, text: 'أَقُولُ لِلرَّبِّ: «مَلْجَإِي وَحِصْنِي. إِلهِي فَأَتَّكِلُ عَلَيْهِ».' },
      { num: 11, text: 'لأَنَّهُ يُوصِي مَلاَئِكَتَهُ بِكَ لِكَيْ يَحْفَظُوكَ فِي كُلِّ طُرُقِكَ.' },
    ],
    c13: [
      { num: 4, text: 'اَلْمَحَبَّةُ تَتَأَنَّى وَتَرْفُقُ. الْمَحَبَّةُ لاَ تَحْسِدُ. الْمَحَبَّةُ لاَ تَتَفَاخَرُ، وَلاَ تَنْتَفِخُ.' },
      { num: 7, text: 'وَتَحْتَمِلُ كُلَّ شَيْءٍ، وَتُصَدِّقُ كُلَّ شَيْءٍ، وَتَرْجُو كُلَّ شَيْءٍ، وَتَصْبِرُ عَلَى كُلِّ شَيْءٍ.' },
      { num: 13, text: 'أَمَّا الآنَ فَيَثْبُتُ: الإِيمَانُ وَالرَّجَاءُ وَالْمَحَبَّةُ، هذِهِ الثَّلاَثَةُ وَلكِنَّ أَعْظَمَهُنَّ الْمَحَبَّةُ.' },
    ],
    pr3: [
      { num: 5, text: 'تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ، وَعَلَى فَهْمِكَ لاَ تَعْتَمِدْ.' },
      { num: 6, text: 'فِي كُلِّ طُرُقِكَ اعْرِفْهُ، وَهُوَ يُقَوِّمُ سُبُلَكَ.' },
    ],
  }
);

export const BIBLE_BOOKS_BY_LANG: Record<string, BibleBook[]> = {
  tr: BIBLE_TR,
  en: BIBLE_EN,
  es: BIBLE_ES,
  pt: BIBLE_PT,
  fr: BIBLE_FR,
  it: BIBLE_IT,
  de: BIBLE_DE,
  ru: BIBLE_RU,
  el: BIBLE_EL,
  ro: BIBLE_RO,
  tl: BIBLE_TL,
  ar: BIBLE_AR,
};

export const BIBLE_BOOKS = BIBLE_EN;

export const DENOMINATION_PRAYERS_BY_LANG: Record<string, Record<string, PrayerItem[]>> = {
  tr: {
    Catholic: [
      { title: 'Selam Sana Meryem (Hail Mary)', text: 'Selam sana, lütufkar Meryem, Rab seninledir. Kadınlar arasında kutsalsın ve rahminin meyvesi İsa kutsaldır.', target: 50 },
      { title: 'Göklerdeki Babamız (Our Father)', text: 'Göklerdeki Babamız, adın kutsal kılınsın. Egemenliğin gelsin. Gökte olduğu gibi yeryüzünde de senin istediğin olsun.', target: 10 },
      { title: 'Peder, Oğul ve Kutsal Ruh’a (Glory Be)', text: 'Peder’e, Oğul’a ve Kutsal Ruh’a yücelik olsun. Başlangıçta olduğu gibi şimdi, her zaman ve ebediyen. Amin.', target: 10 },
      { title: 'Fatima Duası', text: 'Ey İsa’m, günahlarımızı bağışla, bizi cehennem ateşinden koru, bütün ruhları, özellikle merhametine en çok muhtaç olanları cennete götür.', target: 10 },
    ],
    Orthodox: [
      { title: 'İsa Duası (Komboskini)', text: 'Rab İsa Mesih, Tanrı’nın Oğlu, günahkar bana merhamet eyle.', target: 33 },
      { title: 'Trisagion (Üç Kere Kutsal)', text: 'Kutsal Tanrı, Kutsal Güçlü, Kutsal Ölümsüz, bize merhamet eyle.', target: 33 },
      { title: 'Tanrı Doğuran Meryem’e', text: 'Ey Tanrı Doğuran Bakire, sevin! Lütufkar Meryem, Rab seninledir.', target: 33 },
      { title: 'Göklerdeki Kral', text: 'Ey Göksel Kral, Tesellici, Gerçeğin Ruhu, her yerde hazır olan ve her şeyi dolduran, gel ve içimize yerleş.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voğormya (Rab Merhamet Eyle)', text: 'Der Voğormya, Der Voğormya, Der Voğormya (Rab merhamet eyle).', target: 33 },
      { title: 'Hayr Mer (Göklerdeki Babamız)', text: 'Hayr mer vor heryergins es, surp yeğitsi anun ko... (Göklerdeki Babamız, adın kutsal kılınsın).', target: 12 },
      { title: 'Kovya Yerusağem', text: 'Rab’bi yücelt ey Yeruşalim, Tanrı’nı öv ey Siyon. Çünkü kapılarının sürgülerini sağlamlaştırdı.', target: 33 },
    ],
    Syriac: [
      { title: 'Kadişat Aloho', text: 'Kadişat Aloho, Kadişat Hayiltono, Kadişat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’başmayo', text: 'Abun d’başmayo nethkadaș şmoh, tithe malkuthoh... (Göklerdeki Babamız, adın kutsal kılınsın).', target: 12 },
      { title: 'Şlom leĥ Maryam', text: 'Şlom leĥ Maryam malyath taybutho, Moran ameĥ... (Selam sana lütuf dolu Meryem).', target: 33 },
    ],
    Protestant: [
      { title: 'Günlük Şükür & Teslimiyet', text: 'Rab’bim, bugün verdiğin nefes, esenlik ve lütfun için sana şükrediyorum. Adımlarımı sözünle yönlendir.', target: 20 },
      { title: 'Göklerdeki Babamız', text: 'Göklerdeki Babamız, adın kutsal kılınsın. Egemenliğin gelsin. Bize bugün gündelik ekmeğimizi ver.', target: 10 },
      { title: 'Esenlik Duası (Filipililer 4:7)', text: 'Tanrı’nın her türlü kavrayışı aşan esenliği Mesih İsa aracılığıyla yüreklerinizi ve düşüncelerinizi koruyacaktır.', target: 20 },
    ],
  },
  en: {
    Catholic: [
      { title: 'Hail Mary', text: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.', target: 50 },
      { title: 'Our Father', text: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven.', target: 10 },
      { title: 'Glory Be', text: 'Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.', target: 10 },
      { title: 'Fatima Prayer', text: 'O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to Heaven, especially those in most need of Thy mercy.', target: 10 },
    ],
    Orthodox: [
      { title: 'Jesus Prayer (Komboskini)', text: 'Lord Jesus Christ, Son of God, have mercy on me, a sinner.', target: 33 },
      { title: 'Trisagion (Thrice-Holy)', text: 'Holy God, Holy Mighty, Holy Immortal, have mercy on us.', target: 33 },
      { title: 'Rejoice O Virgin Theotokos', text: 'O Virgin Theotokos, rejoice! Mary, full of grace, the Lord is with thee.', target: 33 },
      { title: 'O Heavenly King', text: 'O Heavenly King, the Comforter, the Spirit of Truth, who art everywhere present and fillest all things, come and abide in us.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Lord Have Mercy)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Lord have mercy).', target: 33 },
      { title: 'Hayr Mer (Our Father)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Our Father who art in heaven, hallowed be thy name).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Praise the Lord, O Jerusalem; praise thy God, O Zion. For He hath strengthened the bars of thy gates.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Our Father in heaven, hallowed be thy name).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Hail Mary, full of grace, the Lord is with thee).', target: 33 },
    ],
    Protestant: [
      { title: 'Daily Gratitude & Surrender', text: 'Lord, I thank You for the breath, peace, and grace You give today. Guide my steps by Your Word.', target: 20 },
      { title: 'The Lord’s Prayer', text: 'Our Father in heaven, hallowed be your name. Your kingdom come, your will be done, on earth as it is in heaven.', target: 10 },
      { title: 'Prayer of Peace (Philippians 4:7)', text: 'And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.', target: 20 },
    ],
  },
  es: {
    Catholic: [
      { title: 'Ave María', text: 'Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.', target: 50 },
      { title: 'Padre Nuestro', text: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.', target: 10 },
      { title: 'Gloria al Padre', text: 'Gloria al Padre y al Hijo y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.', target: 10 },
      { title: 'Oración de Fátima', text: 'Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.', target: 10 },
    ],
    Orthodox: [
      { title: 'Oración de Jesús (Komboskini)', text: 'Señor Jesucristo, Hijo de Dios, ten piedad de mí, pecador.', target: 33 },
      { title: 'Trisagio (Tres Veces Santo)', text: 'Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros.', target: 33 },
      { title: 'A la Madre de Dios', text: 'Virgen Madre de Dios, alégrate, María llena de gracia, el Señor es contigo.', target: 33 },
      { title: 'Rey Celestial', text: 'Rey Celestial, Consolador, Espíritu de la Verdad, que estás en todas partes y todo lo llenas, ven y mora en nosotros.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Señor Ten Piedad)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Señor ten piedad).', target: 33 },
      { title: 'Hayr Mer (Padre Nuestro)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Padre nuestro que estás en el cielo).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Alaba al Señor, Jerusalén; alaba a tu Dios, Sión. Porque fortaleció los cerrojos de tus puertas.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Padre nuestro que estás en el cielo).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Dios te salve María, llena de gracia).', target: 33 },
    ],
    Protestant: [
      { title: 'Gratitud y Entrega Diaria', text: 'Señor, te doy gracias por el aliento, la paz y la gracia de hoy. Guía mis pasos con Tu Palabra.', target: 20 },
      { title: 'Padre Nuestro', text: 'Padre nuestro que estás en los cielos, santificado sea tu nombre. Venga tu reino, hágase tu voluntad.', target: 10 },
      { title: 'Oración de Paz (Filipenses 4:7)', text: 'Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.', target: 20 },
    ],
  },
  pt: {
    Catholic: [
      { title: 'Ave Maria', text: 'Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus.', target: 50 },
      { title: 'Pai Nosso', text: 'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade assim na terra como no céu.', target: 10 },
      { title: 'Glória ao Pai', text: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.', target: 10 },
      { title: 'Oração de Fátima', text: 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.', target: 10 },
    ],
    Orthodox: [
      { title: 'Oração de Jesus (Komboskini)', text: 'Senhor Jesus Cristo, Filho de Deus, tende piedade de mim, pecador.', target: 33 },
      { title: 'Triságio (Três Vezes Santo)', text: 'Santo Deus, Santo Forte, Santo Imortal, tende piedade de nós.', target: 33 },
      { title: 'À Mãe de Deus', text: 'Ó Virgem Mãe de Deus, alegra-te! Maria, cheia de graça, o Senhor é contigo.', target: 33 },
      { title: 'Rei Celestial', text: 'Ó Rei Celestial, Consolador, Espírito da Verdade, presente em toda parte e que tudo preenches, vem e habita em nós.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Senhor Tende Piedade)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Senhor tende piedade).', target: 33 },
      { title: 'Hayr Mer (Pai Nosso)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Pai nosso que estais nos céus).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Louva ao Senhor, ó Jerusalém; louva ao teu Deus, ó Sião. Porque fortaleceu os ferrolhos das tuas portas.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Pai nosso que estais nos céus).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Ave Maria, cheia de graça).', target: 33 },
    ],
    Protestant: [
      { title: 'Gratidão e Entrega Diária', text: 'Senhor, agradeço pelo fôlego, paz e graça que me dás hoje. Guia meus passos pela Tua Palavra.', target: 20 },
      { title: 'Pai Nosso', text: 'Pai nosso que estás nos céus, santificado seja o teu nome. Venha o teu reino, seja feita a tua vontade.', target: 10 },
      { title: 'Oração de Paz (Filipenses 4:7)', text: 'E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.', target: 20 },
    ],
  },
  fr: {
    Catholic: [
      { title: 'Je vous salue Marie', text: 'Je vous salue Marie, pleine de grâce ; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni.', target: 50 },
      { title: 'Notre Père', text: 'Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel.', target: 10 },
      { title: 'Gloire au Père', text: 'Gloire au Père, et au Fils, et au Saint-Esprit, comme il était au commencement, maintenant et toujours, dans les siècles des siècles. Amen.', target: 10 },
      { title: 'Prière de Fatima', text: 'Ô mon Jésus, pardonnez-nous nos péchés, préservez-nous du feu de l’enfer et conduisez au ciel toutes les âmes, surtout celles qui ont le plus besoin de votre miséricorde.', target: 10 },
    ],
    Orthodox: [
      { title: 'Prière de Jésus (Komboskini)', text: 'Seigneur Jésus-Christ, Fils de Dieu, aie pitié de moi, pécheur.', target: 33 },
      { title: 'Trisagion (Trois Fois Saint)', text: 'Dieu Saint, Saint Fort, Saint Immortel, aie pitié de nous.', target: 33 },
      { title: 'À la Mère de Dieu', text: 'Vierge Mère de Dieu, réjouis-toi, Marie pleine de grâce, le Seigneur est avec toi.', target: 33 },
      { title: 'Roi Céleste', text: 'Roi Céleste, Consolateur, Esprit de Vérité, présent partout et remplissant tout, viens et demeure en nous.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Seigneur Prends Pitié)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Seigneur prends pitié).', target: 33 },
      { title: 'Hayr Mer (Notre Père)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Notre Père qui es aux cieux).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Célèbre l’Éternel, Jérusalem ! Loue ton Dieu, Sion ! Car il a affermit les barres de tes portes.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Notre Père qui es aux cieux).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Je vous salue Marie, pleine de grâce).', target: 33 },
    ],
    Protestant: [
      { title: 'Gratitude et Abandon Quotidien', text: 'Seigneur, merci pour le souffle, la paix et la grâce d’aujourd’hui. Guide mes pas par Ta Parole.', target: 20 },
      { title: 'Notre Père', text: 'Notre Père qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite.', target: 10 },
      { title: 'Prière de Paix (Philippiens 4:7)', text: 'Et la paix de Dieu, qui surpasse toute intelligence, gardera vos cœurs et vos pensées en Jésus-Christ.', target: 20 },
    ],
  },
  it: {
    Catholic: [
      { title: 'Ave Maria', text: 'Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù.', target: 50 },
      { title: 'Padre Nostro', text: 'Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra.', target: 10 },
      { title: 'Gloria al Padre', text: 'Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, e ora e sempre, nei secoli dei secoli. Amen.', target: 10 },
      { title: 'Preghiera di Fatima', text: 'Gesù mio, perdona le nostre colpe, preservaci dal fuoco dell’inferno, porta in cielo tutte le anime, specialmente le più bisognose della tua misericordia.', target: 10 },
    ],
    Orthodox: [
      { title: 'Preghiera di Gesù (Komboskini)', text: 'Signore Gesù Cristo, Figlio di Dio, abbi pietà di me, peccatore.', target: 33 },
      { title: 'Trisagio (Tre Volte Santo)', text: 'Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi.', target: 33 },
      { title: 'Alla Madre di Dio', text: 'Vergine Madre di Dio, rallegrati, o piena di grazia, Maria, il Signore è con te.', target: 33 },
      { title: 'Re Celeste', text: 'Re Celeste, Consolatore, Spirito di Verità, che sei presente ovunque e tutto riempi, vieni e dimora in noi.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Signore Pietà)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Signore pietà).', target: 33 },
      { title: 'Hayr Mer (Padre Nostro)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Padre nostro che sei nei cieli).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Glorifica il Signore, Gerusalemme, loda il tuo Dio, Sion, perché ha rinforzato le sbarre delle tue porte.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Padre nostro che sei nei cieli).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Ave Maria, piena di grazia).', target: 33 },
    ],
    Protestant: [
      { title: 'Gratitudine e Affidamento', text: 'Signore, ti ringrazio per il respiro, la pace e la grazia di oggi. Guida i miei passi con la Tua Parola.', target: 20 },
      { title: 'Padre Nostro', text: 'Padre nostro che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà.', target: 10 },
      { title: 'Preghiera di Pace (Filippesi 4:7)', text: 'E la pace di Dio, che supera ogni intelligenza, custodirà i vostri cuori e i vostri pensieri in Cristo Gesù.', target: 20 },
    ],
  },
  de: {
    Catholic: [
      { title: 'Gegrüßet seist du, Maria', text: 'Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus.', target: 50 },
      { title: 'Vaterunser', text: 'Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden.', target: 10 },
      { title: 'Ehre sei dem Vater', text: 'Ehre sei dem Vater und dem Sohn und dem Heiligen Geist, wie im Anfang, so auch jetzt und alle Zeit und in Ewigkeit. Amen.', target: 10 },
      { title: 'Fatima-Gebet', text: 'O mein Jesus, verzeih uns unsere Sünden, bewahre uns vor dem Feuer der Hölle, führe alle Seelen in den Himmel, besonders jene, die deiner Barmherzigkeit am meisten bedürfen.', target: 10 },
    ],
    Orthodox: [
      { title: 'Jesusgebet (Komboskini)', text: 'Herr Jesus Christus, Sohn Gottes, erbarme dich meiner, des Sünders.', target: 33 },
      { title: 'Trisagion (Dreimalheilig)', text: 'Heiliger Gott, Heiliger Starker, Heiliger Unsterblicher, erbarme dich unser.', target: 33 },
      { title: 'An die Gottesgebärerin', text: 'Gottesgebärerin, Jungfrau, freue dich, begnadete Maria, der Herr ist mit dir.', target: 33 },
      { title: 'Himmlischer König', text: 'Himmlischer König, Tröster, Geist der Wahrheit, der du überall bist und alles erfüllst, komm und nimm Wohnung in uns.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Herr erbarme dich)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Herr erbarme dich).', target: 33 },
      { title: 'Hayr Mer (Vaterunser)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Vater unser im Himmel).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Preise den Herrn, Jerusalem; lobe deinen Gott, Zion! Denn er hat die Riegel deiner Tore fest gemacht.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Vater unser im Himmel).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Gegrüßet seist du, Maria).', target: 33 },
    ],
    Protestant: [
      { title: 'Täglicher Dank & Hingabe', text: 'Herr, ich danke dir für Atem, Frieden und Gnade an diesem Tag. Leite meine Schritte durch dein Wort.', target: 20 },
      { title: 'Vaterunser', text: 'Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme, dein Wille geschehe.', target: 10 },
      { title: 'Friedensgebet (Philipper 4,7)', text: 'Und der Friede Gottes, der höher ist als alle Vernunft, bewahre eure Herzen und Sinne in Christus Jesus.', target: 20 },
    ],
  },
  ru: {
    Catholic: [
      { title: 'Радуйся, Мария', text: 'Радуйся, Мария, благодати полная! Господь с Тобою; благословенна Ты между жёнами, и благословен плод чрева Твоего Иисус.', target: 50 },
      { title: 'Отче наш', text: 'Отче наш, сущий на небесах! Да святится имя Твоё; да приидет Царствие Твоё; да будет воля Твоя и на земле, как на небе.', target: 10 },
      { title: 'Слава Отцу', text: 'Слава Отцу и Сыну и Святому Духу, и ныне и присно и во веки веков. Аминь.', target: 10 },
      { title: 'Фатимская молитва', text: 'О Иисус мой, прости нам грехи наши, избавь нас от огня адского, приведи в Рай все души, особенно те, которые более всего нуждаются в Твоём милосердии.', target: 10 },
    ],
    Orthodox: [
      { title: 'Иисусова молитва', text: 'Господи Иисусе Христе, Сыне Божий, помилуй мя грешнаго.', target: 33 },
      { title: 'Трисвятое', text: 'Святый Боже, Святый Крепкий, Святый Бессмертный, помилуй нас.', target: 33 },
      { title: 'Богородице Дево', text: 'Богородице Дево, радуйся, Благодатная Марие, Господь с Тобою.', target: 33 },
      { title: 'Царю Небесный', text: 'Царю Небесный, Утешителю, Душе истины, Иже везде сый и вся исполняяй, прииди и вселися в ны.', target: 12 },
    ],
    Armenian: [
      { title: 'Дер Вогормя (Господи, помилуй)', text: 'Дер Вогормя, Дер Вогормя, Дер Вогормя (Господи, помилуй).', target: 33 },
      { title: 'Айр Мер (Отче наш)', text: 'Айр мер вор еркинс эс, сурб егици анун ко... (Отче наш, сущий на небесах).', target: 12 },
      { title: 'Ковя Ерусагем', text: 'Хвали, Иерусалим, Господа; хвали, Сион, Бога твоего, ибо Он укрепил вереи врат твоих.', target: 33 },
    ],
    Syriac: [
      { title: 'Кадишат Алохо', text: 'Кадишат Алохо, Кадишат Хайилтоно, Кадишат Ломоюто д’эстлеб хлофайн этрахам алайн.', target: 33 },
      { title: 'Абун д’башмайо', text: 'Абун д’башмайо неткадаш шмох, тите малкутох... (Отче наш, сущий на небесах).', target: 12 },
      { title: 'Шлом лех Марьям', text: 'Шлом лех Марьям мальят тайбуто, Моран амех... (Радуйся, Мария, благодати полная).', target: 33 },
    ],
    Protestant: [
      { title: 'Ежедневная благодарность', text: 'Господь, благодарю Тебя за дыхание, мир и благодать сегодня. Направляй мои шаги Словом Твоим.', target: 20 },
      { title: 'Молитва Господня', text: 'Отче наш, сущий на небесах! Да святится имя Твоё; да приидет Царствие Твоё; да будет воля Твоя.', target: 10 },
      { title: 'Молитва о мире (Филиппийцам 4:7)', text: 'И мир Божий, который превыше всякого ума, соблюдёт сердца ваши и помышления ваши во Христе Иисусе.', target: 20 },
    ],
  },
  el: {
    Catholic: [
      { title: 'Χαίρε Μαρία', text: 'Χαίρε Μαρία, κεχαριτωμένη, ο Κύριος μετά Σου. Ευλογημένη Συ μεταξύ των γυναικών και ευλογημένος ο καρπός της κοιλίας Σου, ο Ιησούς.', target: 50 },
      { title: 'Πάτερ Ημών', text: 'Πάτερ ημών ο εν τοις ουρανοίς, αγιασθήτω το όνομά Σου, ελθέτω η βασιλεία Σου, γενηθήτω το θέλημά Σου ως εν ουρανώ και επί της γης.', target: 10 },
      { title: 'Δόξα Πατρί', text: 'Δόξα Πατρί και Υιώ και Αγίω Πνεύματι, και νυν και αεί και εις τους αιώνας των αιώνων. Αμήν.', target: 10 },
      { title: 'Προσευχή της Φάτιμα', text: 'Ω Ιησού μου, συγχώρεσε τις αμαρτίες μας, σώσε μας από το πυρ της κολάσεως και οδήγησε στον ουρανό όλες τις ψυχές.', target: 10 },
    ],
    Orthodox: [
      { title: 'Ευχή του Ιησού (Κομποσκοίνι)', text: 'Κύριε Ιησού Χριστέ, Υιέ του Θεού, ελέησόν με τον αμαρτωλόν.', target: 33 },
      { title: 'Τρισάγιον', text: 'Άγιος ο Θεός, Άγιος Ισχυρός, Άγιος Αθάνατος, ελέησον ημάς.', target: 33 },
      { title: 'Θεοτόκε Παρθένε', text: 'Θεοτόκε Παρθένε, χαίρε, κεχαριτωμένη Μαρία, ο Κύριος μετά Σού.', target: 33 },
      { title: 'Βασιλεύ Ουράνιε', text: 'Βασιλεύ ουράνιε, Παράκλητε, το Πνεύμα της αληθείας, ο πανταχού παρών και τα πάντα πληρών, ελθέ και σκήνωσον εν ημίν.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Κύριε ελέησον)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Κύριε ελέησον).', target: 33 },
      { title: 'Hayr Mer (Πάτερ ημών)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Πάτερ ημών ο εν τοις ουρανοίς).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Επαίνει, Ιερουσαλήμ, τον Κύριον, αίνει τον Θεόν σου, Σιών, ότι ενίσχυσε τους μοχλούς των πυλών σου.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Πάτερ ημών ο εν τοις ουρανοίς).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Χαίρε Μαρία, κεχαριτωμένη).', target: 33 },
    ],
    Protestant: [
      { title: 'Καθημερινή Ευγνωμοσύνη', text: 'Κύριε, σε ευχαριστώ για την πνοή, την ειρήνη και τη χάρη σήμερα. Καθοδήγησε τα βήματά μου στον Λόγο Σου.', target: 20 },
      { title: 'Κυριακή Προσευχή', text: 'Πάτερ ημών ο εν τοις ουρανοίς, αγιασθήτω το όνομά Σου, ελθέτω η βασιλεία Σου, γενηθήτω το θέλημά Σου.', target: 10 },
      { title: 'Προσευχή Ειρήνης (Φιλιππησίους 4:7)', text: 'Και η ειρήνη του Θεού η υπερέχουσα πάντα νουν θα φρουρήσει τις καρδιές σας και τα νοήματά σας εν Χριστώ Ιησού.', target: 20 },
    ],
  },
  ro: {
    Catholic: [
      { title: 'Bucură-te, Marie', text: 'Bucură-te, Marie, cea plină de har, Domnul este cu tine; binecuvântată ești tu între femei și binecuvântat este rodul trupului tău, Isus.', target: 50 },
      { title: 'Tatăl Nostru', text: 'Tatăl nostru, care ești în ceruri, sfințească-se numele Tău; vie împărăția Ta; facă-se voia Ta, precum în cer așa și pe pământ.', target: 10 },
      { title: 'Slavă Tatălui', text: 'Slavă Tatălui și Fiului și Sfântului Duh, precum era la început și acum și pururea și în vecii vecilor. Amin.', target: 10 },
      { title: 'Rugăciunea de la Fatima', text: 'O, Isuse al meu, iartă-ne păcatele, ferește-ne de focul iadului și du în cer toate sufletele, mai ales pe cele care au mai mare nevoie de mila Ta.', target: 10 },
    ],
    Orthodox: [
      { title: 'Rugăciunea lui Iisus', text: 'Doamne Iisuse Hristoase, Fiul lui Dumnezeu, miluiește-mă pe mine, păcătosul.', target: 33 },
      { title: 'Sfinte Dumnezeule (Trisaghion)', text: 'Sfinte Dumnezeule, Sfinte Tare, Sfinte Fără de Moarte, miluiește-ne pe noi.', target: 33 },
      { title: 'Născătoare de Dumnezeu', text: 'Născătoare de Dumnezeu, Fecioară, bucură-te! Ceea ce ești plină de har, Marie, Domnul este cu tine.', target: 33 },
      { title: 'Împărate Ceresc', text: 'Împărate ceresc, Mângâietorule, Duhul adevărului, Care pretutindenea ești și toate le plinești, vino și Te sălășluiește întru noi.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Doamne miluiește)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Doamne miluiește).', target: 33 },
      { title: 'Hayr Mer (Tatăl nostru)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Tatăl nostru care ești în ceruri).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Laudă, Ierusalime, pe Domnul, laudă pe Dumnezeul tău, Sioane, că a întărit stâlpii porților tale.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Tatăl nostru care ești în ceruri).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Bucură-te, Marie, cea plină de har).', target: 33 },
    ],
    Protestant: [
      { title: 'Recunoștință și Predare Zilnică', text: 'Doamne, Îți mulțumesc pentru suflarea, pacea și harul de astăzi. Călăuzește-mi pașii prin Cuvântul Tău.', target: 20 },
      { title: 'Tatăl Nostru', text: 'Tatăl nostru care ești în ceruri, sfințească-se Numele Tău, vie Împărăția Ta, facă-se voia Ta.', target: 10 },
      { title: 'Rugăciunea Păcii (Filipeni 4:7)', text: 'Și pacea lui Dumnezeu, care întrece orice pricepere, vă va păzi inimile și gândurile în Hristos Isus.', target: 20 },
    ],
  },
  tl: {
    Catholic: [
      { title: 'Aba Ginoong Maria', text: 'Aba Ginoong Maria, napupuno ka ng grasya, ang Panginoong Diyos ay sumasaiyo. Bukod kang pinagpala sa babaeng lahat at pinagpala naman ang iyong Anak na si Hesus.', target: 50 },
      { title: 'Ama Namin', text: 'Ama namin, sumasalangit Ka, sambahin ang ngalan Mo; mapasaamin ang kaharian Mo; sundin ang loob Mo dito sa lupa para nang sa langit.', target: 10 },
      { title: 'Luwalhati sa Ama', text: 'Luwalhati sa Ama, at sa Anak, at sa Espiritu Santo. Kapara noong una, ngayon at magpakailanman. Amen.', target: 10 },
      { title: 'Panalangin sa Fatima', text: 'O Hesus ko, patawarin Mo ang aming mga sala, iligtas Mo kami sa apoy ng impiyerno, at dalhin Mo sa langit ang lahat ng kaluluwa.', target: 10 },
    ],
    Orthodox: [
      { title: 'Panalangin ni Hesus', text: 'Panginoong Hesukristo, Anak ng Diyos, maawa Ka sa akin na makasalanan.', target: 33 },
      { title: 'Trisagion (Tatlong Ulit na Banal)', text: 'Banal na Diyos, Banal na Makapangyarihan, Banal na Walang Hanggan, maawa Ka sa amin.', target: 33 },
      { title: 'Sa Mahal na Birhen', text: 'O Birheng Ina ng Diyos, magalak ka! Maria, napupuno ka ng grasya, ang Panginoon ay sumasaiyo.', target: 33 },
      { title: 'Haring Makalangit', text: 'O Haring Makalangit, Mang-aaliw, Espiritu ng Katotohanan, na naroroon sa lahat ng dako at pumupuno sa lahat, halina at manahan sa amin.', target: 12 },
    ],
    Armenian: [
      { title: 'Der Voghormya (Panginoon Maawa Ka)', text: 'Der Voghormya, Der Voghormya, Der Voghormya (Panginoon maawa Ka).', target: 33 },
      { title: 'Hayr Mer (Ama Namin)', text: 'Hayr mer vor heryergins es, surp yeghitsi anun ko... (Ama namin, sumasalangit Ka).', target: 12 },
      { title: 'Kovya Yerusaghem', text: 'Purihin mo ang Panginoon, O Jerusalem; purihin mo ang iyong Diyos, O Sion. Sapagkat pinatibay Niya ang mga halang ng iyong mga pintuan.', target: 33 },
    ],
    Syriac: [
      { title: 'Qadishat Aloho', text: 'Qadishat Aloho, Qadishat Hayiltono, Qadishat Lomoyuto d’estleb hlofayn ethraham alayn.', target: 33 },
      { title: 'Abun d’bashmayo', text: 'Abun d’bashmayo nethqadash shmoh, tithe malkuthoh... (Ama namin, sumasalangit Ka).', target: 12 },
      { title: 'Shlom lekh Maryam', text: 'Shlom lekh Maryam malyath taybutho, Moran amekh... (Aba Ginoong Maria, napupuno ka ng grasya).', target: 33 },
    ],
    Protestant: [
      { title: 'Pasasalamat at Pagsuko sa Araw-araw', text: 'Panginoon, salamat sa hininga, kapayapaan, at biyaya ngayong araw. Patnubayan Mo ang aking mga hakbang sa Iyong Salita.', target: 20 },
      { title: 'Panalangin ng Panginoon', text: 'Ama naming nasa langit, sambahin nawa ang pangalan Mo. Dumating nawa ang kaharian Mo, sundin nawa ang loob Mo.', target: 10 },
      { title: 'Panalangin ng Kapayapaan (Filipos 4:7)', text: 'At ang kapayapaan ng Diyos, na hindi kayang unawain ng tao, ang siyang mag-iingat sa inyong puso at pag-iisip kay Cristo Jesus.', target: 20 },
    ],
  },
  ar: {
    Catholic: [
      { title: 'السلام الملائكي', text: 'السلام عليك يا مريم يا ممتلئة نعمة، الرب معك، مباركة أنت في النساء ومباركة ثمرة بطنك يسوع.', target: 50 },
      { title: 'أبانا الذي في السماوات', text: 'أبانا الذي في السماوات، ليتقدس اسمك، ليأت ملكوتك، لتكن مشيئتك كما في السماء كذلك على الأرض.', target: 10 },
      { title: 'المجد للآب', text: 'المجد للآب والابن والروح القدس، كما كان في البدء والآن وكل أوان وإلى دهر الداهرين. آمين.', target: 10 },
      { title: 'صلاة فاطيما', text: 'يا يسوع الحبيب، اغفر لنا خطايانا، نجنا من نار جهنم، وخذ إلى السماء جميع النفوس، وخاصة تلك التي هي بأمس الحاجة إلى رحمتك.', target: 10 },
    ],
    Orthodox: [
      { title: 'صلاة يسوع', text: 'أيها الرب يسوع المسيح ابن الله، ارحمني أنا الخاطئ.', target: 33 },
      { title: 'التقديسات الثلاث', text: 'قدوس الله، قدوس القوي، قدوس الذي لا يموت، ارحمنا.', target: 33 },
      { title: 'افرحي يا والدة الإله', text: 'افرحي يا والدة الإله العذراء، يا مريم الممتلئة نعمة، الرب معك.', target: 33 },
      { title: 'أيها الملك السماوي', text: 'أيها الملك السماوي، المعزي، روح الحق، الحاضر في كل مكان والمالئ الكل، هلم واسكن فينا.', target: 12 },
    ],
    Armenian: [
      { title: 'دير فوغورميا (يا رب ارحم)', text: 'دير فوغورميا، دير فوغورميا، دير فوغورميا (يا رب ارحم).', target: 33 },
      { title: 'هاير مير (أبانا الذي في السماوات)', text: 'هاير مير فور هيريركينس إس، سورب يغيتسي أنون كو... (أبانا الذي في السماوات).', target: 12 },
      { title: 'كوفيا يروساجيم', text: 'سبّحي الرب يا أورشليم، سبّحي إلهك يا صهيون، لأنه شدّد عوارض أبوابك.', target: 33 },
    ],
    Syriac: [
      { title: 'قديشات ألوهو', text: 'قديشات ألوهو، قديشات حيلتونو، قديشات لومويوتو دإصطلب حلوفين إثرحام علين.', target: 33 },
      { title: 'أبون دبشمايو', text: 'أبون دبشمايو نثقدش شموخ، تيثيه ملكوثوخ... (أبانا الذي في السماوات).', target: 12 },
      { title: 'شلوم ليخ مريم', text: 'شلوم ليخ مريم مليث طيبوثو، موران عميخ... (السلام عليك يا مريم يا ممتلئة نعمة).', target: 33 },
    ],
    Protestant: [
      { title: 'شكر وتسليم يومي', text: 'يا رب، أشكرك على نسمة الحياة والسلام والنعمة اليوم. اهدِ خطواتي بكلمتك.', target: 20 },
      { title: 'الصلاة الربانية', text: 'أبانا الذي في السماوات، ليتقدس اسمك، ليأت ملكوتك، لتكن مشيئتك.', target: 10 },
      { title: 'صلاة السلام (فيلبي ٤: ٧)', text: 'وسلام الله الذي يفوق كل عقل يحفظ قلوبكم وأفكاركم في المسيح يسوع.', target: 20 },
    ],
  },
};

export const DENOMINATION_PRAYERS = DENOMINATION_PRAYERS_BY_LANG.en;

export interface RadioStation {
  id: string;
  name: string;
  url: string;
}

// Ülke ve Dile Göre Çalışan Küresel + Yerel Hristiyan İlahi & Kutsal Müzik Radyoları
const GLOBAL_WORKING_RADIOS: RadioStation[] = [
  { id: 'g1', name: 'Cross Radio Worship & Hymns', url: 'https://usa19.fastcast4u.com:4055/stream' },
  { id: 'g2', name: 'Vatican Radio Sacred (Global)', url: 'https://radio.vaticannews.va/stream-en' },
  { id: 'g3', name: 'Asura Christian Hymns 96k', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  { id: 'g4', name: 'Peaceful Sacred & Chants', url: 'https://stream.radioparadise.com/mellow-128' },
];

export const RADIO_STATIONS_BY_LANG: Record<string, RadioStation[]> = {
  tr: [
    { id: 'tr1', name: 'Radyo Shema (Türkiye İlahiler)', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'tr2', name: 'Vatikan Radyosu Kutsal Müzik', url: 'https://radio.vaticannews.va/stream-en' },
    { id: 'tr3', name: 'Hristiyan İlahi & Dua Akışı', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
    { id: 'tr4', name: 'Gregorian & Meditasyon', url: 'https://stream.radioparadise.com/mellow-128' },
  ],
  en: GLOBAL_WORKING_RADIOS,
  es: [
    { id: 'es1', name: 'Radio Vaticano Español', url: 'https://radio.vaticannews.va/stream-es' },
    { id: 'es2', name: 'Alabanza y Adoración Cristiana', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'es3', name: 'Himnos y Música Sacra', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  ],
  pt: [
    { id: 'pt1', name: 'Rádio Vaticano Português', url: 'https://radio.vaticannews.va/stream-pt' },
    { id: 'pt2', name: 'Louvor e Adoração Cristã', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'pt3', name: 'Hinos Sacros e Paz', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  ],
  fr: [
    { id: 'fr1', name: 'Radio Vatican Français', url: 'https://radio.vaticannews.va/stream-fr' },
    { id: 'fr2', name: 'Louange & Chants Sacrés', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'fr3', name: 'Musique Sacrée & Paix', url: 'https://stream.radioparadise.com/mellow-128' },
  ],
  it: [
    { id: 'it1', name: 'Radio Vaticana Italia', url: 'https://radio.vaticannews.va/stream-it' },
    { id: 'it2', name: 'Canti Liturgici e Lode', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'it3', name: 'Musica Sacra Gregoriana', url: 'https://stream.radioparadise.com/mellow-128' },
  ],
  de: [
    { id: 'de1', name: 'Radio Vatikan Deutsch', url: 'https://radio.vaticannews.va/stream-de' },
    { id: 'de2', name: 'Christliche Lobpreis & Hymnen', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'de3', name: 'Geistliche Musik & Stille', url: 'https://stream.radioparadise.com/mellow-128' },
  ],
  ru: [
    { id: 'ru1', name: 'Радио Ватикана Русский', url: 'https://radio.vaticannews.va/stream-ru' },
    { id: 'ru2', name: 'Христианские Гимны и Песнопения', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'ru3', name: 'Духовная Музыка и Молитва', url: 'https://stream.radioparadise.com/mellow-128' },
  ],
  el: [
    { id: 'el1', name: 'Βυζαντινοί Ύμνοι & Ψαλμωδίες', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
    { id: 'el2', name: 'Ιερά Μουσική & Προσευχή', url: 'https://radio.vaticannews.va/stream-en' },
    { id: 'el3', name: 'Χριστιανικοί Ύμνοι', url: 'https://usa19.fastcast4u.com:4055/stream' },
  ],
  ro: [
    { id: 'ro1', name: 'Radio Vatican Română', url: 'https://radio.vaticannews.va/stream-ro' },
    { id: 'ro2', name: 'Imnuri și Muzică Sacră', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'ro3', name: 'Cântări Creștine', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  ],
  tl: [
    { id: 'tl1', name: 'Christian Worship & Papuri', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'tl2', name: 'Vatican Radio Sacred Music', url: 'https://radio.vaticannews.va/stream-en' },
    { id: 'tl3', name: 'Hymns & Praise Stream', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  ],
  ar: [
    { id: 'ar1', name: 'إذاعة الفاتيكان العربية', url: 'https://radio.vaticannews.va/stream-ar' },
    { id: 'ar2', name: 'ترانيم وتسابيح مسيحية', url: 'https://usa19.fastcast4u.com:4055/stream' },
    { id: 'ar3', name: 'موسيقى كنسية هادئة', url: 'https://a6.asurahosting.com:6640/radio.mp3' },
  ],
};

export const RADIO_STATIONS = GLOBAL_WORKING_RADIOS;

// 12 Dilin Tamamına Göre Dinamik Değişen Dua Duvarı & Mum Yakma Yorumları
export const INITIAL_CANDLES_BY_LANG: Record<string, CandleItem[]> = {
  tr: [
    { id: 'c1', author: 'Elena K. (Atina)', text: 'Ailemin sağlığı ve dünyadaki tüm hastaların şifası için dua ediyorum.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Yeni işimde bana bilgelik ve güç vermesi için Rab’be yakarıyorum.', count: 9 },
    { id: 'c3', author: 'Aram T. (İstanbul)', text: 'Yeryüzünde barış ve kardeşliğin hakim olması için bir mum yaktım.', count: 27 },
  ],
  en: [
    { id: 'c1', author: 'Elena K. (Athens)', text: 'Praying for my family’s health and healing for all the sick around the world.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Asking the Lord for wisdom, strength, and guidance in my new job.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'I lit a candle for peace, brotherhood, and mercy across the entire earth.', count: 27 },
  ],
  es: [
    { id: 'c1', author: 'Elena K. (Atenas)', text: 'Oro por la salud de mi familia y la sanación de todos los enfermos del mundo.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Pido al Señor sabiduría, fortaleza y guía en mi nuevo trabajo.', count: 9 },
    { id: 'c3', author: 'Aram T. (Estambul)', text: 'Encendí una vela para que reine la paz y la fraternidad en toda la tierra.', count: 27 },
  ],
  pt: [
    { id: 'c1', author: 'Elena K. (Atenas)', text: 'Oro pela saúde da minha família e pela cura de todos os enfermos no mundo.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madri)', text: 'Peço ao Senhor sabedoria, força e direção no meu novo trabalho.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istambul)', text: 'Acendi uma vela para que a paz e a fraternidade reinem em toda a terra.', count: 27 },
  ],
  fr: [
    { id: 'c1', author: 'Elena K. (Athènes)', text: 'Je prie pour la santé de ma famille et la guérison de tous les malades dans le monde.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Je demande au Seigneur sagesse, force et guidance dans mon nouvel emploi.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'J’ai allumé un cierge pour que la paix et la fraternité règnent sur toute la terre.', count: 27 },
  ],
  it: [
    { id: 'c1', author: 'Elena K. (Atene)', text: 'Prego per la salute della mia famiglia e la guarigione di tutti i malati nel mondo.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Chiedo al Signore sapienza, forza e guida nel mio nuovo lavoro.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'Ho acceso una candela affinché la pace e la fratellanza regnino su tutta la terra.', count: 27 },
  ],
  de: [
    { id: 'c1', author: 'Elena K. (Athen)', text: 'Ich bete für die Gesundheit meiner Familie und Heilung für alle Kranken auf der Welt.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Ich bitte den Herrn um Weisheit, Kraft und Führung in meiner neuen Arbeit.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'Ich habe eine Kerze angezündet, damit Frieden und Brüderlichkeit auf der ganzen Erde herrschen.', count: 27 },
  ],
  ru: [
    { id: 'c1', author: 'Елена К. (Афины)', text: 'Молюсь о здоровье моей семьи и об исцелении всех болящих во всём мире.', count: 14 },
    { id: 'c2', author: 'Карлос М. (Мадрид)', text: 'Прошу у Господа мудрости, сил и водительства на новой работе.', count: 9 },
    { id: 'c3', author: 'Арам Т. (Стамбул)', text: 'Я поставил свечу о том, чтобы на всей земле воцарились мир и братство.', count: 27 },
  ],
  el: [
    { id: 'c1', author: 'Έλενα Κ. (Αθήνα)', text: 'Προσεύχομαι για την υγεία της οικογένειάς μου και την ίαση όλων των ασθενών σε όλο τον κόσμο.', count: 14 },
    { id: 'c2', author: 'Κάρλος Μ. (Μαδρίτη)', text: 'Ζητώ από τον Κύριο σοφία, δύναμη και καθοδήγηση στη νέα μου εργασία.', count: 9 },
    { id: 'c3', author: 'Αράμ Τ. (Κωνσταντινούπολη)', text: 'Άναψα ένα κερί για να επικρατήσει ειρήνη και αδελφοσύνη σε όλη τη γη.', count: 27 },
  ],
  ro: [
    { id: 'c1', author: 'Elena K. (Atena)', text: 'Mă rog pentru sănătatea familiei mele și vindecarea tuturor bolnavilor din întreaga lume.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Îi cer Domnului înțelepciune, putere și călăuzire în noul meu loc de muncă.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'Am aprins o lumânare pentru ca pacea și frățietatea să domnească pe tot pământul.', count: 27 },
  ],
  tl: [
    { id: 'c1', author: 'Elena K. (Athens)', text: 'Ipinapanalangin ko ang kalusugan ng aking pamilya at ang kagalingan ng lahat ng maysakit sa mundo.', count: 14 },
    { id: 'c2', author: 'Carlos M. (Madrid)', text: 'Hinihiling ko sa Panginoon ang karunungan, lakas, at patnubay sa aking bagong trabaho.', count: 9 },
    { id: 'c3', author: 'Aram T. (Istanbul)', text: 'Nagsindi ako ng kandila upang maghari ang kapayapaan at kapatiran sa buong mundo.', count: 27 },
  ],
  ar: [
    { id: 'c1', author: 'إيلينا ك. (أثينا)', text: 'أصلي من أجل صحة عائلتي وشفاء جميع المرضى في العالم أجمع.', count: 14 },
    { id: 'c2', author: 'كارلوس م. (مدريد)', text: 'أطلب من الرب الحكمة والقوة والإرشاد في عملي الجديد.', count: 9 },
    { id: 'c3', author: 'آرام ت. (إسطنبول)', text: 'أضأت شمعة لكي يسود السلام والأخوة في كل أرجاء الأرض.', count: 27 },
  ],
};

export const INITIAL_CANDLES = INITIAL_CANDLES_BY_LANG.en;
// Telifsiz Doğrudan Ses Akışları (Wikimedia Commons / Public Domain Gerçek Yağmur & Katedral Orgu/Korosu)
export const AMBIENCE_STREAMS = {
  rain: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9e/Rain_thunder.ogg/Rain_thunder.ogg.mp3',
  organ: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Bach_-_Toccata_and_Fugue_in_D_minor%2C_BWV_565_%28organ%29.ogg/Bach_-_Toccata_and_Fugue_in_D_minor%2C_BWV_565_%28organ%29.ogg.mp3',
};