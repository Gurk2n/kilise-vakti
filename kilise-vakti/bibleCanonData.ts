export interface FullBibleBook {
    id: string;
    bookNum: number; // 1..66 standard, 67..76 deuterocanonical/orthodox
    apiSlug: string;
    chapters: number;
    testament: 'OT' | 'DC' | 'NT';
    canons: ('Catholic' | 'Orthodox' | 'Armenian' | 'Syriac' | 'Protestant')[];
    names: Record<string, string>;
  }
  
  const ALL_DENOMS: ('Catholic' | 'Orthodox' | 'Armenian' | 'Syriac' | 'Protestant')[] = [
    'Catholic', 'Orthodox', 'Armenian', 'Syriac', 'Protestant'
  ];
  const CATH_ORTH: ('Catholic' | 'Orthodox' | 'Armenian' | 'Syriac')[] = [
    'Catholic', 'Orthodox', 'Armenian', 'Syriac'
  ];
  const ORTH_ONLY: ('Orthodox' | 'Armenian' | 'Syriac')[] = [
    'Orthodox', 'Armenian', 'Syriac'
  ];
  
  export const FULL_BIBLE_CANON: FullBibleBook[] = [
    // ==================== ESKİ ANTLAŞMA (39 KİTAP) ====================
    { id: 'gen', bookNum: 1, apiSlug: 'Genesis', chapters: 50, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yaratılış', en: 'Genesis', es: 'Génesis', pt: 'Gênesis', fr: 'Genèse', it: 'Genesi', de: '1. Mose (Genesis)', ru: 'Бытие', el: 'Γένεσις', ro: 'Geneza', tl: 'Genesis', ar: 'التكوين' } },
    { id: 'exo', bookNum: 2, apiSlug: 'Exodus', chapters: 40, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Mısır’dan Çıkış', en: 'Exodus', es: 'Éxodo', pt: 'Êxodo', fr: 'Exode', it: 'Esodo', de: '2. Mose (Exodus)', ru: 'Исход', el: 'Έξοδος', ro: 'Exodul', tl: 'Exodo', ar: 'الخروج' } },
    { id: 'lev', bookNum: 3, apiSlug: 'Leviticus', chapters: 27, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Levililer', en: 'Leviticus', es: 'Levítico', pt: 'Levítico', fr: 'Lévitique', it: 'Levitico', de: '3. Mose (Levitikus)', ru: 'Левит', el: 'Λευιτικόν', ro: 'Leviticul', tl: 'Levitico', ar: 'اللاويين' } },
    { id: 'num', bookNum: 4, apiSlug: 'Numbers', chapters: 36, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Çölde Sayım', en: 'Numbers', es: 'Números', pt: 'Números', fr: 'Nombres', it: 'Numeri', de: '4. Mose (Numeri)', ru: 'Числа', el: 'Αριθμοί', ro: 'Numeri', tl: 'Mga Bilang', ar: 'العدد' } },
    { id: 'deu', bookNum: 5, apiSlug: 'Deuteronomy', chapters: 34, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yasa’nın Tekrarı', en: 'Deuteronomy', es: 'Deuteronomio', pt: 'Deuteronômio', fr: 'Deutéronome', it: 'Deuteronomio', de: '5. Mose (Deuteronomium)', ru: 'Второзаконие', el: 'Δευτερονόμιον', ro: 'Deuteronomul', tl: 'Deuteronomio', ar: 'التثنية' } },
    { id: 'jos', bookNum: 6, apiSlug: 'Joshua', chapters: 24, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yeşu', en: 'Joshua', es: 'Josué', pt: 'Josué', fr: 'Josué', it: 'Giosuè', de: 'Josua', ru: 'Иисус Навин', el: 'Ιησούς του Ναυή', ro: 'Iosua', tl: 'Josue', ar: 'يشوع' } },
    { id: 'jdg', bookNum: 7, apiSlug: 'Judges', chapters: 21, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Hakimler', en: 'Judges', es: 'Jueces', pt: 'Juízes', fr: 'Juges', it: 'Giudici', de: 'Richter', ru: 'Судьи', el: 'Κριταί', ro: 'Judecători', tl: 'Mga Hukom', ar: 'القضاة' } },
    { id: 'rut', bookNum: 8, apiSlug: 'Ruth', chapters: 4, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Rut', en: 'Ruth', es: 'Rut', pt: 'Rute', fr: 'Ruth', it: 'Rut', de: 'Rut', ru: 'Руфь', el: 'Ρουθ', ro: 'Rut', tl: 'Ruth', ar: 'راعوث' } },
    { id: '1sa', bookNum: 9, apiSlug: '1 Samuel', chapters: 31, testament: 'OT', canons: ALL_DENOMS, names: { tr: '1. Samuel', en: '1 Samuel', es: '1 Samuel', pt: '1 Samuel', fr: '1 Samuel', it: '1 Samuele', de: '1. Samuel', ru: '1 Царств', el: 'Α΄ Σαμουήλ', ro: '1 Samuel', tl: '1 Samuel', ar: 'صموئيل الأول' } },
    { id: '2sa', bookNum: 10, apiSlug: '2 Samuel', chapters: 24, testament: 'OT', canons: ALL_DENOMS, names: { tr: '2. Samuel', en: '2 Samuel', es: '2 Samuel', pt: '2 Samuel', fr: '2 Samuel', it: '2 Samuele', de: '2. Samuel', ru: '2 Царств', el: 'Β΄ Σαμουήλ', ro: '2 Samuel', tl: '2 Samuel', ar: 'صموئيل الثاني' } },
    { id: '1ki', bookNum: 11, apiSlug: '1 Kings', chapters: 22, testament: 'OT', canons: ALL_DENOMS, names: { tr: '1. Krallar', en: '1 Kings', es: '1 Reyes', pt: '1 Reis', fr: '1 Rois', it: '1 Re', de: '1. Könige', ru: '3 Царств', el: 'Α΄ Βασιλέων', ro: '1 Regi', tl: '1 Mga Hari', ar: 'الملوك الأول' } },
    { id: '2ki', bookNum: 12, apiSlug: '2 Kings', chapters: 25, testament: 'OT', canons: ALL_DENOMS, names: { tr: '2. Krallar', en: '2 Kings', es: '2 Reyes', pt: '2 Reis', fr: '2 Rois', it: '2 Re', de: '2. Könige', ru: '4 Царств', el: 'Β΄ Βασιλέων', ro: '2 Regi', tl: '2 Mga Hari', ar: 'الملوك الثاني' } },
    { id: '1ch', bookNum: 13, apiSlug: '1 Chronicles', chapters: 29, testament: 'OT', canons: ALL_DENOMS, names: { tr: '1. Tarihler', en: '1 Chronicles', es: '1 Crónicas', pt: '1 Crônicas', fr: '1 Chroniques', it: '1 Cronache', de: '1. Chronik', ru: '1 Паралипоменон', el: 'Α΄ Παραλειπομένων', ro: '1 Cronici', tl: '1 Cronica', ar: 'أخبار الأيام الأول' } },
    { id: '2ch', bookNum: 14, apiSlug: '2 Chronicles', chapters: 36, testament: 'OT', canons: ALL_DENOMS, names: { tr: '2. Tarihler', en: '2 Chronicles', es: '2 Crónicas', pt: '2 Crônicas', fr: '2 Chroniques', it: '2 Cronache', de: '2. Chronik', ru: '2 Паралипоменон', el: 'Β΄ Παραλειπομένων', ro: '2 Cronici', tl: '2 Cronica', ar: 'أخبار الأيام الثاني' } },
    { id: 'ezr', bookNum: 15, apiSlug: 'Ezra', chapters: 10, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Ezra', en: 'Ezra', es: 'Esdras', pt: 'Esdras', fr: 'Esdras', it: 'Esdra', de: 'Esra', ru: 'Ездра', el: 'Έσδρας', ro: 'Ezra', tl: 'Ezra', ar: 'عزرا' } },
    { id: 'neh', bookNum: 16, apiSlug: 'Nehemiah', chapters: 13, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Nehemya', en: 'Nehemiah', es: 'Nehemías', pt: 'Neemias', fr: 'Néhémie', it: 'Neemia', de: 'Nehemia', ru: 'Неемия', el: 'Νεεμίας', ro: 'Neemia', tl: 'Nehemias', ar: 'نحميا' } },
    { id: 'est', bookNum: 17, apiSlug: 'Esther', chapters: 10, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Ester', en: 'Esther', es: 'Ester', pt: 'Ester', fr: 'Esther', it: 'Ester', de: 'Ester', ru: 'Есфирь', el: 'Εσθήρ', ro: 'Estera', tl: 'Ester', ar: 'أستير' } },
    { id: 'job', bookNum: 18, apiSlug: 'Job', chapters: 42, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Eyüp', en: 'Job', es: 'Job', pt: 'Jó', fr: 'Job', it: 'Giobbe', de: 'Hiob', ru: 'Иов', el: 'Ιώβ', ro: 'Iov', tl: 'Job', ar: 'أيوب' } },
    { id: 'psa', bookNum: 19, apiSlug: 'Psalms', chapters: 150, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Mezmurlar', en: 'Psalms', es: 'Salmos', pt: 'Salmos', fr: 'Psaumes', it: 'Salmi', de: 'Psalmen', ru: 'Псалтирь', el: 'Ψαλμοί', ro: 'Psalmii', tl: 'Mga Awit', ar: 'المزامير' } },
    { id: 'pro', bookNum: 20, apiSlug: 'Proverbs', chapters: 31, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Süleyman’ın Özdeyişleri', en: 'Proverbs', es: 'Proverbios', pt: 'Provérbios', fr: 'Proverbes', it: 'Proverbi', de: 'Sprüche', ru: 'Притчи', el: 'Παροιμίαι', ro: 'Proverbele', tl: 'Mga Kawikaan', ar: 'الأمثال' } },
    { id: 'ecc', bookNum: 21, apiSlug: 'Ecclesiastes', chapters: 12, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Vaiz', en: 'Ecclesiastes', es: 'Eclesiastés', pt: 'Eclesiastes', fr: 'Ecclésiaste', it: 'Qoèlet', de: 'Prediger', ru: 'Екклесиаст', el: 'Εκκλησιαστής', ro: 'Eclesiastul', tl: 'Eclesiastes', ar: 'الجامعة' } },
    { id: 'sng', bookNum: 22, apiSlug: 'Song of Solomon', chapters: 8, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Ezgiler Ezgisi', en: 'Song of Solomon', es: 'Cantar de los Cantares', pt: 'Cânticos', fr: 'Cantique des Cantiques', it: 'Cantico dei Cantici', de: 'Hoheslied', ru: 'Песнь Песней', el: 'Άσμα Ασμάτων', ro: 'Cântarea Cântărilor', tl: 'Awit ni Solomon', ar: 'نشيد الأنشاد' } },
    { id: 'isa', bookNum: 23, apiSlug: 'Isaiah', chapters: 66, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yeşaya', en: 'Isaiah', es: 'Isaías', pt: 'Isaías', fr: 'Isaïe', it: 'Isaia', de: 'Jesaja', ru: 'Исаия', el: 'Ησαΐας', ro: 'Isaia', tl: 'Isaias', ar: 'إشعياء' } },
    { id: 'jer', bookNum: 24, apiSlug: 'Jeremiah', chapters: 52, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yeremya', en: 'Jeremiah', es: 'Jeremías', pt: 'Jeremias', fr: 'Jérémie', it: 'Geremia', de: 'Jeremia', ru: 'Иеремия', el: 'Ιερεμίας', ro: 'Ieremia', tl: 'Jeremias', ar: 'إرميا' } },
    { id: 'lam', bookNum: 25, apiSlug: 'Lamentations', chapters: 5, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Ağıtlar', en: 'Lamentations', es: 'Lamentaciones', pt: 'Lamentações', fr: 'Lamentations', it: 'Lamentazioni', de: 'Klagelieder', ru: 'Плач Иеремии', el: 'Θρήνοι', ro: 'Plângerile', tl: 'Mga Panaghoy', ar: 'مراثي إرميا' } },
    { id: 'ezk', bookNum: 26, apiSlug: 'Ezekiel', chapters: 48, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Hezekiel', en: 'Ezekiel', es: 'Ezequiel', pt: 'Ezequiel', fr: 'Ézéchiel', it: 'Ezechiele', de: 'Hesekiel', ru: 'Иезекииль', el: 'Ιεζεκιήλ', ro: 'Ezechiel', tl: 'Ezekiel', ar: 'حزقيال' } },
    { id: 'dan', bookNum: 27, apiSlug: 'Daniel', chapters: 12, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Daniel', en: 'Daniel', es: 'Daniel', pt: 'Daniel', fr: 'Daniel', it: 'Daniele', de: 'Daniel', ru: 'Даниил', el: 'Δανιήλ', ro: 'Daniel', tl: 'Daniel', ar: 'دانيال' } },
    { id: 'hos', bookNum: 28, apiSlug: 'Hosea', chapters: 14, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Hoşea', en: 'Hosea', es: 'Oseas', pt: 'Oséias', fr: 'Osée', it: 'Osea', de: 'Hosea', ru: 'Осия', el: 'Ωσηέ', ro: 'Osea', tl: 'Oseas', ar: 'هوشع' } },
    { id: 'jol', bookNum: 29, apiSlug: 'Joel', chapters: 3, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yoel', en: 'Joel', es: 'Joel', pt: 'Joel', fr: 'Joël', it: 'Gioele', de: 'Joel', ru: 'Иоиль', el: 'Ιωήλ', ro: 'Ioel', tl: 'Joel', ar: 'يوئيل' } },
    { id: 'amo', bookNum: 30, apiSlug: 'Amos', chapters: 9, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Amos', en: 'Amos', es: 'Amós', pt: 'Amós', fr: 'Amos', it: 'Amos', de: 'Amos', ru: 'Амос', el: 'Αμώς', ro: 'Amos', tl: 'Amos', ar: 'عاموس' } },
    { id: 'oba', bookNum: 31, apiSlug: 'Obadiah', chapters: 1, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Ovadya', en: 'Obadiah', es: 'Abdías', pt: 'Obadias', fr: 'Abdias', it: 'Abdia', de: 'Obadja', ru: 'Авдий', el: 'Αβδιού', ro: 'Obadia', tl: 'Obadias', ar: 'عوبديا' } },
    { id: 'jon', bookNum: 32, apiSlug: 'Jonah', chapters: 4, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Yunus', en: 'Jonah', es: 'Jonás', pt: 'Jonas', fr: 'Jonas', it: 'Giona', de: 'Jona', ru: 'Иона', el: 'Ιωνάς', ro: 'Iona', tl: 'Jonas', ar: 'يونان' } },
    { id: 'mic', bookNum: 33, apiSlug: 'Micah', chapters: 7, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Mika', en: 'Micah', es: 'Miqueas', pt: 'Miquéias', fr: 'Michée', it: 'Michea', de: 'Micha', ru: 'Михей', el: 'Μιχαίας', ro: 'Mica', tl: 'Mikas', ar: 'ميخا' } },
    { id: 'nam', bookNum: 34, apiSlug: 'Nahum', chapters: 3, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Nahum', en: 'Nahum', es: 'Nahúm', pt: 'Naum', fr: 'Nahum', it: 'Naum', de: 'Nahum', ru: 'Наум', el: 'Ναούμ', ro: 'Naum', tl: 'Nahum', ar: 'ناحوم' } },
    { id: 'hab', bookNum: 35, apiSlug: 'Habakkuk', chapters: 3, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Habakkuk', en: 'Habakkuk', es: 'Habacuc', pt: 'Habacuque', fr: 'Habacuc', it: 'Abacuc', de: 'Habakuk', ru: 'Аввакум', el: 'Αββακούμ', ro: 'Habacuc', tl: 'Habacuc', ar: 'حبقوق' } },
    { id: 'zep', bookNum: 36, apiSlug: 'Zephaniah', chapters: 3, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Sefanya', en: 'Zephaniah', es: 'Sofonías', pt: 'Sofonias', fr: 'Sophonie', it: 'Sofonia', de: 'Zefanja', ru: 'Софония', el: 'Σοφονίας', ro: 'Țefania', tl: 'Zefanias', ar: 'صفنيا' } },
    { id: 'hag', bookNum: 37, apiSlug: 'Haggai', chapters: 2, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Hagay', en: 'Haggai', es: 'Hageo', pt: 'Ageu', fr: 'Aggée', it: 'Aggeo', de: 'Haggai', ru: 'Аггей', el: 'Αγγαίος', ro: 'Hagai', tl: 'Hagai', ar: 'حجي' } },
    { id: 'zec', bookNum: 38, apiSlug: 'Zechariah', chapters: 14, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Zekeriya', en: 'Zechariah', es: 'Zacarías', pt: 'Zacarias', fr: 'Zacharie', it: 'Zaccaria', de: 'Sacharja', ru: 'Захария', el: 'Ζαχαρίας', ro: 'Zaharia', tl: 'Zacarias', ar: 'زكريا' } },
    { id: 'mal', bookNum: 39, apiSlug: 'Malachi', chapters: 4, testament: 'OT', canons: ALL_DENOMS, names: { tr: 'Malaki', en: 'Malachi', es: 'Malaquías', pt: 'Malaquias', fr: 'Malachie', it: 'Malachia', de: 'Maleachi', ru: 'Малахия', el: 'Μαλαχίας', ro: 'Maleahi', tl: 'Malakias', ar: 'ملاخي' } },
  
    // ==================== DEUTEROKANONİK / ORTODOKS KİTAPLAR (10 KİTAP) ====================
    { id: 'tob', bookNum: 67, apiSlug: 'Tobit', chapters: 14, testament: 'DC', canons: CATH_ORTH, names: { tr: 'Tobit', en: 'Tobit', es: 'Tobías', pt: 'Tobias', fr: 'Tobie', it: 'Tobia', de: 'Tobit', ru: 'Товит', el: 'Τωβίτ', ro: 'Tobit', tl: 'Tobit', ar: 'طوبيا' } },
    { id: 'jdt', bookNum: 68, apiSlug: 'Judith', chapters: 16, testament: 'DC', canons: CATH_ORTH, names: { tr: 'Yudit', en: 'Judith', es: 'Judit', pt: 'Judite', fr: 'Judith', it: 'Giuditta', de: 'Judit', ru: 'Иудифь', el: 'Ιουδίθ', ro: 'Iudita', tl: 'Judith', ar: 'يهوديت' } },
    { id: 'wis', bookNum: 69, apiSlug: 'Wisdom', chapters: 19, testament: 'DC', canons: CATH_ORTH, names: { tr: 'Bilgelik', en: 'Wisdom of Solomon', es: 'Sabiduría', pt: 'Sabedoria', fr: 'Sagesse', it: 'Sapienza', de: 'Weisheit', ru: 'Премудрость Соломона', el: 'Σοφία Σολομώντος', ro: 'Înțelepciunea lui Solomon', tl: 'Karunungan', ar: 'الحكمة' } },
    { id: 'sir', bookNum: 70, apiSlug: 'Sirach', chapters: 51, testament: 'DC', canons: CATH_ORTH, names: { tr: 'Sirak', en: 'Sirach (Ecclesiasticus)', es: 'Eclesiástico (Sirácides)', pt: 'Eclesiástico', fr: 'Siracide', it: 'Siracide', de: 'Jesus Sirach', ru: 'Сирах', el: 'Σοφία Σειράχ', ro: 'Înțelepciunea lui Isus Sirah', tl: 'Sirac', ar: 'يشوع بن سيراخ' } },
    { id: 'bar', bookNum: 71, apiSlug: 'Baruch', chapters: 6, testament: 'DC', canons: CATH_ORTH, names: { tr: 'Baruk', en: 'Baruch', es: 'Baruc', pt: 'Baruque', fr: 'Baruch', it: 'Baruc', de: 'Baruch', ru: 'Варух', el: 'Βαρούχ', ro: 'Baruh', tl: 'Baruc', ar: 'باروخ' } },
    { id: '1ma', bookNum: 72, apiSlug: '1 Maccabees', chapters: 16, testament: 'DC', canons: CATH_ORTH, names: { tr: '1. Makabeler', en: '1 Maccabees', es: '1 Macabeos', pt: '1 Macabeus', fr: '1 Maccabées', it: '1 Maccabei', de: '1. Makkabäer', ru: '1 Маккавейская', el: 'Α΄ Μακκαβαίων', ro: '1 Macabei', tl: '1 Macabeo', ar: 'المكابيين الأول' } },
    { id: '2ma', bookNum: 73, apiSlug: '2 Maccabees', chapters: 15, testament: 'DC', canons: CATH_ORTH, names: { tr: '2. Makabeler', en: '2 Maccabees', es: '2 Macabeos', pt: '2 Macabeus', fr: '2 Maccabées', it: '2 Maccabei', de: '2. Makkabäer', ru: '2 Маккавейская', el: 'Β΄ Μακκαβαίων', ro: '2 Macabei', tl: '2 Macabeo', ar: 'المكابيين الثاني' } },
    { id: '1es', bookNum: 74, apiSlug: '1 Esdras', chapters: 9, testament: 'DC', canons: ORTH_ONLY, names: { tr: '1. Esdras (Ortodoks)', en: '1 Esdras', es: '1 Esdras', pt: '1 Esdras', fr: '1 Esdras', it: '1 Esdra', de: '3. Esra', ru: '2 Ездры', el: 'Α΄ Έσδρας', ro: '3 Ezdra', tl: '1 Esdras', ar: 'عزرا الأول' } },
    { id: '3ma', bookNum: 75, apiSlug: '3 Maccabees', chapters: 7, testament: 'DC', canons: ORTH_ONLY, names: { tr: '3. Makabeler (Ortodoks)', en: '3 Maccabees', es: '3 Macabeos', pt: '3 Macabeus', fr: '3 Maccabées', it: '3 Maccabei', de: '3. Makkabäer', ru: '3 Маккавейская', el: 'Γ΄ Μακκαβαίων', ro: '3 Macabei', tl: '3 Macabeo', ar: 'المكابيين الثالث' } },
    { id: 'man', bookNum: 76, apiSlug: 'Prayer of Manasseh', chapters: 1, testament: 'DC', canons: ORTH_ONLY, names: { tr: 'Manaşşe’nin Duası', en: 'Prayer of Manasseh', es: 'Oración de Manasés', pt: 'Oração de Manassés', fr: 'Prière de Manassé', it: 'Preghiera di Manasse', de: 'Gebet Manasses', ru: 'Молитва Манассии', el: 'Προσευχή Μανασσή', ro: 'Rugăciunea lui Manase', tl: 'Panalangin ni Manases', ar: 'صلاة منسى' } },
  
    // ==================== YENİ ANTLAŞMA / İNCİL (27 KİTAP - TAMAMI) ====================
    { id: 'mat', bookNum: 40, apiSlug: 'Matthew', chapters: 28, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Matta (İncil)', en: 'Matthew', es: 'Mateo', pt: 'Mateus', fr: 'Matthieu', it: 'Matteo', de: 'Matthäus', ru: 'От Матфея', el: 'Κατά Ματθαίον', ro: 'Matei', tl: 'Mateo', ar: 'متى' } },
    { id: 'mrk', bookNum: 41, apiSlug: 'Mark', chapters: 16, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Markos (İncil)', en: 'Mark', es: 'Marcos', pt: 'Marcos', fr: 'Marc', it: 'Marco', de: 'Markus', ru: 'От Марка', el: 'Κατά Μάρκον', ro: 'Marcu', tl: 'Marcos', ar: 'مرقس' } },
    { id: 'luk', bookNum: 42, apiSlug: 'Luke', chapters: 24, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Luka (İncil)', en: 'Luke', es: 'Lucas', pt: 'Lucas', fr: 'Luc', it: 'Luca', de: 'Lukas', ru: 'От Луки', el: 'Κατά Λουκάν', ro: 'Luca', tl: 'Lucas', ar: 'لوقا' } },
    { id: 'jhn', bookNum: 43, apiSlug: 'John', chapters: 21, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Yuhanna (İncil)', en: 'John', es: 'Juan', pt: 'João', fr: 'Jean', it: 'Giovanni', de: 'Johannes', ru: 'От Иоанна', el: 'Κατά Ιωάννην', ro: 'Ioan', tl: 'Juan', ar: 'يوحنا' } },
    { id: 'act', bookNum: 44, apiSlug: 'Acts', chapters: 28, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Elçilerin İşleri', en: 'Acts', es: 'Hechos', pt: 'Atos', fr: 'Actes', it: 'Atti', de: 'Apostelgeschichte', ru: 'Деяния', el: 'Πράξεις Αποστόλων', ro: 'Faptele Apostolilor', tl: 'Mga Gawa', ar: 'أعمال الرسل' } },
    { id: 'rom', bookNum: 45, apiSlug: 'Romans', chapters: 16, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Romalılar', en: 'Romans', es: 'Romanos', pt: 'Romanos', fr: 'Romains', it: 'Romani', de: 'Römer', ru: 'К Римлянам', el: 'Προς Ρωμαίους', ro: 'Romani', tl: 'Mga Taga-Roma', ar: 'رومية' } },
    { id: '1co', bookNum: 46, apiSlug: '1 Corinthians', chapters: 16, testament: 'NT', canons: ALL_DENOMS, names: { tr: '1. Korintliler', en: '1 Corinthians', es: '1 Corintios', pt: '1 Coríntios', fr: '1 Corinthiens', it: '1 Corinzi', de: '1. Korinther', ru: '1 Коринфянам', el: 'Α΄ Κορινθίους', ro: '1 Corinteni', tl: '1 Corinto', ar: 'كورنثوس الأولى' } },
    { id: '2co', bookNum: 47, apiSlug: '2 Corinthians', chapters: 13, testament: 'NT', canons: ALL_DENOMS, names: { tr: '2. Korintliler', en: '2 Corinthians', es: '2 Corintios', pt: '2 Coríntios', fr: '2 Corinthiens', it: '2 Corinzi', de: '2. Korinther', ru: '2 Коринфянам', el: 'Β΄ Κορινθίους', ro: '2 Corinteni', tl: '2 Corinto', ar: 'كورنثوس الثانية' } },
    { id: 'gal', bookNum: 48, apiSlug: 'Galatians', chapters: 6, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Galatyalılar', en: 'Galatians', es: 'Gálatas', pt: 'Gálatas', fr: 'Galates', it: 'Galati', de: 'Galater', ru: 'К Галатам', el: 'Προς Γαλάτας', ro: 'Galateni', tl: 'Mga Taga-Galacia', ar: 'غلاطية' } },
    { id: 'eph', bookNum: 49, apiSlug: 'Ephesians', chapters: 6, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Efesliler', en: 'Ephesians', es: 'Efesios', pt: 'Efésios', fr: 'Éphésiens', it: 'Efesini', de: 'Epheser', ru: 'К Ефесянам', el: 'Προς Εφεσίους', ro: 'Efeseni', tl: 'Mga Taga-Efeso', ar: 'أفسس' } },
    { id: 'php', bookNum: 50, apiSlug: 'Philippians', chapters: 4, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Filipililer', en: 'Philippians', es: 'Filipenses', pt: 'Filipenses', fr: 'Philippiens', it: 'Filippesi', de: 'Philipper', ru: 'К Филиппийцам', el: 'Προς Φιλιππησίους', ro: 'Filipeni', tl: 'Mga Taga-Filipos', ar: 'فيلبي' } },
    { id: 'col', bookNum: 51, apiSlug: 'Colossians', chapters: 4, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Koloseliler', en: 'Colossians', es: 'Colosenses', pt: 'Colossenses', fr: 'Colossiens', it: 'Colossesi', de: 'Kolosser', ru: 'К Колоссянам', el: 'Προς Κολοσσαείς', ro: 'Coloseni', tl: 'Mga Taga-Colosas', ar: 'كولوسي' } },
    { id: '1th', bookNum: 52, apiSlug: '1 Thessalonians', chapters: 5, testament: 'NT', canons: ALL_DENOMS, names: { tr: '1. Selanikliler', en: '1 Thessalonians', es: '1 Tesalonicenses', pt: '1 Tessalonicenses', fr: '1 Thessaloniciens', it: '1 Tessalonicesi', de: '1. Thessalonicher', ru: '1 Фессалоникийцам', el: 'Α΄ Θεσσαλονικείς', ro: '1 Tesaloniceni', tl: '1 Tesalonica', ar: 'تسالونيكي الأولى' } },
    { id: '2th', bookNum: 53, apiSlug: '2 Thessalonians', chapters: 3, testament: 'NT', canons: ALL_DENOMS, names: { tr: '2. Selanikliler', en: '2 Thessalonians', es: '2 Tesalonicenses', pt: '2 Tessalonicenses', fr: '2 Thessaloniciens', it: '2 Tessalonicesi', de: '2. Thessalonicher', ru: '2 Фессалоникийцам', el: 'Β΄ Θεσσαλονικείς', ro: '2 Tesaloniceni', tl: '2 Tesalonica', ar: 'تسالونيكي الثانية' } },
    { id: '1ti', bookNum: 54, apiSlug: '1 Timothy', chapters: 6, testament: 'NT', canons: ALL_DENOMS, names: { tr: '1. Timoteos', en: '1 Timothy', es: '1 Timoteo', pt: '1 Timóteo', fr: '1 Timothée', it: '1 Timoteo', de: '1. Timotheus', ru: '1 Тимофею', el: 'Α΄ Τιμόθεον', ro: '1 Timotei', tl: '1 Timoteo', ar: 'تيموثاوس الأولى' } },
    { id: '2ti', bookNum: 55, apiSlug: '2 Timothy', chapters: 4, testament: 'NT', canons: ALL_DENOMS, names: { tr: '2. Timoteos', en: '2 Timothy', es: '2 Timoteo', pt: '2 Timóteo', fr: '2 Timothée', it: '2 Timoteo', de: '2. Timotheus', ru: '2 Тимофею', el: 'Β΄ Τιμόθεον', ro: '2 Timotei', tl: '2 Timoteo', ar: 'تيموثاوس الثانية' } },
    { id: 'tit', bookNum: 56, apiSlug: 'Titus', chapters: 3, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Titus', en: 'Titus', es: 'Tito', pt: 'Tito', fr: 'Tite', it: 'Tito', de: 'Titus', ru: 'К Титу', el: 'Προς Τίτον', ro: 'Tit', tl: 'Tito', ar: 'تيطس' } },
    { id: 'phm', bookNum: 57, apiSlug: 'Philemon', chapters: 1, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Filimon', en: 'Philemon', es: 'Filemón', pt: 'Filemom', fr: 'Philémon', it: 'Filemone', de: 'Philemon', ru: 'К Филимону', el: 'Προς Φιλήμονα', ro: 'Filimon', tl: 'Filemon', ar: 'فليمون' } },
    { id: 'heb', bookNum: 58, apiSlug: 'Hebrews', chapters: 13, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'İbraniler', en: 'Hebrews', es: 'Hebreos', pt: 'Hebreus', fr: 'Hébreux', it: 'Ebrei', de: 'Hebräer', ru: 'К Евреям', el: 'Προς Εβραίους', ro: 'Evrei', tl: 'Mga Hebreo', ar: 'العبرانيين' } },
    { id: 'jas', bookNum: 59, apiSlug: 'James', chapters: 5, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Yakup', en: 'James', es: 'Santiago', pt: 'Tiago', fr: 'Jacques', it: 'Giacomo', de: 'Jakobus', ru: 'Иакова', el: 'Ιακώβου', ro: 'Iacov', tl: 'Santiago', ar: 'يعقوب' } },
    { id: '1pe', bookNum: 60, apiSlug: '1 Peter', chapters: 5, testament: 'NT', canons: ALL_DENOMS, names: { tr: '1. Petrus', en: '1 Peter', es: '1 Pedro', pt: '1 Pedro', fr: '1 Pierre', it: '1 Pietro', de: '1. Petrus', ru: '1 Петра', el: 'Α΄ Πέτρου', ro: '1 Petru', tl: '1 Pedro', ar: 'بطرس الأولى' } },
    { id: '2pe', bookNum: 61, apiSlug: '2 Peter', chapters: 3, testament: 'NT', canons: ALL_DENOMS, names: { tr: '2. Petrus', en: '2 Peter', es: '2 Pedro', pt: '2 Pedro', fr: '2 Pierre', it: '2 Pietro', de: '2. Petrus', ru: '2 Петра', el: 'Β΄ Πέτρου', ro: '2 Petru', tl: '2 Pedro', ar: 'بطرس الثانية' } },
    { id: '1jn', bookNum: 62, apiSlug: '1 John', chapters: 5, testament: 'NT', canons: ALL_DENOMS, names: { tr: '1. Yuhanna', en: '1 John', es: '1 Juan', pt: '1 João', fr: '1 Jean', it: '1 Giovanni', de: '1. Johannes', ru: '1 Иоанна', el: 'Α΄ Ιωάννου', ro: '1 Ioan', tl: '1 Juan', ar: 'يوحنا الأولى' } },
    { id: '2jn', bookNum: 63, apiSlug: '2 John', chapters: 1, testament: 'NT', canons: ALL_DENOMS, names: { tr: '2. Yuhanna', en: '2 John', es: '2 Juan', pt: '2 João', fr: '2 Jean', it: '2 Giovanni', de: '2. Johannes', ru: '2 Иоанна', el: 'Β΄ Ιωάννου', ro: '2 Ioan', tl: '2 Juan', ar: 'يوحنا الثانية' } },
    { id: '3jn', bookNum: 64, apiSlug: '3 John', chapters: 1, testament: 'NT', canons: ALL_DENOMS, names: { tr: '3. Yuhanna', en: '3 John', es: '3 Juan', pt: '3 João', fr: '3 Jean', it: '3 Giovanni', de: '3. Johannes', ru: '3 Иоанна', el: 'Γ΄ Ιωάννου', ro: '3 Ioan', tl: '3 Juan', ar: 'يوحنا الثالثة' } },
    { id: 'jud', bookNum: 65, apiSlug: 'Jude', chapters: 1, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Yahuda', en: 'Jude', es: 'Judas', pt: 'Judas', fr: 'Jude', it: 'Giuda', de: 'Judas', ru: 'Иуды', el: 'Ιούδα', ro: 'Iuda', tl: 'Judas', ar: 'يهوذا' } },
    { id: 'rev', bookNum: 66, apiSlug: 'Revelation', chapters: 22, testament: 'NT', canons: ALL_DENOMS, names: { tr: 'Vahiy (Esinleme)', en: 'Revelation', es: 'Apocalipsis', pt: 'Apocalipse', fr: 'Apocalypse', it: 'Apocalisse', de: 'Offenbarung', ru: 'Откровение', el: 'Αποκάλυψις Ιωάννου', ro: 'Apocalipsa', tl: 'Pahayag', ar: 'الرؤيا' } },
  ];
  
  export const GETBIBLE_LANG_MAP: Record<string, string> = {
    tr: 'turkish',
    en: 'kjv',
    es: 'rv1909',
    pt: 'almeida',
    fr: 'ls1910',
    it: 'riveduta',
    de: 'luther1912',
    ru: 'synodal',
    el: 'textusreceptus',
    ro: 'cornilescu',
    tl: 'tagalog',
    ar: 'arabicsv',
  };
  
  // Yüksek Kaliteli Tek Kaynaklı Ortam Sesleri (Kesintisiz Uzun Dinleme)
  export const HIGH_QUALITY_AMBIENCE = {
    // 1. Saf Yağmur Sesi (Doğrulanmış, kesintisiz döngü)
    rain: 'https://actions.google.com/sounds/v1/weather/light_rain.ogg',
    // 2. Gerçek Katedral Borulu Orgu (OrganLive 320 kbps HTTPS MP3 - 7/24 Kesintisiz Uzun Katedral Orgu)
    organ: 'https://play.organlive.com:7010/320',
  };
  
  // ============================================================================
  // LİTÜRJİK TAKVİM & GÜNÜN AZİZİ (SAINT OF THE DAY)
  // ============================================================================
  export interface DailySaintItem {
    name: Record<string, string>;
    feast: Record<string, string>;
    prayer: Record<string, string>;
  }
  
  const DAILY_SAINTS_POOL: DailySaintItem[] = [
    {
      name: { tr: 'Aziz Nikolaos (Myra Piskoposu)', en: 'Saint Nicholas of Myra', es: 'San Nicolás de Bari', pt: 'São Nicolau', fr: 'Saint Nicolas', it: 'San Nicola di Bari', de: 'Heiliger Nikolaus', ru: 'Святитель Николай Чудотворец', el: 'Άγιος Νικόλαος', ro: 'Sfântul Nicolae', tl: 'San Nicolas', ar: 'القديس نيقولاوس' },
      feast: { tr: 'Merhamet, Denizciler ve Çocukların Koruyucusu', en: 'Patron of Mercy, Sailors & Children', es: 'Patrono de la Misericordia', pt: 'Padroeiro da Misericórdia', fr: 'Patron de la Miséricorde', it: 'Patrono della Misericordia', de: 'Patron der Barmherzigkeit', ru: 'Покровитель милосердия', el: 'Προστάτης του ελέους', ro: 'Ocrotitorul milosteniei', tl: 'Patron ng Awa', ar: 'شفيع الرحمة' },
      prayer: { tr: 'Ya Rab, Aziz Nikolaos’un merhameti gibi yüreğimizi ihtiyaç sahiplerine aç ve bizi fırtınalardan koru. Amin.', en: 'Lord, open our hearts to those in need like Saint Nicholas and guard us through every storm. Amen.' },
    },
    {
      name: { tr: 'Aziz Pavlus (Tarsuslu Elçi)', en: 'Saint Paul the Apostle', es: 'San Pablo Apóstol', pt: 'São Paulo Apóstolo', fr: 'Saint Paul Apôtre', it: 'San Paolo Apostolo', de: 'Heiliger Paulus', ru: 'Апостол Павел', el: 'Απόστολος Παύλος', ro: 'Sfântul Apostol Pavel', tl: 'San Pablo', ar: 'القديس بولس الرسول' },
      feast: { tr: 'Ulusların Elçisi ve İman Tanığı', en: 'Apostle to the Nations', es: 'Apóstol de las Naciones', pt: 'Apóstolo das Nações', fr: 'Apôtre des Nations', it: 'Apostolo delle Genti', de: 'Völkerapostel', ru: 'Апостол языков', el: 'Απόστολος των Εθνών', ro: 'Apostolul Neamurilor', tl: 'Apostol ng mga Bansa', ar: 'رسول الأمم' },
      prayer: { tr: 'Ya Rab, bize Aziz Pavlus’un cesaretini, sabrını ve sarsılmaz sevgisini bağışla. Amin.', en: 'Lord, grant us the courage, endurance, and steadfast love of Saint Paul. Amen.' },
    },
    {
      name: { tr: 'Aziz Yuhanna (Sevgili Öğrenci)', en: 'Saint John the Evangelist', es: 'San Juan Evangelista', pt: 'São João Evangelista', fr: 'Saint Jean l’Évangéliste', it: 'San Giovanni Evangelista', de: 'Heiliger Johannes', ru: 'Апостол Иоанн Богослов', el: 'Άγιος Ιωάννης ο Θεολόγος', ro: 'Sfântul Ioan Evanghelistul', tl: 'San Juan', ar: 'القديس يوحنا الحبيب' },
      feast: { tr: 'Sevgi ve Işık Müjdecisi', en: 'Evangelist of Love & Light', es: 'Evangelista del Amor', pt: 'Evangelista do Amor', fr: 'Évangéliste de l’Amour', it: 'Evangelista dell’Amore', de: 'Evangelist der Liebe', ru: 'Евангелист Любви', el: 'Ευαγγελιστής της Αγάπης', ro: 'Evanghelistul Iubirii', tl: 'Ebanghelista ng Pag-ibig', ar: 'إنجيلي المحبة' },
      prayer: { tr: 'Işığın ve sevginin kaynağı olan Tanrım, bizi karanlıktan koru ve birbirimizi yürekten sevmeyi öğret. Amin.', en: 'God of light and love, guard us from darkness and teach us to love one another sincerely. Amen.' },
    },
    {
      name: { tr: 'Aziz Georgios (Aya Yorgi)', en: 'Saint George the Great Martyr', es: 'San Jorge', pt: 'São Jorge', fr: 'Saint Georges', it: 'San Giorgio', de: 'Heiliger Georg', ru: 'Великомученик Георгий Победоносец', el: 'Άγιος Γεώργιος', ro: 'Sfântul Gheorghe', tl: 'San Jorge', ar: 'القديس مار جرجس' },
      feast: { tr: 'Cesaret ve İman Direnci', en: 'Witness of Courage & Faith', es: 'Testigo de Valentía', pt: 'Testemunha de Coragem', fr: 'Témoin de Courage', it: 'Testimone di Coraggio', de: 'Zeuge des Mutes', ru: 'Образец мужества', el: 'Μάρτυρας ανδρείας', ro: 'Mărturisitor al curajului', tl: 'Saksi ng Katapangan', ar: 'شهيد الشجاعة' },
      prayer: { tr: 'Ya Rab, zorluklar karşısında bize metanet ver; doğruluk ve iman yolundan bizi ayırma. Amin.', en: 'Lord, give us strength in trials and keep us steadfast on the path of truth and faith. Amen.' },
    },
    {
      name: { tr: 'Assisili Aziz Fransuva', en: 'Saint Francis of Assisi', es: 'San Francisco de Asís', pt: 'São Francisco de Assis', fr: 'Saint François d’Assise', it: 'San Francesco d’Assisi', de: 'Heiliger Franz von Assisi', ru: 'Святой Франциск Ассизский', el: 'Άγιος Φραγκίσκος της Ασίζης', ro: 'Sfântul Francisc din Assisi', tl: 'San Francisco ng Assisi', ar: 'القديس فرنسيس الأسيزي' },
      feast: { tr: 'Barış, Alçakgönüllülük ve Yaratılış', en: 'Patron of Peace & Creation', es: 'Patrono de la Paz', pt: 'Padroeiro da Paz', fr: 'Patron de la Paix', it: 'Patrono della Pace', de: 'Patron des Friedens', ru: 'Покровитель мира', el: 'Προστάτης της Ειρήνης', ro: 'Ocrotitorul păcii', tl: 'Patron ng Kapayapaan', ar: 'شفيع السلام' },
      prayer: { tr: 'Ya Rab, beni barışının bir aracı kıl; nefretin olduğu yere sevgi, kırgınlığın olduğu yere bağışlama götüreyim. Amin.', en: 'Lord, make me an instrument of Your peace; where there is hatred, let me sow love. Amen.' },
    },
    {
      name: { tr: 'Aziz Petrus (Elçilerin Başı)', en: 'Saint Peter the Apostle', es: 'San Pedro Apóstol', pt: 'São Pedro Apóstolo', fr: 'Saint Pierre Apôtre', it: 'San Pietro Apostolo', de: 'Heiliger Petrus', ru: 'Апостол Пётр', el: 'Απόστολος Πέτρος', ro: 'Sfântul Apostol Petru', tl: 'San Pedro', ar: 'القديس بطرس الرسول' },
      feast: { tr: 'İman Kayası ve Bağışlanma', en: 'Rock of Faith & Forgiveness', es: 'Roca de la Fe', pt: 'Rocha da Fé', fr: 'Roc de la Foi', it: 'Roccia della Fede', de: 'Fels des Glaubens', ru: 'Камень веры', el: 'Πέτρα της Πίστεως', ro: 'Stânca credinței', tl: 'Bato ng Pananampalataya', ar: 'صخرة الإيمان' },
      prayer: { tr: 'Ya Rab, tökezlediğimizde elimizi tut, imanımızı kaya gibi sağlamlaştır. Amin.', en: 'Lord, lift us when we falter and make our faith firm as a rock. Amen.' },
    },
    {
      name: { tr: 'Aziz Efrem (Süryani Kilise Babası)', en: 'Saint Ephrem the Syrian', es: 'San Efrén de Siria', pt: 'Santo Efrém da Síria', fr: 'Saint Éphrem le Syrien', it: 'Sant’Efrem il Siro', de: 'Heiliger Ephräm der Syrer', ru: 'Преподобный Ефрем Сирин', el: 'Όσιος Εφραίμ ο Σύρος', ro: 'Sfântul Efrem Sirul', tl: 'San Efren', ar: 'القديس مار أفرام السرياني' },
      feast: { tr: 'Kutsal Ruh’un Liri ve İlahi Şairi', en: 'Harp of the Holy Spirit', es: 'Arpa del Espíritu Santo', pt: 'Harpa do Espírito Santo', fr: 'Harpe du Saint-Esprit', it: 'Arpa dello Spirito Santo', de: 'Harfe des Heiligen Geistes', ru: 'Арфа Святого Духа', el: 'Κιθάρα του Αγίου Πνεύματος', ro: 'Harpa Duhului Sfânt', tl: 'Alpa ng Espiritu Santo', ar: 'قيثارة الروح القدس' },
      prayer: { tr: 'Ya Rab, dilimize hikmet, kalbimize alçakgönüllülük ve sabır ruhunu bahşet. Amin.', en: 'Lord, grant wisdom to our lips and the spirit of humility and patience to our hearts. Amen.' },
    },
  ];
  
  function getLocalDayIndex(dateObj: Date = new Date()): number {
    // Kullanıcının bulunduğu ülkenin yerel saatine göre (00:00) gün numarası
    const startOfYear = new Date(dateObj.getFullYear(), 0, 1);
    const localToday = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    return Math.floor((localToday.getTime() - startOfYear.getTime()) / 86400000);
  }
  
  export function getDailySaint(dateObj: Date = new Date()): DailySaintItem {
    const dayIdx = getLocalDayIndex(dateObj);
    return DAILY_SAINTS_POOL[Math.abs(dayIdx) % DAILY_SAINTS_POOL.length];
  }
  
  // ============================================================================
  // GÜNLÜK AYETLER HAVUZU (12 DİLDE — YEREL SAATE GÖRE HER GÜN 00:00'DA YENİLENİR)
  // ============================================================================
  export const DAILY_VERSES_POOL: Record<string, string>[] = [
    {
      tr: '“Rab çobanımdır, eksiğim olmaz.” — Mezmur 23:1',
      en: '“The Lord is my shepherd; I shall not want.” — Psalm 23:1',
      es: '“El Señor es mi pastor, nada me faltará.” — Salmo 23:1',
      pt: '“O Senhor é o meu pastor; nada me faltará.” — Salmo 23:1',
      fr: '“L’Éternel est mon berger : je ne manquerai de rien.” — Psaume 23:1',
      it: '“Il Signore è il mio pastore: non manco di nulla.” — Salmo 23:1',
      de: '“Der Herr ist mein Hirte, mir wird nichts mangeln.” — Psalm 23:1',
      ru: '«Господь — Пастырь мой; я ни в чём не буду нуждаться.» — Псалом 22:1',
      el: '«Κύριος ποιμαίνει με, και ουδέν με υστερήσει.» — Ψαλμός 22:1',
      ro: '„Domnul este Păstorul meu: nu voi duce lipsă de nimic.” — Psalmul 23:1',
      tl: '“Ang Panginoon ang aking pastol; hindi ako magkukulang.” — Awit 23:1',
      ar: '«الرَّبُّ رَاعِيَّ فَلَا يُعْوِزُنِي شَيْءٌ.» — مزمور ٢٣:١',
    },
    {
      tr: '“Size esenlik bırakıyorum, size kendi esenliğimi veriyorum. Yüreğiniz sıkılmasın ve korkmasın.” — Yuhanna 14:27',
      en: '“Peace I leave with you; my peace I give you. Do not let your hearts be troubled.” — John 14:27',
      es: '“La paz les dejo, mi paz les doy. No se turbe su corazón.” — Juan 14:27',
      pt: '“Deixo-lhes a paz; a minha paz lhes dou. Não se perturbe o seu coração.” — João 14:27',
      fr: '“Je vous laisse la paix, je vous donne ma paix. Que votre cœur ne se trouble point.” — Jean 14:27',
      it: '“Vi lascio la pace, vi do la mia pace. Non sia turbato il vostro cuore.” — Giovanni 14:27',
      de: '“Frieden lasse ich euch, meinen Frieden gebe ich euch. Euer Herz erschrecke nicht.” — Johannes 14:27',
      ru: '«Мир оставляю вам, мир Мой даю вам. Да не смущается сердце ваше.» — Иоанна 14:27',
      el: '«Ειρήνην αφίημι υμίν, ειρήνην την εμήν δίδωμι υμίν.» — Ιωάννης 14:27',
      ro: '„Vă las pacea, vă dau pacea Mea. Să nu vi se tulbure inima.” — Ioan 14:27',
      tl: '“Kapayapaan ang iniiwan ko sa inyo; ang aking kapayapaan ay ibinibigay ko sa inyo.” — Juan 14:27',
      ar: '«سَلَامًا أَتْرُكُ لَكُمْ. سَلَامِي أُعْطِيكُمْ. لَا تَضْطَرِبْ قُلُوبُكُمْ.» — يوحنا ١٤:٢٧',
    },
    {
      tr: '“Beni güçlendirenin aracılığıyla her şeyi yapabilirim.” — Filipililer 4:13',
      en: '“I can do all things through Christ who strengthens me.” — Philippians 4:13',
      es: '“Todo lo puedo en Cristo que me fortalece.” — Filipenses 4:13',
      pt: '“Tudo posso naquele que me fortalece.” — Filipenses 4:13',
      fr: '“Je puis tout par celui qui me fortifie.” — Philippiens 4:13',
      it: '“Tutto posso in colui che mi dà la forza.” — Filippesi 4:13',
      de: '“Ich vermag alles durch den, der mich mächtig macht.” — Philipper 4:13',
      ru: '«Всё могу в укрепляющем меня Иисусе Христе.» — Филиппийцам 4:13',
      el: '«Πάντα ισχύω εν τω ενδυναμούντί με Χριστώ.» — Φιλιππησίους 4:13',
      ro: '„Pot totul în Hristos, care mă întărește.” — Filipeni 4:13',
      tl: '“Ang lahat ng mga bagay ay aking magagawa sa pamamagitan niya na nagpapalakas sa akin.” — Filipos 4:13',
      ar: '«أَسْتَطِيعُ كُلَّ شَيْءٍ فِي الْمَسِيحِ الَّذِي يُقَوِّينِي.» — فيلبي ٤:١٣',
    },
    {
      tr: '“Korkma, çünkü ben seninleyim; yılma, çünkü Tanrın benim.” — Yeşaya 41:10',
      en: '“Fear not, for I am with you; be not dismayed, for I am your God.” — Isaiah 41:10',
      es: '“No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.” — Isaías 41:10',
      pt: '“Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus.” — Isaías 41:10',
      fr: '“Ne crains rien, car je suis avec toi; ne promène pas des regards inquiets, car je suis ton Dieu.” — Ésaïe 41:10',
      it: '“Non temere, perché io sono con te; non smarrirti, perché io sono il tuo Dio.” — Isaia 41:10',
      de: '“Fürchte dich nicht, ich bin mit dir; weiche nicht, denn ich bin dein Gott.” — Jesaja 41:10',
      ru: '«Не бойся, ибо Я с тобою; не смущайся, ибо Я Бог твой.» — Исаия 41:10',
      el: '«Μη φοβού, μετά σου γαρ ειμι.» — Ησαΐας 41:10',
      ro: '„Nu te teme, căci Eu sunt cu tine; nu te uita cu îngrijorare, căci Eu sunt Dumnezeul tău.” — Isaia 41:10',
      tl: '“Huwag kang matakot, sapagkat ako ay sumasaiyo.” — Isaias 41:10',
      ar: '«لَا تَخَفْ لِأَنِّي مَعَكَ. لَا تَتَلَفَّتْ لِأَنِّي إِلَهُكَ.» — إشعياء ٤١:١٠',
    },
    {
      tr: '“Ey bütün yorgunlar ve yükü ağır olanlar! Bana gelin, ben size rahat veririm.” — Matta 11:28',
      en: '“Come to me, all you who are weary and burdened, and I will give you rest.” — Matthew 11:28',
      es: '“Vengan a mí todos los que están cansados y agobiados, y yo les daré descanso.” — Mateo 11:28',
      pt: '“Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.” — Mateus 11:28',
      fr: '“Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.” — Matthieu 11:28',
      it: '“Venite a me, voi tutti che siete stanchi e oppressi, e io vi darò ristoro.” — Matteo 11:28',
      de: '“Kommt her zu mir, alle, die ihr mühselig und beladen seid; ich will euch erquicken.” — Matthäus 11:28',
      ru: '«Придите ко Мне, все труждающиеся и обременённые, и Я успокою вас.» — Матфея 11:28',
      el: '«Δεύτε προς με πάντες οι κοπιώντες και πεφορτισμένοι, καγώ αναπαύσω υμάς.» — Ματθαίος 11:28',
      ro: '„Veniți la Mine toți cei trudiți și împovărați, și Eu vă voi da odihnă.” — Matei 11:28',
      tl: '“Lumapit kayo sa akin, kayong lahat na napapagal at nabibigatan sa inyong pasanin, at kayo’y bibigyan ko ng kapahingahan.” — Mateo 11:28',
      ar: '«تَعَالَوْا إِلَيَّ يَا جَمِيعَ الْمُتْعَبِينَ وَالثَّقِيلِي الْأَحْمَالِ، وَأَنَا أُرِيحُكُمْ.» — متى ١١:٢٨',
    },
    {
      tr: '“Rab ışığım ve kurtuluşumdur, kimden korkayım?” — Mezmur 27:1',
      en: '“The Lord is my light and my salvation—whom shall I fear?” — Psalm 27:1',
      es: '“El Señor es mi luz y mi salvación, ¿de quién temeré?” — Salmo 27:1',
      pt: '“O Senhor é a minha luz e a minha salvação; de quem terei temor?” — Salmo 27:1',
      fr: '“L’Éternel est ma lumière et mon salut : de qui aurais-je crainte ?” — Psaume 27:1',
      it: '“Il Signore è mia luce e mia salvezza: di chi avrò timore?” — Salmo 27:1',
      de: '“Der Herr ist mein Licht und mein Heil; vor wem sollte ich mich fürchten?” — Psalm 27:1',
      ru: '«Господь — свет мой и спасение моё: кого мне бояться?» — Псалом 26:1',
      el: '«Κύριος φωτισμός μου και σωτήρ μου· τίνα φοβηθήσομαι;» — Ψαλμός 26:1',
      ro: '„Domnul este lumina și mântuirea mea: de cine să mă tem?” — Psalmul 27:1',
      tl: '“Ang Panginoon ang aking liwanag at aking kaligtasan; kanino ako matatakot?” — Awit 27:1',
      ar: '«الرَّبُّ نُورِي وَخَلَاصِي، مِمَّنْ أَخَافُ؟» — مزمور ٢٧:١',
    },
    {
      tr: '“Sevgi sabırlıdır, sevgi şefkatlidir. Sevgi kıskanmaz, övünmez, böbürlenmez.” — 1. Korintliler 13:4',
      en: '“Love is patient, love is kind. It does not envy, it does not boast.” — 1 Corinthians 13:4',
      es: '“El amor es paciente, es bondadoso. El amor no es envidioso ni jactancioso.” — 1 Corintios 13:4',
      pt: '“O amor é paciente, o amor é bondoso. Não inveja, não se vangloria.” — 1 Coríntios 13:4',
      fr: '“La charité est patiente, elle est pleine de bonté; la charité n’est point envieuse.” — 1 Corinthiens 13:4',
      it: '“La carità è magnanima, benevola è la carità; non è invidiosa.” — 1 Corinzi 13:4',
      de: '“Die Liebe ist langmütig und freundlich, die Liebe eifert nicht.” — 1. Korinther 13:4',
      ru: '«Любовь долготерпит, милосердствует, любовь не завидует.» — 1 Коринфянам 13:4',
      el: '«Η αγάπη μακροθυμεί, χρηστεύεται, η αγάπη ου ζηλοί.» — Α΄ Κορινθίους 13:4',
      ro: '„Dragostea este îndelung răbdătoare, este plină de bunătate; dragostea nu pizmuiește.” — 1 Corinteni 13:4',
      tl: '“Ang pag-ibig ay mapagpahinuhod, at magandang-loob; ang pag-ibig ay hindi nananaghili.” — 1 Corinto 13:4',
      ar: '«الْمَحَبَّةُ تَتَأَنَّى وَتَرْفُقُ. الْمَحَبَّةُ لَا تَحْسِدُ.» — ١ كورنثوس ١٣:٤',
    },
    {
      tr: '“Hiçbir şey için kaygılanmayın; her konuda dua ve yakarışla, şükranla dileklerinizi Tanrı’ya bildirin.” — Filipililer 4:6',
      en: '“Do not be anxious about anything, but in every situation, by prayer and petition, present your requests to God.” — Philippians 4:6',
      es: '“No se inquieten por nada; más bien, en toda ocasión, con oración y ruego, presenten sus peticiones a Dios.” — Filipenses 4:6',
      pt: '“Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, apresentem seus pedidos a Deus.” — Filipenses 4:6',
      fr: '“Ne vous inquiétez de rien; mais en toute chose faites connaître vos besoins à Dieu par des prières.” — Philippiens 4:6',
      it: '“Non angustiatevi per nulla, ma in ogni circostanza fate presenti a Dio le vostre richieste con preghiere.” — Filippesi 4:6',
      de: '“Sorgt euch um nichts, sondern in allen Dingen lasst eure Bitten im Gebet vor Gott kundwerden.” — Philipper 4:6',
      ru: '«Не заботьтесь ни о чём, но всегда в молитве и прошении открывайте свои желания пред Богом.» — Филиппийцам 4:6',
      el: '«Μηδέν μεριμνάτε, αλλ’ εν παντί τη προσευχή και τη δεήσει τα αιτήματα υμών γνωριζέσθω προς τον Θεόν.» — Φιλιππησίους 4:6',
      ro: '„Nu vă îngrijorați de nimic; ci, în orice lucru, aduceți cererile voastre la cunoștința lui Dumnezeu, prin rugăciuni.” — Filipeni 4:6',
      tl: '“Huwag kayong mabalisa sa anumang bagay; kundi sa lahat ng mga bagay sa pamamagitan ng panalangin.” — Filipos 4:6',
      ar: '«لَا تَهْتَمُّوا بِشَيْءٍ، بَلْ فِي كُلِّ شَيْءٍ بِالصَّلَاةِ وَالدُّعَاءِ مَعَ الشُّكْرِ لِتُعْلَمْ طِلْبَاتُكُمْ لَدَى اللهِ.» — فيلبي ٤:٦',
    },
    {
      tr: '“Rab’be bütün yüreğinle güven, kendi aklına bel bağlama.” — Süleyman’ın Özdeyişleri 3:5',
      en: '“Trust in the Lord with all your heart and lean not on your own understanding.” — Proverbs 3:5',
      es: '“Confía en el Señor de todo corazón, y no en tu propia inteligencia.” — Proverbios 3:5',
      pt: '“Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.” — Provérbios 3:5',
      fr: '“Confie-toi en l’Éternel de tout ton cœur, et ne t’appuie pas sur ta sagesse.” — Proverbes 3:5',
      it: '“Confida nel Signore con tutto il cuore e non appoggiarti sulla tua intelligenza.” — Proverbi 3:5',
      de: '“Verlass dich auf den Herrn von ganzem Herzen, und verlass dich nicht auf deinen Verstand.” — Sprüche 3:5',
      ru: '«Надейся на Господа всем сердцем твоим, и не полагайся на разум твой.» — Притчи 3:5',
      el: '«Ίσθι πεποιθώς εν όλη καρδία επί Θεώ, επί δε ση σοφία μη επαίρου.» — Παροιμίαι 3:5',
      ro: '„Încrede-te în Domnul din toată inima ta și nu te bizui pe înțelepciunea ta.” — Proverbele 3:5',
      tl: '“Tumiwala ka sa Panginoon ng buong puso mo, at huwag kang manalig sa iyong sariling kaunawaan.” — Kawikaan 3:5',
      ar: '«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ، وَعَلَى فَهْمِكَ لَا تَعْتَمِدْ.» — أمثال ٣:٥',
    },
    {
      tr: '“İşte, dünyanın sonuna dek her an sizinle birlikteyim.” — Matta 28:20',
      en: '“And surely I am with you always, to the very end of the age.” — Matthew 28:20',
      es: '“Y les aseguro que estaré con ustedes siempre, hasta el fin del mundo.” — Mateo 28:20',
      pt: '“E eu estarei sempre com vocês, até o fim dos tempos.” — Mateus 28:20',
      fr: '“Et voici, je suis avec vous tous les jours, jusqu’à la fin du monde.” — Matthieu 28:20',
      it: '“Ecco, io sono con voi tutti i giorni, fino alla fine del mondo.” — Matteo 28:20',
      de: '“Und siehe, ich bin bei euch alle Tage bis an der Welt Ende.” — Matthäus 28:20',
      ru: '«И се, Я с вами во все дни до скончания века.» — Матфея 28:20',
      el: '«Και ιδού εγώ μεθ’ υμών ειμι πάσας τας ημέρας έως της συντελείας του αιώνος.» — Ματθαίος 28:20',
      ro: '„Și iată că Eu sunt cu voi în toate zilele, până la sfârșitul veacului.” — Matei 28:20',
      tl: '“At narito, ako’y sumasainyong palagi, hanggang sa katapusan ng sanglibutan.” — Mateo 28:20',
      ar: '«وَهَا أَنَا مَعَكُمْ كُلَّ الْأَيَّامِ إِلَى انْقِضَاءِ الدَّهْرِ.» — متى ٢٨:٢٠',
    },
  ];
  
  export function getDailyVerse(lang: string, dateObj: Date = new Date()): string {
    const dayIdx = getLocalDayIndex(dateObj);
    const item = DAILY_VERSES_POOL[Math.abs(dayIdx) % DAILY_VERSES_POOL.length];
    return item[lang] || item.en;
  }
  
  // ============================================================================
  // MUM YAKMA — ZENGİN HAZIR DUA NİYETLERİ & TOPLULUK ÖRNEK DUA DUVARI
  // ============================================================================
  export const QUICK_PRAYER_PRESETS_BY_LANG: Record<string, string[]> = {
    tr: [
      'Ailem ve sevdiklerim için sağlık, huzur ve bereket diliyorum.',
      'Tüm dünyaya barış, merhamet ve esenlik gelmesi için dua ediyorum.',
      'Hastalarımıza acil şifa, dertlilerimize ferahlık ver ya Rab.',
      'İş hayatımda ve yeni başlangıçlarımda bana bilgelik ve güç ver.',
      'Ebediyete göç etmiş büyüklerimizin ruhları huzur içinde uyusun.',
      'Kalbimi kaygıdan arındır, bana sabır ve şükran duygusu bağışla.',
      'Çocuklarımızı ve gençlerimizi her türlü kötülükten koru ya Rab.',
    ],
    en: [
      'Praying for health, peace, and blessings for my family and loved ones.',
      'Lord, bring peace, mercy, and healing to the entire world.',
      'Grant swift healing to the sick and comfort to the brokenhearted.',
      'Guide my steps with wisdom and strength in my work and new beginnings.',
      'May the souls of our departed loved ones rest in eternal peace.',
      'Free my heart from anxiety and fill me with patience and gratitude.',
      'Protect our children and youth from all harm, O Lord.',
    ],
    es: [
      'Oro por la salud, paz y bendición de mi familia y seres queridos.',
      'Señor, trae paz, misericordia y sanación al mundo entero.',
      'Concede pronta sanación a los enfermos y consuelo a los afligidos.',
      'Guía mis pasos con sabiduría y fortaleza en mi trabajo.',
      'Que las almas de nuestros seres queridos descansen en paz eterna.',
    ],
    pt: [
      'Oro pela saúde, paz e bênçãos para minha família e entes queridos.',
      'Senhor, traga paz, misericórdia e cura para o mundo inteiro.',
      'Concede cura rápida aos enfermos e consolo aos aflitos.',
      'Guia meus passos com sabedoria e força no meu trabalho.',
      'Que as almas dos nossos entes queridos descansem em paz eterna.',
    ],
    fr: [
      'Je prie pour la santé, la paix et la bénédiction de ma famille.',
      'Seigneur, apporte la paix, la miséricorde et la guérison au monde.',
      'Accorde une prompte guérison aux malades et du réconfort aux affligés.',
      'Guide mes pas avec sagesse et force dans mon travail.',
      'Que les âmes de nos proches disparus reposent en paix éternelle.',
    ],
    it: [
      'Prego per la salute, la pace e la benedizione della mia famiglia.',
      'Signore, porta pace, misericordia e guarigione al mondo intero.',
      'Dona pronta guarigione ai malati e conforto agli afflitti.',
      'Guida i miei passi con saggezza e forza nel mio lavoro.',
      'Che le anime dei nostri cari riposino nella pace eterna.',
    ],
    de: [
      'Ich bete für Gesundheit, Frieden und Segen für meine Familie.',
      'Herr, bringe Frieden, Barmherzigkeit und Heilung in die ganze Welt.',
      'Schenke den Kranken rasche Genesung und den Trauernden Trost.',
      'Leite meine Schritte mit Weisheit und Kraft in meiner Arbeit.',
      'Mögen die Seelen unserer Verstorbenen in ewigem Frieden ruhen.',
    ],
    ru: [
      'Молюсь о здравии, мире и благословении для моей семьи и близких.',
      'Господи, даруй мир, милосердие и исцеление всему миру.',
      'Пошли скорейшее исцеление болящим и утешение скорбящим.',
      'Направь мои шаги с мудростью и силой в трудах моих.',
      'Упокой, Господи, души усопших родных наших в вечном мире.',
    ],
    el: [
      'Προσεύχομαι για υγεία, ειρήνη και ευλογία στην οικογένειά μου.',
      'Κύριε, φέρε ειρήνη, έλεος και ίαση σε όλο τον κόσμο.',
      'Χάρισε ταχεία ανάρρωση στους ασθενείς και παρηγοριά στους θλιμμένους.',
      'Καθοδήγησε τα βήματά μου με σοφία και δύναμη.',
      'Ανάπαυσε, Κύριε, τις ψυχές των κεκοιμημένων μας.',
    ],
    ro: [
      'Mă rog pentru sănătatea, pacea și binecuvântarea familiei mele.',
      'Doamne, adu pace, milă și vindecare în întreaga lume.',
      'Dăruiește vindecare grabnică celor bolnavi și mângâiere celor întristați.',
      'Călăuzește-mi pașii cu înțelepciune și putere în munca mea.',
      'Odihnește, Doamne, sufletele celor adormiți în pace veșnică.',
    ],
    tl: [
      'Nagdarasal ako para sa kalusugan, kapayapaan, at pagpapala ng aking pamilya.',
      'Panginoon, magdala Ka ng kapayapaan at awa sa buong mundo.',
      'Pagalingin Mo ang mga maysakit at aliwin ang mga nalulumbay.',
      'Gabayan Mo ang aking mga hakbang nang may karunungan at lakas.',
      'Nawa’y magpahinga sa walang hanggang kapayapaan ang aming mga yumao.',
    ],
    ar: [
      'أصلي من أجل الصحة والسلام والبركة لعائلتي وأحبائي.',
      'يا رب، امنح السلام والرحمة والشفاء للعالم أجمع.',
      'امنح الشفاء العاجل للمرضى والعزاء للحزانى.',
      'اهدِ خطواتي بالحكمة والقوة في عملي وبداياتي الجديدة.',
      'لتسترح أنفس أحبائنا الراحلين في السلام الأبدي.',
    ],
  };
  
  export interface CommunityCandleSeed {
    id: string;
    author: string;
    text: string;
    count: number;
  }
  
  export const EXTRA_COMMUNITY_CANDLES_BY_LANG: Record<string, CommunityCandleSeed[]> = {
    tr: [
      { id: 'c_tr_1', author: 'Elif • İstanbul', text: 'Annemin ameliyatı çok şükür iyi geçti, iyileşme süreci için bir mum yakıyorum. Dualarınızı eksik etmeyin.', count: 42 },
      { id: 'c_tr_2', author: 'Kerem • İzmir', text: 'Tüm dünyada barış, sevgi ve kardeşlik hakim olsun. Zor durumda olan herkese Rab yardım etsin.', count: 68 },
      { id: 'c_tr_3', author: 'Zeynep • Ankara', text: 'Yeni işim ve ailemin huzuru için şükran mumu yakıyorum. Rab herkese gönlüne göre versin.', count: 29 },
      { id: 'c_tr_4', author: 'Cem • Mardin', text: 'Sınavlara hazırlanan tüm gençlerimize zihin açıklığı ve sabır diliyorum. Amin.', count: 51 },
      { id: 'c_tr_5', author: 'Seda • Antakya', text: 'Sevdiklerimizin sağlığı ve kaybettiğimiz büyüklerimizin ruhu için dua ediyorum.', count: 74 },
      { id: 'c_tr_6', author: 'Mert • Bursa', text: 'Kalbimdeki kaygıların dinmesi ve huzur bulmam için bir mum yaktım. Burada yalnız olmadığımı bilmek güzel.', count: 37 },
      { id: 'c_tr_7', author: 'Deniz • İstanbul', text: 'Evimizden bereket, sofralarımızdan şükür eksik olmasın. Herkese esenlikler dilerim.', count: 63 },
      { id: 'c_tr_8', author: 'Can • Antalya', text: 'Şifa bekleyen tüm hastalarımız için dua ediyorum. Rab’bin ışığı üzerimizde olsun.', count: 85 },
    ],
    en: [
      { id: 'c_en_1', author: 'Grace • London', text: 'Lighting a candle in gratitude for my mother’s recovery. Thank you all for your prayers.', count: 54 },
      { id: 'c_en_2', author: 'Michael • New York', text: 'Praying for peace in the world and comfort for everyone going through a hard season.', count: 81 },
      { id: 'c_en_3', author: 'Sarah • Toronto', text: 'Asking for strength, wisdom, and peace of mind for my family this week. Amen.', count: 39 },
      { id: 'c_en_4', author: 'Daniel • Sydney', text: 'Remembering our loved ones in heaven today. May their souls rest in eternal light.', count: 67 },
      { id: 'c_en_5', author: 'Hannah • Dublin', text: 'For all the sick and lonely tonight—may they feel God’s warmth and presence.', count: 92 },
      { id: 'c_en_6', author: 'Thomas • Chicago', text: 'Grateful for another day of grace and health. Wishing peace to everyone praying here.', count: 45 },
    ],
    es: [
      { id: 'c_es_1', author: 'Lucía • Madrid', text: 'Enciendo esta vela por la salud de mi familia y por la paz en el mundo. Amén.', count: 61 },
      { id: 'c_es_2', author: 'Mateo • Ciudad de México', text: 'Gracias Señor por todas tus bendiciones. Pido fortaleza para los momentos difíciles.', count: 48 },
      { id: 'c_es_3', author: 'Sofía • Buenos Aires', text: 'Orando por todos los enfermos y por quienes necesitan consuelo hoy.', count: 73 },
      { id: 'c_es_4', author: 'Carlos • Bogotá', text: 'Por el descanso eterno de mis abuelos y la unión de nuestra familia.', count: 52 },
    ],
    pt: [
      { id: 'c_pt_1', author: 'Maria • Lisboa', text: 'Acendo esta vela em agradecimento pela saúde da minha família. Amém.', count: 58 },
      { id: 'c_pt_2', author: 'João • São Paulo', text: 'Peço paz, sabedoria e proteção para todos nós neste novo dia.', count: 44 },
      { id: 'c_pt_3', author: 'Ana • Rio de Janeiro', text: 'Orando pela cura de todos os enfermos e pelo conforto dos corações aflitos.', count: 69 },
    ],
    fr: [
      { id: 'c_fr_1', author: 'Claire • Paris', text: 'J’allume une bougie pour la santé de ma famille et la paix dans le monde.', count: 49 },
      { id: 'c_fr_2', author: 'Paul • Lyon', text: 'Seigneur, donne-nous la force et la sérénité dans nos épreuves. Amen.', count: 36 },
      { id: 'c_fr_3', author: 'Marie • Montréal', text: 'En pensée et en prière pour tous les malades et les personnes seules.', count: 62 },
    ],
    it: [
      { id: 'c_it_1', author: 'Chiara • Roma', text: 'Accendo questa candela per la salute della mia famiglia e per la pace nel mondo.', count: 71 },
      { id: 'c_it_2', author: 'Marco • Milano', text: 'Signore, dona forza e conforto a chi sta attraversando un momento difficile. Amen.', count: 53 },
      { id: 'c_it_3', author: 'Giulia • Napoli', text: 'In memoria dei nostri cari e in ringraziamento per le grazie ricevute.', count: 64 },
    ],
    de: [
      { id: 'c_de_1', author: 'Lukas • München', text: 'Ich zünde eine Kerze für die Gesundheit meiner Familie und für Frieden in der Welt an.', count: 47 },
      { id: 'c_de_2', author: 'Hannah • Wien', text: 'Herr, schenke allen Kranken Heilung und den Traurigen Trost. Amen.', count: 59 },
    ],
    ru: [
      { id: 'c_ru_1', author: 'Елена • Москва', text: 'Ставлю свечу о здравии моей семьи и о мире во всём мире. Аминь.', count: 76 },
      { id: 'c_ru_2', author: 'Алексей • Санкт-Петербург', text: 'Господи, помоги всем страждущим и даруй утешение и силы.', count: 61 },
    ],
    el: [
      { id: 'c_el_1', author: 'Ελένη • Αθήνα', text: 'Ανάβω ένα κερί για την υγεία της οικογένειάς μου και την ειρήνη στον κόσμο. Αμήν.', count: 65 },
      { id: 'c_el_2', author: 'Νίκος • Θεσσαλονίκη', text: 'Κύριε, δώσε δύναμη και παρηγοριά σε όλους τους ασθενείς.', count: 52 },
    ],
    ro: [
      { id: 'c_ro_1', author: 'Elena • București', text: 'Aprind o lumânare pentru sănătatea familiei mele și pentru pace în lume. Amin.', count: 57 },
      { id: 'c_ro_2', author: 'Andrei • Cluj', text: 'Doamne, ajută-i pe toți cei bolnavi și dăruiește-ne liniște sufletească.', count: 46 },
    ],
    tl: [
      { id: 'c_tl_1', author: 'Maria • Manila', text: 'Nag-aalay ako ng kandila para sa kalusugan at kapayapaan ng aking pamilya. Amen.', count: 68 },
      { id: 'c_tl_2', author: 'Jose • Cebu', text: 'Panginoon, pagpalain Mo ang lahat ng nagdarasal dito ngayon.', count: 54 },
    ],
    ar: [
      { id: 'c_ar_1', author: 'مريم • بيروت', text: 'أضيء هذه الشمعة من أجل صحة عائلتي والسلام في العالم أجمع. آمين.', count: 72 },
      { id: 'c_ar_2', author: 'يوسف • القاهرة', text: 'يا رب اشفِ كل مريض وعزِّ كل حزين وبارك بيوتنا.', count: 64 },
    ],
  };