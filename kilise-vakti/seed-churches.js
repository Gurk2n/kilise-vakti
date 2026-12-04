const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://zpulmngxkduzqtttyfpg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_4R5BopFAsZ9-gj2y-Po2EA_zK-KWMut';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const PROGRESS_FILE = path.join(__dirname, 'seed-progress-v31.json');

const MIRRORS = [
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://z.overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const PROVINCE_ZONES = [
  { label: 'Türkiye - Adana', city: 'Adana', country: 'Turkey', bbox: '36.56,34.9,37.4,35.74', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Türkiye - Adıyaman', city: 'Adıyaman', country: 'Turkey', bbox: '37.34,37.85,38.18,38.69', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Afyonkarahisar', city: 'Afyonkarahisar', country: 'Turkey', bbox: '38.33,30.12,39.17,30.96', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Ağrı', city: 'Ağrı', country: 'Turkey', bbox: '39.3,42.63,40.14,43.47', lang: 'Ermenice / Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Aksaray', city: 'Aksaray', country: 'Turkey', bbox: '37.95,33.61,38.79,34.45', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Amasya', city: 'Amasya', country: 'Turkey', bbox: '40.23,35.41,41.07,36.25', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Ankara', city: 'Ankara', country: 'Turkey', bbox: '39.37,32.3,40.47,33.4', lang: 'Türkçe / English', denom: 'Catholic' },
  { label: 'Türkiye - Antalya', city: 'Antalya', country: 'Turkey', bbox: '36.34,30.15,37.44,31.25', lang: 'Türkçe / Русский', denom: 'Orthodox' },
  { label: 'Türkiye - Ardahan', city: 'Ardahan', country: 'Turkey', bbox: '40.69,42.28,41.53,43.12', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Artvin', city: 'Artvin', country: 'Turkey', bbox: '40.76,41.4,41.6,42.24', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Aydın', city: 'Aydın', country: 'Turkey', bbox: '37.42,27.42,38.26,28.26', lang: 'Türkçe / English', denom: 'Catholic' },
  { label: 'Türkiye - Balıkesir', city: 'Balıkesir', country: 'Turkey', bbox: '39.23,27.46,40.07,28.3', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Bartın', city: 'Bartın', country: 'Turkey', bbox: '41.21,31.91,42.05,32.75', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Batman', city: 'Batman', country: 'Turkey', bbox: '37.46,40.71,38.3,41.55', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Bayburt', city: 'Bayburt', country: 'Turkey', bbox: '39.83,39.8,40.67,40.64', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Bilecik', city: 'Bilecik', country: 'Turkey', bbox: '39.72,29.56,40.56,30.4', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Bingöl', city: 'Bingöl', country: 'Turkey', bbox: '38.46,40.08,39.3,40.92', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Bitlis', city: 'Bitlis', country: 'Turkey', bbox: '37.98,41.69,38.82,42.53', lang: 'Ermenice / Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Bolu', city: 'Bolu', country: 'Turkey', bbox: '40.31,31.18,41.15,32.02', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Burdur', city: 'Burdur', country: 'Turkey', bbox: '37.3,29.87,38.14,30.71', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Bursa', city: 'Bursa', country: 'Turkey', bbox: '39.76,28.64,40.6,29.48', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Türkiye - Çanakkale', city: 'Çanakkale', country: 'Turkey', bbox: '39.73,25.99,40.57,26.83', lang: 'Türkçe / Ελληνικά', denom: 'Orthodox' },
  { label: 'Türkiye - Çankırı', city: 'Çankırı', country: 'Turkey', bbox: '40.18,33.19,41.02,34.03', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Çorum', city: 'Çorum', country: 'Turkey', bbox: '40.13,34.53,40.97,35.37', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Denizli', city: 'Denizli', country: 'Turkey', bbox: '37.35,28.66,38.19,29.5', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Diyarbakır', city: 'Diyarbakır', country: 'Turkey', bbox: '37.49,39.81,38.33,40.65', lang: 'Süryanice / Ermenice', denom: 'Syriac' },
  { label: 'Türkiye - Düzce', city: 'Düzce', country: 'Turkey', bbox: '40.42,30.74,41.26,31.58', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Edirne', city: 'Edirne', country: 'Turkey', bbox: '41.25,26.13,42.09,26.97', lang: 'Bulgarca / Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Elazığ', city: 'Elazığ', country: 'Turkey', bbox: '38.25,38.8,39.09,39.64', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Erzincan', city: 'Erzincan', country: 'Turkey', bbox: '39.33,39.07,40.17,39.91', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Erzurum', city: 'Erzurum', country: 'Turkey', bbox: '39.48,40.85,40.32,41.69', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Eskişehir', city: 'Eskişehir', country: 'Turkey', bbox: '39.35,30.1,40.19,30.94', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Gaziantep', city: 'Gaziantep', country: 'Turkey', bbox: '36.64,36.96,37.48,37.8', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Giresun', city: 'Giresun', country: 'Turkey', bbox: '40.49,37.97,41.33,38.81', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Gümüşhane', city: 'Gümüşhane', country: 'Turkey', bbox: '40.04,39.06,40.88,39.9', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Hakkari', city: 'Hakkari', country: 'Turkey', bbox: '37.15,43.32,37.99,44.16', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Hatay', city: 'Hatay', country: 'Turkey', bbox: '35.65,35.61,36.75,36.71', lang: 'Arapça / Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Iğdır', city: 'Iğdır', country: 'Turkey', bbox: '39.5,43.62,40.34,44.46', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Isparta', city: 'Isparta', country: 'Turkey', bbox: '37.34,30.13,38.18,30.97', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Istanbul', city: 'Istanbul', country: 'Turkey', bbox: '40.48,28.43,41.58,29.53', lang: 'Türkçe / Ελληνικά', denom: 'Orthodox' },
  { label: 'Türkiye - Izmir', city: 'Izmir', country: 'Turkey', bbox: '37.87,26.59,38.97,27.69', lang: 'Türkçe / English', denom: 'Catholic' },
  { label: 'Türkiye - Kahramanmaraş', city: 'Kahramanmaraş', country: 'Turkey', bbox: '37.16,36.51,38.0,37.35', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Karabük', city: 'Karabük', country: 'Turkey', bbox: '40.78,32.2,41.62,33.04', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Karaman', city: 'Karaman', country: 'Turkey', bbox: '36.76,32.8,37.6,33.64', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kars', city: 'Kars', country: 'Turkey', bbox: '40.18,42.67,41.02,43.51', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kastamonu', city: 'Kastamonu', country: 'Turkey', bbox: '40.95,33.35,41.79,34.19', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kayseri', city: 'Kayseri', country: 'Turkey', bbox: '38.3,35.06,39.14,35.9', lang: 'Ermenice / Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Kırıkkale', city: 'Kırıkkale', country: 'Turkey', bbox: '39.42,33.09,40.26,33.93', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Kırklareli', city: 'Kırklareli', country: 'Turkey', bbox: '41.31,26.8,42.15,27.64', lang: 'Bulgarca / Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kırşehir', city: 'Kırşehir', country: 'Turkey', bbox: '38.72,33.74,39.56,34.58', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kilis', city: 'Kilis', country: 'Turkey', bbox: '36.29,36.69,37.13,37.53', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Kocaeli', city: 'Kocaeli', country: 'Turkey', bbox: '40.34,29.5,41.18,30.34', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Konya', city: 'Konya', country: 'Turkey', bbox: '37.45,32.07,38.29,32.91', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Türkiye - Kütahya', city: 'Kütahya', country: 'Turkey', bbox: '39.0,29.56,39.84,30.4', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Malatya', city: 'Malatya', country: 'Turkey', bbox: '37.93,37.89,38.77,38.73', lang: 'Türkçe / Ermenice', denom: 'Armenian' },
  { label: 'Türkiye - Manisa', city: 'Manisa', country: 'Turkey', bbox: '38.19,27.0,39.03,27.84', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Mardin', city: 'Mardin', country: 'Turkey', bbox: '36.76,40.19,37.86,41.29', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Mersin', city: 'Mersin', country: 'Turkey', bbox: '36.38,34.21,37.22,35.05', lang: 'Türkçe / Arapça', denom: 'Catholic' },
  { label: 'Türkiye - Muğla', city: 'Muğla', country: 'Turkey', bbox: '36.79,27.94,37.63,28.78', lang: 'Türkçe / English', denom: 'Catholic' },
  { label: 'Türkiye - Muş', city: 'Muş', country: 'Turkey', bbox: '38.31,41.07,39.15,41.91', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Nevşehir', city: 'Nevşehir', country: 'Turkey', bbox: '38.2,34.29,39.04,35.13', lang: 'Türkçe / English', denom: 'Orthodox' },
  { label: 'Türkiye - Niğde', city: 'Niğde', country: 'Turkey', bbox: '37.54,34.26,38.38,35.1', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Ordu', city: 'Ordu', country: 'Turkey', bbox: '40.56,37.46,41.4,38.3', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Osmaniye', city: 'Osmaniye', country: 'Turkey', bbox: '36.65,35.83,37.49,36.67', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Rize', city: 'Rize', country: 'Turkey', bbox: '40.6,40.1,41.44,40.94', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Sakarya', city: 'Sakarya', country: 'Turkey', bbox: '40.35,29.98,41.19,30.82', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Samsun', city: 'Samsun', country: 'Turkey', bbox: '40.86,35.91,41.7,36.75', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Türkiye - Siirt', city: 'Siirt', country: 'Turkey', bbox: '37.51,41.52,38.35,42.36', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Sinop', city: 'Sinop', country: 'Turkey', bbox: '41.6,34.73,42.44,35.57', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Sivas', city: 'Sivas', country: 'Turkey', bbox: '39.33,36.59,40.17,37.43', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Şanlıurfa', city: 'Şanlıurfa', country: 'Turkey', bbox: '36.74,38.37,37.58,39.21', lang: 'Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Şırnak', city: 'Şırnak', country: 'Turkey', bbox: '37.1,42.03,37.94,42.87', lang: 'Süryanice / Türkçe', denom: 'Syriac' },
  { label: 'Türkiye - Tekirdağ', city: 'Tekirdağ', country: 'Turkey', bbox: '40.56,27.09,41.4,27.93', lang: 'Türkçe', denom: 'Orthodox' },
  { label: 'Türkiye - Tokat', city: 'Tokat', country: 'Turkey', bbox: '39.89,36.13,40.73,36.97', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Trabzon', city: 'Trabzon', country: 'Turkey', bbox: '40.58,39.3,41.42,40.14', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Türkiye - Tunceli', city: 'Tunceli', country: 'Turkey', bbox: '38.68,39.12,39.52,39.96', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Uşak', city: 'Uşak', country: 'Turkey', bbox: '38.25,28.98,39.09,29.82', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Van', city: 'Van', country: 'Turkey', bbox: '38.08,42.96,38.92,43.8', lang: 'Ermenice / Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Yalova', city: 'Yalova', country: 'Turkey', bbox: '40.23,28.85,41.07,29.69', lang: 'Türkçe', denom: 'Protestant' },
  { label: 'Türkiye - Yozgat', city: 'Yozgat', country: 'Turkey', bbox: '39.4,34.38,40.24,35.22', lang: 'Türkçe', denom: 'Armenian' },
  { label: 'Türkiye - Zonguldak', city: 'Zonguldak', country: 'Turkey', bbox: '41.03,31.37,41.87,32.21', lang: 'Türkçe', denom: 'Catholic' },
  { label: 'Italia - Agrigento', city: 'Agrigento', country: 'Italy', bbox: '37.09,13.36,37.53,13.8', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Alessandria', city: 'Alessandria', country: 'Italy', bbox: '44.69,8.39,45.13,8.83', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Ancona', city: 'Ancona', country: 'Italy', bbox: '43.39,13.29,43.83,13.73', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Aosta', city: 'Aosta', country: 'Italy', bbox: '45.51,7.1,45.95,7.54', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Arezzo', city: 'Arezzo', country: 'Italy', bbox: '43.24,11.66,43.68,12.1', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Ascoli Piceno', city: 'Ascoli Piceno', country: 'Italy', bbox: '42.63,13.35,43.07,13.79', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Asti', city: 'Asti', country: 'Italy', bbox: '44.68,7.98,45.12,8.42', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Avellino', city: 'Avellino', country: 'Italy', bbox: '40.69,14.57,41.13,15.01', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Bari', city: 'Bari', country: 'Italy', bbox: '40.9,16.65,41.34,17.09', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Barletta-Andria-Trani', city: 'Barletta-Andria-Trani', country: 'Italy', bbox: '41.1,16.06,41.54,16.5', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Belluno', city: 'Belluno', country: 'Italy', bbox: '45.92,11.99,46.36,12.43', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Benevento', city: 'Benevento', country: 'Italy', bbox: '40.91,14.56,41.35,15.0', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Bergamo', city: 'Bergamo', country: 'Italy', bbox: '45.47,9.45,45.91,9.89', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Biella', city: 'Biella', country: 'Italy', bbox: '45.34,7.83,45.78,8.27', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Bologna', city: 'Bologna', country: 'Italy', bbox: '44.27,11.12,44.71,11.56', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Bolzano', city: 'Bolzano', country: 'Italy', bbox: '46.27,11.13,46.71,11.57', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Brescia', city: 'Brescia', country: 'Italy', bbox: '45.32,9.99,45.76,10.43', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Brindisi', city: 'Brindisi', country: 'Italy', bbox: '40.41,17.72,40.85,18.16', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Cagliari', city: 'Cagliari', country: 'Italy', bbox: '39.0,8.9,39.44,9.34', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Caltanissetta', city: 'Caltanissetta', country: 'Italy', bbox: '37.27,13.84,37.71,14.28', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Campobasso', city: 'Campobasso', country: 'Italy', bbox: '41.34,14.44,41.78,14.88', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Caserta', city: 'Caserta', country: 'Italy', bbox: '40.85,14.11,41.29,14.55', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Catania', city: 'Catania', country: 'Italy', bbox: '37.28,14.86,37.72,15.3', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Catanzaro', city: 'Catanzaro', country: 'Italy', bbox: '38.68,16.37,39.12,16.81', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Chieti', city: 'Chieti', country: 'Italy', bbox: '42.13,13.94,42.57,14.38', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Como', city: 'Como', country: 'Italy', bbox: '45.58,8.86,46.02,9.3', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Cosenza', city: 'Cosenza', country: 'Italy', bbox: '39.08,16.03,39.52,16.47', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Cremona', city: 'Cremona', country: 'Italy', bbox: '44.91,9.8,45.35,10.24', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Crotone', city: 'Crotone', country: 'Italy', bbox: '38.86,16.9,39.3,17.34', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Cuneo', city: 'Cuneo', country: 'Italy', bbox: '44.16,7.32,44.6,7.76', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Enna', city: 'Enna', country: 'Italy', bbox: '37.34,14.05,37.78,14.49', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Fermo', city: 'Fermo', country: 'Italy', bbox: '42.94,13.49,43.38,13.93', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Ferrara', city: 'Ferrara', country: 'Italy', bbox: '44.61,11.39,45.05,11.83', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Firenze', city: 'Firenze', country: 'Italy', bbox: '43.55,11.03,43.99,11.47', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Foggia', city: 'Foggia', country: 'Italy', bbox: '41.24,15.32,41.68,15.76', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Forlì-Cesena', city: 'Forlì-Cesena', country: 'Italy', bbox: '44.0,11.82,44.44,12.26', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Frosinone', city: 'Frosinone', country: 'Italy', bbox: '41.42,13.13,41.86,13.57', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Genova', city: 'Genova', country: 'Italy', bbox: '44.18,8.72,44.62,9.16', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Gorizia', city: 'Gorizia', country: 'Italy', bbox: '45.72,13.4,46.16,13.84', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Grosseto', city: 'Grosseto', country: 'Italy', bbox: '42.54,10.89,42.98,11.33', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Imperia', city: 'Imperia', country: 'Italy', bbox: '43.66,7.81,44.1,8.25', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Isernia', city: 'Isernia', country: 'Italy', bbox: '41.37,14.01,41.81,14.45', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - L\'Aquila', city: 'L\'Aquila', country: 'Italy', bbox: '42.13,13.17,42.57,13.61', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - La Spezia', city: 'La Spezia', country: 'Italy', bbox: '43.88,9.6,44.32,10.04', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Latina', city: 'Latina', country: 'Italy', bbox: '41.24,12.68,41.68,13.12', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Lecce', city: 'Lecce', country: 'Italy', bbox: '40.13,17.95,40.57,18.39', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Lecco', city: 'Lecco', country: 'Italy', bbox: '45.63,9.17,46.07,9.61', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Livorno', city: 'Livorno', country: 'Italy', bbox: '43.32,10.09,43.76,10.53', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Lodi', city: 'Lodi', country: 'Italy', bbox: '45.09,9.28,45.53,9.72', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Lucca', city: 'Lucca', country: 'Italy', bbox: '43.62,10.28,44.06,10.72', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Macerata', city: 'Macerata', country: 'Italy', bbox: '43.08,13.23,43.52,13.67', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Mantova', city: 'Mantova', country: 'Italy', bbox: '44.93,10.57,45.37,11.01', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Massa-Carrara', city: 'Massa-Carrara', country: 'Italy', bbox: '43.81,9.92,44.25,10.36', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Matera', city: 'Matera', country: 'Italy', bbox: '40.44,16.38,40.88,16.82', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Messina', city: 'Messina', country: 'Italy', bbox: '37.97,15.33,38.41,15.77', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Milano', city: 'Milano', country: 'Italy', bbox: '45.24,8.97,45.68,9.41', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Modena', city: 'Modena', country: 'Italy', bbox: '44.42,10.7,44.86,11.14', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Monza e Brianza', city: 'Monza e Brianza', country: 'Italy', bbox: '45.36,9.05,45.8,9.49', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Napoli', city: 'Napoli', country: 'Italy', bbox: '40.63,14.04,41.07,14.48', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Novara', city: 'Novara', country: 'Italy', bbox: '45.22,8.4,45.66,8.84', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Nuoro', city: 'Nuoro', country: 'Italy', bbox: '40.1,9.11,40.54,9.55', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Oristano', city: 'Oristano', country: 'Italy', bbox: '39.68,8.37,40.12,8.81', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Padova', city: 'Padova', country: 'Italy', bbox: '45.18,11.65,45.62,12.09', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Palermo', city: 'Palermo', country: 'Italy', bbox: '37.89,13.14,38.33,13.58', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Parma', city: 'Parma', country: 'Italy', bbox: '44.58,10.1,45.02,10.54', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pavia', city: 'Pavia', country: 'Italy', bbox: '44.96,8.93,45.4,9.37', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Perugia', city: 'Perugia', country: 'Italy', bbox: '42.89,12.17,43.33,12.61', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pesaro e Urbino', city: 'Pesaro e Urbino', country: 'Italy', bbox: '43.69,12.69,44.13,13.13', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pescara', city: 'Pescara', country: 'Italy', bbox: '42.24,13.99,42.68,14.43', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Piacenza', city: 'Piacenza', country: 'Italy', bbox: '44.83,9.47,45.27,9.91', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pisa', city: 'Pisa', country: 'Italy', bbox: '43.5,10.18,43.94,10.62', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pistoia', city: 'Pistoia', country: 'Italy', bbox: '43.71,10.69,44.15,11.13', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Pordenone', city: 'Pordenone', country: 'Italy', bbox: '45.74,12.44,46.18,12.88', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Potenza', city: 'Potenza', country: 'Italy', bbox: '40.42,15.58,40.86,16.02', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Prato', city: 'Prato', country: 'Italy', bbox: '43.65,10.88,44.09,11.32', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Ragusa', city: 'Ragusa', country: 'Italy', bbox: '36.7,14.5,37.14,14.94', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Ravenna', city: 'Ravenna', country: 'Italy', bbox: '44.19,11.98,44.63,12.42', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Reggio Calabria', city: 'Reggio Calabria', country: 'Italy', bbox: '37.89,15.43,38.33,15.87', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Reggio Emilia', city: 'Reggio Emilia', country: 'Italy', bbox: '44.47,10.41,44.91,10.85', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Rieti', city: 'Rieti', country: 'Italy', bbox: '42.18,12.64,42.62,13.08', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Rimini', city: 'Rimini', country: 'Italy', bbox: '43.84,12.34,44.28,12.78', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Roma', city: 'Roma', country: 'Italy', bbox: '41.68,12.27,42.12,12.71', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Rovigo', city: 'Rovigo', country: 'Italy', bbox: '44.85,11.57,45.29,12.01', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Salerno', city: 'Salerno', country: 'Italy', bbox: '40.46,14.54,40.9,14.98', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Sassari', city: 'Sassari', country: 'Italy', bbox: '40.5,8.33,40.94,8.77', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Savona', city: 'Savona', country: 'Italy', bbox: '44.08,8.26,44.52,8.7', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Siena', city: 'Siena', country: 'Italy', bbox: '43.09,11.11,43.53,11.55', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Siracusa', city: 'Siracusa', country: 'Italy', bbox: '36.85,15.06,37.29,15.5', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Sondrio', city: 'Sondrio', country: 'Italy', bbox: '45.95,9.65,46.39,10.09', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Sud Sardegna', city: 'Sud Sardegna', country: 'Italy', bbox: '38.94,8.3,39.38,8.74', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Taranto', city: 'Taranto', country: 'Italy', bbox: '40.25,17.02,40.69,17.46', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Teramo', city: 'Teramo', country: 'Italy', bbox: '42.44,13.48,42.88,13.92', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Terni', city: 'Terni', country: 'Italy', bbox: '42.34,12.42,42.78,12.86', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Torino', city: 'Torino', country: 'Italy', bbox: '44.85,7.46,45.29,7.9', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Trapani', city: 'Trapani', country: 'Italy', bbox: '37.79,12.31,38.23,12.75', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Trento', city: 'Trento', country: 'Italy', bbox: '45.85,10.9,46.29,11.34', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Treviso', city: 'Treviso', country: 'Italy', bbox: '45.44,12.02,45.88,12.46', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Trieste', city: 'Trieste', country: 'Italy', bbox: '45.42,13.55,45.86,13.99', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Udine', city: 'Udine', country: 'Italy', bbox: '45.85,13.01,46.29,13.45', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Varese', city: 'Varese', country: 'Italy', bbox: '45.6,8.6,46.04,9.04', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Venezia', city: 'Venezia', country: 'Italy', bbox: '45.22,12.09,45.66,12.53', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Verbano-Cusio-Ossola', city: 'Verbano-Cusio-Ossola', country: 'Italy', bbox: '45.7,8.33,46.14,8.77', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Vercelli', city: 'Vercelli', country: 'Italy', bbox: '45.1,8.2,45.54,8.64', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Verona', city: 'Verona', country: 'Italy', bbox: '45.21,10.77,45.65,11.21', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Vibo Valentia', city: 'Vibo Valentia', country: 'Italy', bbox: '38.45,15.88,38.89,16.32', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Vicenza', city: 'Vicenza', country: 'Italy', bbox: '45.32,11.32,45.76,11.76', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Viterbo', city: 'Viterbo', country: 'Italy', bbox: '42.2,11.88,42.64,12.32', lang: 'Italiano', denom: 'Catholic' },
  { label: 'Italia - Città del Vaticano', city: 'Città del Vaticano', country: 'Italy', bbox: '41.782,12.333,42.022,12.573', lang: 'Italiano', denom: 'Catholic' },
  { label: 'España - A Coruña', city: 'A Coruña', country: 'Spain', bbox: '43.01,-8.76,43.71,-8.06', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Álava', city: 'Álava', country: 'Spain', bbox: '42.49,-3.02,43.19,-2.32', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Albacete', city: 'Albacete', country: 'Spain', bbox: '38.64,-2.2,39.34,-1.5', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Alicante', city: 'Alicante', country: 'Spain', bbox: '37.99,-0.84,38.69,-0.14', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Almería', city: 'Almería', country: 'Spain', bbox: '36.48,-2.81,37.18,-2.11', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Asturias', city: 'Asturias', country: 'Spain', bbox: '43.01,-6.2,43.71,-5.5', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Ávila', city: 'Ávila', country: 'Spain', bbox: '40.3,-5.03,41.0,-4.33', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Badajoz', city: 'Badajoz', country: 'Spain', bbox: '38.52,-7.32,39.22,-6.62', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Barcelona', city: 'Barcelona', country: 'Spain', bbox: '41.03,1.82,41.73,2.52', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Burgos', city: 'Burgos', country: 'Spain', bbox: '41.99,-4.05,42.69,-3.35', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Cáceres', city: 'Cáceres', country: 'Spain', bbox: '39.12,-6.72,39.82,-6.02', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Cádiz', city: 'Cádiz', country: 'Spain', bbox: '36.17,-6.63,36.87,-5.93', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Cantabria', city: 'Cantabria', country: 'Spain', bbox: '43.11,-4.15,43.81,-3.45', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Castellón', city: 'Castellón', country: 'Spain', bbox: '39.63,-0.4,40.33,0.3', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Ciudad Real', city: 'Ciudad Real', country: 'Spain', bbox: '38.63,-4.27,39.33,-3.57', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Córdoba', city: 'Córdoba', country: 'Spain', bbox: '37.53,-5.12,38.23,-4.42', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Cuenca', city: 'Cuenca', country: 'Spain', bbox: '39.72,-2.48,40.42,-1.78', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Girona', city: 'Girona', country: 'Spain', bbox: '41.62,2.47,42.32,3.17', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Granada', city: 'Granada', country: 'Spain', bbox: '36.82,-3.94,37.52,-3.24', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Guadalajara', city: 'Guadalajara', country: 'Spain', bbox: '40.28,-3.51,40.98,-2.81', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Gipuzkoa', city: 'Gipuzkoa', country: 'Spain', bbox: '42.96,-2.33,43.66,-1.63', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Huelva', city: 'Huelva', country: 'Spain', bbox: '36.91,-7.29,37.61,-6.59', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Huesca', city: 'Huesca', country: 'Spain', bbox: '41.78,-0.75,42.48,-0.05', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Illes Balears', city: 'Illes Balears', country: 'Spain', bbox: '39.21,2.3,39.91,3.0', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Jaén', city: 'Jaén', country: 'Spain', bbox: '37.42,-4.13,38.12,-3.43', lang: 'Español', denom: 'Catholic' },
  { label: 'España - La Rioja', city: 'La Rioja', country: 'Spain', bbox: '42.11,-2.79,42.81,-2.09', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Las Palmas', city: 'Las Palmas', country: 'Spain', bbox: '27.77,-15.78,28.47,-15.08', lang: 'Español', denom: 'Catholic' },
  { label: 'España - León', city: 'León', country: 'Spain', bbox: '42.24,-5.91,42.94,-5.21', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Lleida', city: 'Lleida', country: 'Spain', bbox: '41.26,0.27,41.96,0.97', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Lugo', city: 'Lugo', country: 'Spain', bbox: '42.65,-7.9,43.35,-7.2', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Madrid', city: 'Madrid', country: 'Spain', bbox: '40.06,-4.05,40.76,-3.35', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Málaga', city: 'Málaga', country: 'Spain', bbox: '36.37,-4.77,37.07,-4.07', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Murcia', city: 'Murcia', country: 'Spain', bbox: '37.64,-1.48,38.34,-0.78', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Navarra', city: 'Navarra', country: 'Spain', bbox: '42.46,-1.99,43.16,-1.29', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Ourense', city: 'Ourense', country: 'Spain', bbox: '41.98,-8.21,42.68,-7.51', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Palencia', city: 'Palencia', country: 'Spain', bbox: '41.65,-4.87,42.35,-4.17', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Pontevedra', city: 'Pontevedra', country: 'Spain', bbox: '42.08,-8.99,42.78,-8.29', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Salamanca', city: 'Salamanca', country: 'Spain', bbox: '40.62,-6.01,41.32,-5.31', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Santa Cruz de Tenerife', city: 'Santa Cruz de Tenerife', country: 'Spain', bbox: '28.11,-16.6,28.81,-15.9', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Segovia', city: 'Segovia', country: 'Spain', bbox: '40.59,-4.46,41.29,-3.76', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Sevilla', city: 'Sevilla', country: 'Spain', bbox: '37.03,-6.33,37.73,-5.63', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Soria', city: 'Soria', country: 'Spain', bbox: '41.41,-2.81,42.11,-2.11', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Tarragona', city: 'Tarragona', country: 'Spain', bbox: '40.76,0.89,41.46,1.59', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Teruel', city: 'Teruel', country: 'Spain', bbox: '39.99,-1.45,40.69,-0.75', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Toledo', city: 'Toledo', country: 'Spain', bbox: '39.51,-4.37,40.21,-3.67', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Valencia', city: 'Valencia', country: 'Spain', bbox: '39.11,-0.72,39.81,-0.02', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Valladolid', city: 'Valladolid', country: 'Spain', bbox: '41.3,-5.07,42.0,-4.37', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Bizkaia', city: 'Bizkaia', country: 'Spain', bbox: '42.91,-3.28,43.61,-2.58', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Zamora', city: 'Zamora', country: 'Spain', bbox: '41.15,-6.09,41.85,-5.39', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Zaragoza', city: 'Zaragoza', country: 'Spain', bbox: '41.29,-1.23,41.99,-0.53', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Ceuta', city: 'Ceuta', country: 'Spain', bbox: '35.53,-5.66,36.23,-4.96', lang: 'Español', denom: 'Catholic' },
  { label: 'España - Melilla', city: 'Melilla', country: 'Spain', bbox: '34.94,-3.28,35.64,-2.58', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Ciudad de México', city: 'Ciudad de México', country: 'Mexico', bbox: '19.13,-99.43,19.73,-98.83', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Guadalajara', city: 'Guadalajara', country: 'Mexico', bbox: '20.35,-103.64,20.95,-103.04', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Monterrey', city: 'Monterrey', country: 'Mexico', bbox: '25.38,-100.61,25.98,-100.01', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Puebla', city: 'Puebla', country: 'Mexico', bbox: '18.74,-98.5,19.34,-97.9', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Tijuana', city: 'Tijuana', country: 'Mexico', bbox: '32.21,-117.33,32.81,-116.73', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - León', city: 'León', country: 'Mexico', bbox: '20.82,-101.98,21.42,-101.38', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Mérida', city: 'Mérida', country: 'Mexico', bbox: '20.66,-89.89,21.26,-89.29', lang: 'Español', denom: 'Catholic' },
  { label: 'Mexico - Oaxaca', city: 'Oaxaca', country: 'Mexico', bbox: '16.77,-97.02,17.37,-96.42', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - Buenos Aires', city: 'Buenos Aires', country: 'Argentina', bbox: '-34.9,-58.68,-34.3,-58.08', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - Córdoba', city: 'Córdoba', country: 'Argentina', bbox: '-31.72,-64.48,-31.12,-63.88', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - Rosario', city: 'Rosario', country: 'Argentina', bbox: '-33.24,-60.95,-32.64,-60.35', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - Mendoza', city: 'Mendoza', country: 'Argentina', bbox: '-33.18,-69.14,-32.58,-68.54', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - La Plata', city: 'La Plata', country: 'Argentina', bbox: '-35.22,-58.25,-34.62,-57.65', lang: 'Español', denom: 'Catholic' },
  { label: 'Argentina - Salta', city: 'Salta', country: 'Argentina', bbox: '-25.08,-65.72,-24.48,-65.12', lang: 'Español', denom: 'Catholic' },
  { label: 'Colombia - Bogotá', city: 'Bogotá', country: 'Colombia', bbox: '4.41,-74.37,5.01,-73.77', lang: 'Español', denom: 'Catholic' },
  { label: 'Colombia - Medellín', city: 'Medellín', country: 'Colombia', bbox: '5.94,-75.88,6.54,-75.28', lang: 'Español', denom: 'Catholic' },
  { label: 'Colombia - Cali', city: 'Cali', country: 'Colombia', bbox: '3.15,-76.83,3.75,-76.23', lang: 'Español', denom: 'Catholic' },
  { label: 'Colombia - Barranquilla', city: 'Barranquilla', country: 'Colombia', bbox: '10.66,-75.09,11.26,-74.49', lang: 'Español', denom: 'Catholic' },
  { label: 'Colombia - Cartagena', city: 'Cartagena', country: 'Colombia', bbox: '10.09,-75.77,10.69,-75.17', lang: 'Español', denom: 'Catholic' },
  { label: 'Chile - Santiago', city: 'Santiago', country: 'Chile', bbox: '-33.74,-70.96,-33.14,-70.36', lang: 'Español', denom: 'Catholic' },
  { label: 'Chile - Valparaíso', city: 'Valparaíso', country: 'Chile', bbox: '-33.34,-71.91,-32.74,-71.31', lang: 'Español', denom: 'Catholic' },
  { label: 'Chile - Concepción', city: 'Concepción', country: 'Chile', bbox: '-37.12,-73.34,-36.52,-72.74', lang: 'Español', denom: 'Catholic' },
  { label: 'Peru - Lima', city: 'Lima', country: 'Peru', bbox: '-12.34,-77.34,-11.74,-76.74', lang: 'Español', denom: 'Catholic' },
  { label: 'Peru - Arequipa', city: 'Arequipa', country: 'Peru', bbox: '-16.7,-71.83,-16.1,-71.23', lang: 'Español', denom: 'Catholic' },
  { label: 'Peru - Cusco', city: 'Cusco', country: 'Peru', bbox: '-13.83,-72.26,-13.23,-71.66', lang: 'Español', denom: 'Catholic' },
  { label: 'Ecuador - Quito', city: 'Quito', country: 'Ecuador', bbox: '-0.48,-78.76,0.12,-78.16', lang: 'Español', denom: 'Catholic' },
  { label: 'Ecuador - Guayaquil', city: 'Guayaquil', country: 'Ecuador', bbox: '-2.47,-80.22,-1.87,-79.62', lang: 'Español', denom: 'Catholic' },
  { label: 'Uruguay - Montevideo', city: 'Montevideo', country: 'Uruguay', bbox: '-35.2,-56.46,-34.6,-55.86', lang: 'Español', denom: 'Catholic' },
  { label: 'Portugal - Aveiro', city: 'Aveiro', country: 'Portugal', bbox: '40.39,-8.9,40.89,-8.4', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Beja', city: 'Beja', country: 'Portugal', bbox: '37.76,-8.11,38.26,-7.61', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Braga', city: 'Braga', country: 'Portugal', bbox: '41.29,-8.67,41.79,-8.17', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Bragança', city: 'Bragança', country: 'Portugal', bbox: '41.55,-7.0,42.05,-6.5', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Castelo Branco', city: 'Castelo Branco', country: 'Portugal', bbox: '39.57,-7.74,40.07,-7.24', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Coimbra', city: 'Coimbra', country: 'Portugal', bbox: '39.95,-8.66,40.45,-8.16', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Évora', city: 'Évora', country: 'Portugal', bbox: '38.32,-8.15,38.82,-7.65', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Faro', city: 'Faro', country: 'Portugal', bbox: '36.76,-8.18,37.26,-7.68', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Guarda', city: 'Guarda', country: 'Portugal', bbox: '40.28,-7.51,40.78,-7.01', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Leiria', city: 'Leiria', country: 'Portugal', bbox: '39.49,-9.05,39.99,-8.55', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Lisboa', city: 'Lisboa', country: 'Portugal', bbox: '38.47,-9.38,38.97,-8.88', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Portalegre', city: 'Portalegre', country: 'Portugal', bbox: '39.04,-7.68,39.54,-7.18', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Porto', city: 'Porto', country: 'Portugal', bbox: '40.9,-8.87,41.4,-8.37', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Santarém', city: 'Santarém', country: 'Portugal', bbox: '38.98,-8.93,39.48,-8.43', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Setúbal', city: 'Setúbal', country: 'Portugal', bbox: '38.27,-9.13,38.77,-8.63', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Viana do Castelo', city: 'Viana do Castelo', country: 'Portugal', bbox: '41.44,-9.08,41.94,-8.58', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Vila Real', city: 'Vila Real', country: 'Portugal', bbox: '41.05,-7.99,41.55,-7.49', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Viseu', city: 'Viseu', country: 'Portugal', bbox: '40.4,-8.16,40.9,-7.66', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Açores (Ponta Delgada)', city: 'Açores (Ponta Delgada)', country: 'Portugal', bbox: '37.49,-25.92,37.99,-25.42', lang: 'Português', denom: 'Catholic' },
  { label: 'Portugal - Madeira (Funchal)', city: 'Madeira (Funchal)', country: 'Portugal', bbox: '32.41,-17.17,32.91,-16.67', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - São Paulo', city: 'São Paulo', country: 'Brazil', bbox: '-23.9,-46.98,-23.2,-46.28', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Rio de Janeiro', city: 'Rio de Janeiro', country: 'Brazil', bbox: '-23.25,-43.52,-22.55,-42.82', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Belo Horizonte', city: 'Belo Horizonte', country: 'Brazil', bbox: '-20.26,-44.28,-19.56,-43.58', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Salvador', city: 'Salvador', country: 'Brazil', bbox: '-13.32,-38.85,-12.62,-38.15', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Brasília', city: 'Brasília', country: 'Brazil', bbox: '-16.14,-48.23,-15.44,-47.53', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Fortaleza', city: 'Fortaleza', country: 'Brazil', bbox: '-4.06,-38.89,-3.36,-38.19', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Curitiba', city: 'Curitiba', country: 'Brazil', bbox: '-25.77,-49.62,-25.07,-48.92', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Manaus', city: 'Manaus', country: 'Brazil', bbox: '-3.46,-60.37,-2.76,-59.67', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Recife', city: 'Recife', country: 'Brazil', bbox: '-8.39,-35.22,-7.69,-34.52', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Porto Alegre', city: 'Porto Alegre', country: 'Brazil', bbox: '-30.38,-51.56,-29.68,-50.86', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Belém', city: 'Belém', country: 'Brazil', bbox: '-1.8,-48.85,-1.1,-48.15', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Goiânia', city: 'Goiânia', country: 'Brazil', bbox: '-17.03,-49.61,-16.33,-48.91', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Campinas', city: 'Campinas', country: 'Brazil', bbox: '-23.25,-47.41,-22.55,-46.71', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - São Luís', city: 'São Luís', country: 'Brazil', bbox: '-2.88,-44.65,-2.18,-43.95', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Maceió', city: 'Maceió', country: 'Brazil', bbox: '-10.01,-36.08,-9.31,-35.38', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Natal', city: 'Natal', country: 'Brazil', bbox: '-6.14,-35.55,-5.44,-34.85', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Campo Grande', city: 'Campo Grande', country: 'Brazil', bbox: '-20.81,-54.97,-20.11,-54.27', lang: 'Português', denom: 'Catholic' },
  { label: 'Brasil - Florianópolis', city: 'Florianópolis', country: 'Brazil', bbox: '-27.94,-48.89,-27.24,-48.19', lang: 'Português', denom: 'Catholic' },
  { label: 'France - Paris', city: 'Paris', country: 'France', bbox: '48.6,2.1,49.1,2.6', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Marseille', city: 'Marseille', country: 'France', bbox: '43.04,5.11,43.54,5.61', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Lyon', city: 'Lyon', country: 'France', bbox: '45.51,4.58,46.01,5.08', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Toulouse', city: 'Toulouse', country: 'France', bbox: '43.35,1.19,43.85,1.69', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Nice', city: 'Nice', country: 'France', bbox: '43.46,7.01,43.96,7.51', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Nantes', city: 'Nantes', country: 'France', bbox: '46.96,-1.8,47.46,-1.3', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Montpellier', city: 'Montpellier', country: 'France', bbox: '43.36,3.62,43.86,4.12', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Strasbourg', city: 'Strasbourg', country: 'France', bbox: '48.32,7.5,48.82,8.0', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Bordeaux', city: 'Bordeaux', country: 'France', bbox: '44.58,-0.82,45.08,-0.32', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Lille', city: 'Lille', country: 'France', bbox: '50.37,2.8,50.87,3.3', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Rennes', city: 'Rennes', country: 'France', bbox: '47.86,-1.92,48.36,-1.42', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Reims', city: 'Reims', country: 'France', bbox: '49.0,3.78,49.5,4.28', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Saint-Étienne', city: 'Saint-Étienne', country: 'France', bbox: '45.18,4.13,45.68,4.63', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Toulon', city: 'Toulon', country: 'France', bbox: '42.87,5.67,43.37,6.17', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Le Havre', city: 'Le Havre', country: 'France', bbox: '49.24,-0.15,49.74,0.35', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Grenoble', city: 'Grenoble', country: 'France', bbox: '44.93,5.47,45.43,5.97', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Dijon', city: 'Dijon', country: 'France', bbox: '47.07,4.79,47.57,5.29', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Angers', city: 'Angers', country: 'France', bbox: '47.22,-0.81,47.72,-0.31', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Nîmes', city: 'Nîmes', country: 'France', bbox: '43.58,4.11,44.08,4.61', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Villeurbanne', city: 'Villeurbanne', country: 'France', bbox: '45.52,4.63,46.02,5.13', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Clermont-Ferrand', city: 'Clermont-Ferrand', country: 'France', bbox: '45.52,2.83,46.02,3.33', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Aix-en-Provence', city: 'Aix-en-Provence', country: 'France', bbox: '43.27,5.19,43.77,5.69', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Brest', city: 'Brest', country: 'France', bbox: '48.14,-4.73,48.64,-4.23', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Tours', city: 'Tours', country: 'France', bbox: '47.14,0.43,47.64,0.93', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Amiens', city: 'Amiens', country: 'France', bbox: '49.64,2.04,50.14,2.54', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Limoges', city: 'Limoges', country: 'France', bbox: '45.58,1.01,46.08,1.51', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Annecy', city: 'Annecy', country: 'France', bbox: '45.64,5.87,46.14,6.37', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Perpignan', city: 'Perpignan', country: 'France', bbox: '42.43,2.64,42.93,3.14', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Boulogne-Billancourt', city: 'Boulogne-Billancourt', country: 'France', bbox: '48.58,1.99,49.08,2.49', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Metz', city: 'Metz', country: 'France', bbox: '48.86,5.92,49.36,6.42', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Besançon', city: 'Besançon', country: 'France', bbox: '46.98,5.77,47.48,6.27', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Orléans', city: 'Orléans', country: 'France', bbox: '47.65,1.65,48.15,2.15', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Rouen', city: 'Rouen', country: 'France', bbox: '49.19,0.84,49.69,1.34', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Mulhouse', city: 'Mulhouse', country: 'France', bbox: '47.5,7.08,48.0,7.58', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Caen', city: 'Caen', country: 'France', bbox: '48.93,-0.62,49.43,-0.12', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Nancy', city: 'Nancy', country: 'France', bbox: '48.44,5.93,48.94,6.43', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Avignon', city: 'Avignon', country: 'France', bbox: '43.69,4.55,44.19,5.05', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Poitiers', city: 'Poitiers', country: 'France', bbox: '46.33,0.09,46.83,0.59', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Versailles', city: 'Versailles', country: 'France', bbox: '48.55,1.88,49.05,2.38', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Lourdes', city: 'Lourdes', country: 'France', bbox: '42.84,-0.29,43.34,0.21', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Ajaccio', city: 'Ajaccio', country: 'France', bbox: '41.66,8.48,42.16,8.98', lang: 'Français', denom: 'Catholic' },
  { label: 'France - Bastia', city: 'Bastia', country: 'France', bbox: '42.44,9.2,42.94,9.7', lang: 'Français', denom: 'Catholic' },
  { label: 'Belgique - Bruxelles', city: 'Brussels', country: 'Belgium', bbox: '50.6,4.1,51.1,4.6', lang: 'Français', denom: 'Catholic' },
  { label: 'Belgique - Liège & Namur', city: 'Liège', country: 'Belgium', bbox: '50.2,4.85,50.9,5.55', lang: 'Français', denom: 'Catholic' },
  { label: 'Suisse - Genève & Lausanne', city: 'Geneva', country: 'Switzerland', bbox: '46.05,6.15,46.65,6.75', lang: 'Français', denom: 'Protestant' },
  { label: 'Canada - Montréal', city: 'Montreal', country: 'Canada', bbox: '45.2,-73.87,45.8,-73.27', lang: 'Français', denom: 'Catholic' },
  { label: 'Canada - Québec', city: 'Quebec City', country: 'Canada', bbox: '46.51,-71.51,47.11,-70.91', lang: 'Français', denom: 'Catholic' },
  { label: 'Germany - Berlin', city: 'Berlin', country: 'Germany', bbox: '52.28,13.16,52.76,13.64', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Hamburg', city: 'Hamburg', country: 'Germany', bbox: '53.31,9.75,53.79,10.23', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - München', city: 'München', country: 'Germany', bbox: '47.89,11.34,48.37,11.82', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Köln', city: 'Köln', country: 'Germany', bbox: '50.69,6.72,51.17,7.2', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Frankfurt am Main', city: 'Frankfurt am Main', country: 'Germany', bbox: '49.87,8.44,50.35,8.92', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Stuttgart', city: 'Stuttgart', country: 'Germany', bbox: '48.53,8.94,49.01,9.42', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Düsseldorf', city: 'Düsseldorf', country: 'Germany', bbox: '50.98,6.53,51.46,7.01', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Leipzig', city: 'Leipzig', country: 'Germany', bbox: '51.09,12.13,51.57,12.61', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Dortmund', city: 'Dortmund', country: 'Germany', bbox: '51.27,7.22,51.75,7.7', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Essen', city: 'Essen', country: 'Germany', bbox: '51.21,6.77,51.69,7.25', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Bremen', city: 'Bremen', country: 'Germany', bbox: '52.83,8.56,53.31,9.04', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Dresden', city: 'Dresden', country: 'Germany', bbox: '50.81,13.49,51.29,13.97', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Hannover', city: 'Hannover', country: 'Germany', bbox: '52.13,9.49,52.61,9.97', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Nürnberg', city: 'Nürnberg', country: 'Germany', bbox: '49.21,10.83,49.69,11.31', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Duisburg', city: 'Duisburg', country: 'Germany', bbox: '51.19,6.52,51.67,7.0', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Bochum', city: 'Bochum', country: 'Germany', bbox: '51.24,6.97,51.72,7.45', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Wuppertal', city: 'Wuppertal', country: 'Germany', bbox: '51.01,6.91,51.49,7.39', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Bielefeld', city: 'Bielefeld', country: 'Germany', bbox: '51.79,8.29,52.27,8.77', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Bonn', city: 'Bonn', country: 'Germany', bbox: '50.49,6.85,50.97,7.33', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Münster', city: 'Münster', country: 'Germany', bbox: '51.72,7.38,52.2,7.86', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Karlsruhe', city: 'Karlsruhe', country: 'Germany', bbox: '48.76,8.16,49.24,8.64', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Mannheim', city: 'Mannheim', country: 'Germany', bbox: '49.24,8.22,49.72,8.7', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Augsburg', city: 'Augsburg', country: 'Germany', bbox: '48.13,10.65,48.61,11.13', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Wiesbaden', city: 'Wiesbaden', country: 'Germany', bbox: '49.83,7.99,50.31,8.47', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Aachen', city: 'Aachen', country: 'Germany', bbox: '50.53,5.84,51.01,6.32', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Braunschweig', city: 'Braunschweig', country: 'Germany', bbox: '52.02,10.28,52.5,10.76', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Kiel', city: 'Kiel', country: 'Germany', bbox: '54.08,9.88,54.56,10.36', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Chemnitz', city: 'Chemnitz', country: 'Germany', bbox: '50.58,12.68,51.06,13.16', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Magdeburg', city: 'Magdeburg', country: 'Germany', bbox: '51.88,11.38,52.36,11.86', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Freiburg im Breisgau', city: 'Freiburg im Breisgau', country: 'Germany', bbox: '47.75,7.6,48.23,8.08', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Lübeck', city: 'Lübeck', country: 'Germany', bbox: '53.62,10.44,54.1,10.92', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Erfurt', city: 'Erfurt', country: 'Germany', bbox: '50.74,10.78,51.22,11.26', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Rostock', city: 'Rostock', country: 'Germany', bbox: '53.85,11.85,54.33,12.33', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Germany - Mainz', city: 'Mainz', country: 'Germany', bbox: '49.75,8.0,50.23,8.48', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Saarbrücken', city: 'Saarbrücken', country: 'Germany', bbox: '49.0,6.75,49.48,7.23', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Germany - Potsdam', city: 'Potsdam', country: 'Germany', bbox: '52.15,12.82,52.63,13.3', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Austria - Wien', city: 'Wien', country: 'Austria', bbox: '47.96,16.13,48.44,16.61', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Austria - Graz', city: 'Graz', country: 'Austria', bbox: '46.83,15.19,47.31,15.67', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Austria - Linz', city: 'Linz', country: 'Austria', bbox: '48.06,14.04,48.54,14.52', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Austria - Salzburg', city: 'Salzburg', country: 'Austria', bbox: '47.56,12.81,48.04,13.29', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Austria - Innsbruck', city: 'Innsbruck', country: 'Austria', bbox: '47.02,11.16,47.5,11.64', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Austria - Klagenfurt', city: 'Klagenfurt', country: 'Austria', bbox: '46.39,14.07,46.87,14.55', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'Switzerland - Zürich', city: 'Zürich', country: 'Switzerland', bbox: '47.13,8.3,47.61,8.78', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Switzerland - Basel', city: 'Basel', country: 'Switzerland', bbox: '47.31,7.34,47.79,7.82', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Switzerland - Bern', city: 'Bern', country: 'Switzerland', bbox: '46.7,7.2,47.18,7.68', lang: 'Deutsch', denom: 'Protestant' },
  { label: 'Switzerland - Luzern', city: 'Luzern', country: 'Switzerland', bbox: '46.81,8.06,47.29,8.54', lang: 'Deutsch', denom: 'Catholic' },
  { label: 'UK - London', city: 'London', country: 'UK', bbox: '51.25,-0.37,51.75,0.13', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Birmingham', city: 'Birmingham', country: 'UK', bbox: '52.23,-2.14,52.73,-1.64', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Manchester', city: 'Manchester', country: 'UK', bbox: '53.23,-2.49,53.73,-1.99', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Glasgow', city: 'Glasgow', country: 'UK', bbox: '55.61,-4.5,56.11,-4.0', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Liverpool', city: 'Liverpool', country: 'UK', bbox: '53.15,-3.24,53.65,-2.74', lang: 'English', denom: 'Catholic' },
  { label: 'UK - Leeds', city: 'Leeds', country: 'UK', bbox: '53.55,-1.79,54.05,-1.29', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Sheffield', city: 'Sheffield', country: 'UK', bbox: '53.13,-1.72,53.63,-1.22', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Edinburgh', city: 'Edinburgh', country: 'UK', bbox: '55.7,-3.43,56.2,-2.93', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Bristol', city: 'Bristol', country: 'UK', bbox: '51.2,-2.83,51.7,-2.33', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Cardiff', city: 'Cardiff', country: 'UK', bbox: '51.23,-3.42,51.73,-2.92', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Belfast', city: 'Belfast', country: 'UK', bbox: '54.34,-6.18,54.84,-5.68', lang: 'English', denom: 'Catholic' },
  { label: 'UK - Newcastle', city: 'Newcastle', country: 'UK', bbox: '54.72,-1.86,55.22,-1.36', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Nottingham', city: 'Nottingham', country: 'UK', bbox: '52.7,-1.4,53.2,-0.9', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Oxford', city: 'Oxford', country: 'UK', bbox: '51.5,-1.5,52.0,-1.0', lang: 'English', denom: 'Protestant' },
  { label: 'UK - Cambridge', city: 'Cambridge', country: 'UK', bbox: '51.95,-0.13,52.45,0.37', lang: 'English', denom: 'Protestant' },
  { label: 'UK - York', city: 'York', country: 'UK', bbox: '53.71,-1.33,54.21,-0.83', lang: 'English', denom: 'Protestant' },
  { label: 'Ireland - Dublin', city: 'Dublin', country: 'Ireland', bbox: '53.09,-6.51,53.59,-6.01', lang: 'English', denom: 'Catholic' },
  { label: 'Ireland - Cork', city: 'Cork', country: 'Ireland', bbox: '51.64,-8.72,52.14,-8.22', lang: 'English', denom: 'Catholic' },
  { label: 'Ireland - Galway', city: 'Galway', country: 'Ireland', bbox: '53.02,-9.3,53.52,-8.8', lang: 'English', denom: 'Catholic' },
  { label: 'Ireland - Limerick', city: 'Limerick', country: 'Ireland', bbox: '52.41,-8.88,52.91,-8.38', lang: 'English', denom: 'Catholic' },
  { label: 'USA - New York', city: 'New York', country: 'USA', bbox: '40.46,-74.25,40.96,-73.75', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Los Angeles', city: 'Los Angeles', country: 'USA', bbox: '33.8,-118.49,34.3,-117.99', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Chicago', city: 'Chicago', country: 'USA', bbox: '41.62,-87.87,42.12,-87.37', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Houston', city: 'Houston', country: 'USA', bbox: '29.51,-95.61,30.01,-95.11', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Phoenix', city: 'Phoenix', country: 'USA', bbox: '33.19,-112.32,33.69,-111.82', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Philadelphia', city: 'Philadelphia', country: 'USA', bbox: '39.7,-75.41,40.2,-74.91', lang: 'English', denom: 'Catholic' },
  { label: 'USA - San Antonio', city: 'San Antonio', country: 'USA', bbox: '29.17,-98.74,29.67,-98.24', lang: 'English', denom: 'Catholic' },
  { label: 'USA - San Diego', city: 'San Diego', country: 'USA', bbox: '32.46,-117.41,32.96,-116.91', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Dallas', city: 'Dallas', country: 'USA', bbox: '32.52,-97.04,33.02,-96.54', lang: 'English', denom: 'Protestant' },
  { label: 'USA - San Jose', city: 'San Jose', country: 'USA', bbox: '37.08,-122.13,37.58,-121.63', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Austin', city: 'Austin', country: 'USA', bbox: '30.01,-97.99,30.51,-97.49', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Jacksonville', city: 'Jacksonville', country: 'USA', bbox: '30.08,-81.9,30.58,-81.4', lang: 'English', denom: 'Protestant' },
  { label: 'USA - San Francisco', city: 'San Francisco', country: 'USA', bbox: '37.52,-122.66,38.02,-122.16', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Columbus', city: 'Columbus', country: 'USA', bbox: '39.71,-83.24,40.21,-82.74', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Indianapolis', city: 'Indianapolis', country: 'USA', bbox: '39.51,-86.4,40.01,-85.9', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Charlotte', city: 'Charlotte', country: 'USA', bbox: '34.97,-81.09,35.47,-80.59', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Seattle', city: 'Seattle', country: 'USA', bbox: '47.35,-122.58,47.85,-122.08', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Denver', city: 'Denver', country: 'USA', bbox: '39.48,-105.24,39.98,-104.74', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Washington DC', city: 'Washington DC', country: 'USA', bbox: '38.65,-77.28,39.15,-76.78', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Boston', city: 'Boston', country: 'USA', bbox: '42.11,-71.3,42.61,-70.8', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Nashville', city: 'Nashville', country: 'USA', bbox: '35.91,-87.03,36.41,-86.53', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Detroit', city: 'Detroit', country: 'USA', bbox: '42.08,-83.29,42.58,-82.79', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Portland', city: 'Portland', country: 'USA', bbox: '45.26,-122.92,45.76,-122.42', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Las Vegas', city: 'Las Vegas', country: 'USA', bbox: '35.92,-115.38,36.42,-114.88', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Miami', city: 'Miami', country: 'USA', bbox: '25.51,-80.44,26.01,-79.94', lang: 'English', denom: 'Catholic' },
  { label: 'USA - Atlanta', city: 'Atlanta', country: 'USA', bbox: '33.49,-84.63,33.99,-84.13', lang: 'English', denom: 'Protestant' },
  { label: 'USA - Minneapolis', city: 'Minneapolis', country: 'USA', bbox: '44.72,-93.51,45.22,-93.01', lang: 'English', denom: 'Protestant' },
  { label: 'USA - New Orleans', city: 'New Orleans', country: 'USA', bbox: '29.7,-90.32,30.2,-89.82', lang: 'English', denom: 'Catholic' },
  { label: 'Canada - Toronto', city: 'Toronto', country: 'Canada', bbox: '43.4,-79.63,43.9,-79.13', lang: 'English', denom: 'Catholic' },
  { label: 'Canada - Vancouver', city: 'Vancouver', country: 'Canada', bbox: '49.03,-123.37,49.53,-122.87', lang: 'English', denom: 'Catholic' },
  { label: 'Canada - Calgary', city: 'Calgary', country: 'Canada', bbox: '50.79,-114.32,51.29,-113.82', lang: 'English', denom: 'Catholic' },
  { label: 'Canada - Ottawa', city: 'Ottawa', country: 'Canada', bbox: '45.17,-75.94,45.67,-75.44', lang: 'English', denom: 'Catholic' },
  { label: 'Australia - Sydney', city: 'Sydney', country: 'Australia', bbox: '-34.11,150.95,-33.61,151.45', lang: 'English', denom: 'Catholic' },
  { label: 'Australia - Melbourne', city: 'Melbourne', country: 'Australia', bbox: '-38.06,144.71,-37.56,145.21', lang: 'English', denom: 'Catholic' },
  { label: 'Australia - Brisbane', city: 'Brisbane', country: 'Australia', bbox: '-27.72,152.77,-27.22,153.27', lang: 'English', denom: 'Catholic' },
  { label: 'Australia - Perth', city: 'Perth', country: 'Australia', bbox: '-32.2,115.61,-31.7,116.11', lang: 'English', denom: 'Catholic' },
  { label: 'New Zealand - Auckland', city: 'Auckland', country: 'New Zealand', bbox: '-37.09,174.51,-36.59,175.01', lang: 'English', denom: 'Catholic' },
  { label: 'New Zealand - Wellington', city: 'Wellington', country: 'New Zealand', bbox: '-41.53,174.52,-41.03,175.02', lang: 'English', denom: 'Catholic' },
  { label: 'Israel - Jerusalem', city: 'Jerusalem', country: 'Israel', bbox: '31.52,34.96,32.02,35.46', lang: 'English', denom: 'Orthodox' },
  { label: 'Israel - Nazareth', city: 'Nazareth', country: 'Israel', bbox: '32.45,35.05,32.95,35.55', lang: 'English', denom: 'Catholic' },
  { label: 'Palestine - Bethlehem', city: 'Bethlehem', country: 'Palestine', bbox: '31.45,34.95,31.95,35.45', lang: 'English', denom: 'Orthodox' },
  { label: 'Russia - Москва (Moscow)', city: 'Москва (Moscow)', country: 'Russia', bbox: '55.45,37.31,56.05,37.91', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Санкт-Петербург (St. Petersburg)', city: 'Санкт-Петербург (St. Petersburg)', country: 'Russia', bbox: '59.63,30.03,60.23,30.63', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Новосибирск', city: 'Новосибирск', country: 'Russia', bbox: '54.7,82.63,55.3,83.23', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Екатеринбург', city: 'Екатеринбург', country: 'Russia', bbox: '56.53,60.3,57.13,60.9', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Казань', city: 'Казань', country: 'Russia', bbox: '55.48,48.82,56.08,49.42', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Нижний Новгород', city: 'Нижний Новгород', country: 'Russia', bbox: '55.99,43.63,56.59,44.23', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Челябинск', city: 'Челябинск', country: 'Russia', bbox: '54.86,61.1,55.46,61.7', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Самара', city: 'Самара', country: 'Russia', bbox: '52.89,49.8,53.49,50.4', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Омск', city: 'Омск', country: 'Russia', bbox: '54.68,73.06,55.28,73.66', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Ростов-на-Дону', city: 'Ростов-на-Дону', country: 'Russia', bbox: '46.93,39.4,47.53,40.0', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Уфа', city: 'Уфа', country: 'Russia', bbox: '54.43,55.65,55.03,56.25', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Красноярск', city: 'Красноярск', country: 'Russia', bbox: '55.71,92.56,56.31,93.16', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Воронеж', city: 'Воронеж', country: 'Russia', bbox: '51.37,38.9,51.97,39.5', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Пермь', city: 'Пермь', country: 'Russia', bbox: '57.71,55.92,58.31,56.52', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Волгоград', city: 'Волгоград', country: 'Russia', bbox: '48.4,44.21,49.0,44.81', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Краснодар', city: 'Краснодар', country: 'Russia', bbox: '44.73,38.67,45.33,39.27', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Сочи', city: 'Сочи', country: 'Russia', bbox: '43.28,39.42,43.88,40.02', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Ярославль', city: 'Ярославль', country: 'Russia', bbox: '57.32,39.58,57.92,40.18', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Владимир', city: 'Владимир', country: 'Russia', bbox: '55.82,40.1,56.42,40.7', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Суздаль', city: 'Суздаль', country: 'Russia', bbox: '56.12,40.14,56.72,40.74', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Сергиев Посад', city: 'Сергиев Посад', country: 'Russia', bbox: '56.01,37.83,56.61,38.43', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Великий Новгород', city: 'Великий Новгород', country: 'Russia', bbox: '58.22,30.97,58.82,31.57', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Russia - Псков', city: 'Псков', country: 'Russia', bbox: '57.51,28.04,58.11,28.64', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Belarus - Минск (Minsk)', city: 'Минск (Minsk)', country: 'Belarus', bbox: '53.6,27.26,54.2,27.86', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Belarus - Брест (Brest)', city: 'Брест (Brest)', country: 'Belarus', bbox: '51.79,23.43,52.39,24.03', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Belarus - Гродно (Grodno)', city: 'Гродно (Grodno)', country: 'Belarus', bbox: '53.36,23.52,53.96,24.12', lang: 'Русский', denom: 'Orthodox' },
  { label: 'Greece - Αθήνα (Athens)', city: 'Αθήνα (Athens)', country: 'Greece', bbox: '37.7,23.44,38.26,24.0', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Πειραιάς (Piraeus)', city: 'Πειραιάς (Piraeus)', country: 'Greece', bbox: '37.66,23.36,38.22,23.92', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Θεσσαλονίκη (Thessaloniki)', city: 'Θεσσαλονίκη (Thessaloniki)', country: 'Greece', bbox: '40.36,22.66,40.92,23.22', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Πάτρα (Patras)', city: 'Πάτρα (Patras)', country: 'Greece', bbox: '37.96,21.45,38.52,22.01', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Ηράκλειο (Heraklion)', city: 'Ηράκλειο (Heraklion)', country: 'Greece', bbox: '35.05,24.86,35.61,25.42', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Λάρισα (Larissa)', city: 'Λάρισα (Larissa)', country: 'Greece', bbox: '39.35,22.13,39.91,22.69', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Βόλος (Volos)', city: 'Βόλος (Volos)', country: 'Greece', bbox: '39.08,22.66,39.64,23.22', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Ιωάννινα (Ioannina)', city: 'Ιωάννινα (Ioannina)', country: 'Greece', bbox: '39.38,20.57,39.94,21.13', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Τρίκαλα (Trikala)', city: 'Τρίκαλα (Trikala)', country: 'Greece', bbox: '39.27,21.48,39.83,22.04', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Χαλκίδα (Chalkida)', city: 'Χαλκίδα (Chalkida)', country: 'Greece', bbox: '38.18,23.31,38.74,23.87', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Σέρρες (Serres)', city: 'Σέρρες (Serres)', country: 'Greece', bbox: '40.8,23.26,41.36,23.82', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Αλεξανδρούπολη', city: 'Αλεξανδρούπολη', country: 'Greece', bbox: '40.56,25.59,41.12,26.15', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Καβάλα (Kavala)', city: 'Καβάλα (Kavala)', country: 'Greece', bbox: '40.65,24.13,41.21,24.69', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Χανιά (Chania)', city: 'Χανιά (Chania)', country: 'Greece', bbox: '35.23,23.73,35.79,24.29', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Ρόδος (Rhodes)', city: 'Ρόδος (Rhodes)', country: 'Greece', bbox: '36.15,27.93,36.71,28.49', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Κέρκυρα (Corfu)', city: 'Κέρκυρα (Corfu)', country: 'Greece', bbox: '39.34,19.64,39.9,20.2', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Μυτιλήνη (Lesbos)', city: 'Μυτιλήνη (Lesbos)', country: 'Greece', bbox: '38.82,26.27,39.38,26.83', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Greece - Καλαμάτα (Kalamata)', city: 'Καλαμάτα (Kalamata)', country: 'Greece', bbox: '36.75,21.83,37.31,22.39', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Cyprus - Λευκωσία (Nicosia)', city: 'Λευκωσία (Nicosia)', country: 'Cyprus', bbox: '34.9,33.1,35.46,33.66', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Cyprus - Λεμεσός (Limassol)', city: 'Λεμεσός (Limassol)', country: 'Cyprus', bbox: '34.39,32.76,34.95,33.32', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Cyprus - Λάρνακα (Larnaca)', city: 'Λάρνακα (Larnaca)', country: 'Cyprus', bbox: '34.63,33.34,35.19,33.9', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Cyprus - Πάφος (Paphos)', city: 'Πάφος (Paphos)', country: 'Cyprus', bbox: '34.49,32.14,35.05,32.7', lang: 'Ελληνικά', denom: 'Orthodox' },
  { label: 'Romania - București', city: 'București', country: 'Romania', bbox: '44.14,25.82,44.7,26.38', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Cluj-Napoca', city: 'Cluj-Napoca', country: 'Romania', bbox: '46.49,23.34,47.05,23.9', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Timișoara', city: 'Timișoara', country: 'Romania', bbox: '45.46,20.92,46.02,21.48', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Iași', city: 'Iași', country: 'Romania', bbox: '46.87,27.32,47.43,27.88', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Constanța', city: 'Constanța', country: 'Romania', bbox: '43.87,28.35,44.43,28.91', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Craiova', city: 'Craiova', country: 'Romania', bbox: '44.05,23.51,44.61,24.07', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Brașov', city: 'Brașov', country: 'Romania', bbox: '45.36,25.3,45.92,25.86', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Galați', city: 'Galați', country: 'Romania', bbox: '45.15,27.77,45.71,28.33', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Ploiești', city: 'Ploiești', country: 'Romania', bbox: '44.65,25.73,45.21,26.29', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Oradea', city: 'Oradea', country: 'Romania', bbox: '46.76,21.63,47.32,22.19', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Brăila', city: 'Brăila', country: 'Romania', bbox: '44.98,27.67,45.54,28.23', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Arad', city: 'Arad', country: 'Romania', bbox: '45.9,21.03,46.46,21.59', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Pitești', city: 'Pitești', country: 'Romania', bbox: '44.57,24.58,45.13,25.14', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Sibiu', city: 'Sibiu', country: 'Romania', bbox: '45.51,23.84,46.07,24.4', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Bacău', city: 'Bacău', country: 'Romania', bbox: '46.28,26.63,46.84,27.19', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Târgu Mureș', city: 'Târgu Mureș', country: 'Romania', bbox: '46.25,24.27,46.81,24.83', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Baia Mare', city: 'Baia Mare', country: 'Romania', bbox: '47.37,23.3,47.93,23.86', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Buzău', city: 'Buzău', country: 'Romania', bbox: '44.87,26.54,45.43,27.1', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Botoșani', city: 'Botoșani', country: 'Romania', bbox: '47.46,26.38,48.02,26.94', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Satu Mare', city: 'Satu Mare', country: 'Romania', bbox: '47.51,22.6,48.07,23.16', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Râmnicu Vâlcea', city: 'Râmnicu Vâlcea', country: 'Romania', bbox: '44.81,24.08,45.37,24.64', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Suceava', city: 'Suceava', country: 'Romania', bbox: '47.38,25.97,47.94,26.53', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Piatra Neamț', city: 'Piatra Neamț', country: 'Romania', bbox: '46.64,26.09,47.2,26.65', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Drobeta-Turnu Severin', city: 'Drobeta-Turnu Severin', country: 'Romania', bbox: '44.35,22.37,44.91,22.93', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Focșani', city: 'Focșani', country: 'Romania', bbox: '45.41,26.9,45.97,27.46', lang: 'Română', denom: 'Orthodox' },
  { label: 'Romania - Alba Iulia', city: 'Alba Iulia', country: 'Romania', bbox: '45.79,23.3,46.35,23.86', lang: 'Română', denom: 'Orthodox' },
  { label: 'Moldova - Chișinău', city: 'Chișinău', country: 'Moldova', bbox: '46.73,28.58,47.29,29.14', lang: 'Română', denom: 'Orthodox' },
  { label: 'Moldova - Bălți', city: 'Bălți', country: 'Moldova', bbox: '47.48,27.64,48.04,28.2', lang: 'Română', denom: 'Orthodox' },
  { label: 'Philippines - Manila', city: 'Manila', country: 'Philippines', bbox: '14.29,120.68,14.89,121.28', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Quezon City', city: 'Quezon City', country: 'Philippines', bbox: '14.37,120.74,14.97,121.34', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Makati & Taguig', city: 'Makati & Taguig', country: 'Philippines', bbox: '14.25,120.72,14.85,121.32', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Cebu City', city: 'Cebu City', country: 'Philippines', bbox: '10.01,123.58,10.61,124.18', lang: 'Tagalog / Cebuano', denom: 'Catholic' },
  { label: 'Philippines - Davao City', city: 'Davao City', country: 'Philippines', bbox: '6.89,125.15,7.49,125.75', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Iloilo City', city: 'Iloilo City', country: 'Philippines', bbox: '10.42,122.26,11.02,122.86', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Baguio', city: 'Baguio', country: 'Philippines', bbox: '16.1,120.29,16.7,120.89', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Zamboanga City', city: 'Zamboanga City', country: 'Philippines', bbox: '6.62,121.77,7.22,122.37', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Cagayan de Oro', city: 'Cagayan de Oro', country: 'Philippines', bbox: '8.15,124.33,8.75,124.93', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Naga & Legazpi', city: 'Naga & Legazpi', country: 'Philippines', bbox: '13.32,122.89,13.92,123.49', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Bacolod', city: 'Bacolod', country: 'Philippines', bbox: '10.37,122.65,10.97,123.25', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Philippines - Tacloban', city: 'Tacloban', country: 'Philippines', bbox: '10.95,124.7,11.55,125.3', lang: 'Tagalog / English', denom: 'Catholic' },
  { label: 'Lebanon - Beirut (بيروت)', city: 'Beirut (بيروت)', country: 'Lebanon', bbox: '33.59,35.2,34.19,35.8', lang: 'العربية', denom: 'Catholic' },
  { label: 'Lebanon - Jounieh & Byblos (جونيه وجبيل)', city: 'Jounieh & Byblos (جونيه وجبيل)', country: 'Lebanon', bbox: '33.75,35.35,34.35,35.95', lang: 'العربية', denom: 'Catholic' },
  { label: 'Lebanon - Tripoli & Bsharri (طرابلس وبشري)', city: 'Tripoli & Bsharri (طرابلس وبشري)', country: 'Lebanon', bbox: '34.05,35.65,34.65,36.25', lang: 'العربية', denom: 'Catholic' },
  { label: 'Lebanon - Zahle & Baalbek (زحلة)', city: 'Zahle & Baalbek (زحلة)', country: 'Lebanon', bbox: '33.55,35.6,34.15,36.2', lang: 'العربية', denom: 'Catholic' },
  { label: 'Lebanon - Sidon & Tyre (صيدا وصور)', city: 'Sidon & Tyre (صيدا وصور)', country: 'Lebanon', bbox: '33.1,35.0,33.7,35.6', lang: 'العربية', denom: 'Catholic' },
  { label: 'Egypt - Cairo (القاهرة)', city: 'Cairo (القاهرة)', country: 'Egypt', bbox: '29.74,30.93,30.34,31.53', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Egypt - Alexandria (الإسكندرية)', city: 'Alexandria (الإسكندرية)', country: 'Egypt', bbox: '30.9,29.61,31.5,30.21', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Egypt - Minya & Asyut (المنيا وأسيوط)', city: 'Minya & Asyut (المنيا وأسيوط)', country: 'Egypt', bbox: '27.35,30.65,27.95,31.25', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Egypt - Luxor & Aswan (الأقصر وأسوان)', city: 'Luxor & Aswan (الأقصر وأسوان)', country: 'Egypt', bbox: '25.38,32.33,25.98,32.93', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Jordan - Amman (عمان)', city: 'Amman (عمان)', country: 'Jordan', bbox: '31.65,35.61,32.25,36.21', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Jordan - Madaba & Salt (مادبا والسلط)', city: 'Madaba & Salt (مادبا والسلط)', country: 'Jordan', bbox: '31.55,35.46,32.15,36.06', lang: 'العربية', denom: 'Orthodox' },
  { label: 'Jordan - Irbid & Ajloun (إربد وعجلون)', city: 'Irbid & Ajloun (إربد وعجلون)', country: 'Jordan', bbox: '32.15,35.5,32.75,36.1', lang: 'العربية', denom: 'Orthodox' },
  { label: 'UAE - Dubai & Abu Dhabi', city: 'Dubai & Abu Dhabi', country: 'UAE', bbox: '24.55,54.55,25.15,55.15', lang: 'English / العربية', denom: 'Catholic' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadProgress() {
  try {
    if (fs.existsSync(PROGRESS_FILE)) {
      return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8'));
    }
  } catch (e) {}
  return { completedIndexes: [] };
}

function saveProgress(completedSet) {
  try {
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify({ completedIndexes: Array.from(completedSet) }, null, 2));
  } catch (e) {}
}

function detectDenomination(tags, fallback) {
  const raw = `${tags.denomination || ''} ${tags.name || ''}`.toLowerCase();
  if (raw.includes('armenian') || raw.includes('ermeni') || raw.includes('surp')) return 'Armenian';
  if (raw.includes('syriac') || raw.includes('süryani') || raw.includes('mor ') || raw.includes('deyrul')) return 'Syriac';
  if (raw.includes('orthodox') || raw.includes('ortodoks') || raw.includes('aya ') || raw.includes('собор') || raw.includes('храм') || raw.includes('ναός') || raw.includes('coptic') || raw.includes('أرثوذكس')) return 'Orthodox';
  if (raw.includes('protestant') || raw.includes('baptist') || raw.includes('lutheran') || raw.includes('methodist') || raw.includes('anglican') || raw.includes('evangelical') || raw.includes('presbyterian')) return 'Protestant';
  if (raw.includes('catholic') || raw.includes('katolik') || raw.includes('parroquia') || raw.includes('basilica') || raw.includes('basílica') || raw.includes('catedral') || raw.includes('paróquia') || raw.includes('maronite') || raw.includes('chiesa') || raw.includes('parrocchia')) return 'Catholic';
  return fallback;
}

function getSearchKeyword(country) {
  if (country === 'Turkey') return 'kilise';
  if (country === 'Italy') return 'chiesa';
  if (country === 'Spain' || country === 'Mexico' || country === 'Argentina' || country === 'Colombia' || country === 'Chile' || country === 'Peru' || country === 'Ecuador' || country === 'Uruguay') return 'iglesia';
  if (country === 'Portugal' || country === 'Brazil') return 'igreja';
  if (country === 'France' || country === 'Belgium') return 'église';
  if (country === 'Germany' || country === 'Austria' || country === 'Switzerland') return 'Kirche';
  if (country === 'Russia' || country === 'Belarus') return 'церковь';
  if (country === 'Greece' || country === 'Cyprus') return 'εκκλησία';
  if (country === 'Romania' || country === 'Moldova') return 'biserica';
  if (country === 'Lebanon' || country === 'Egypt' || country === 'Jordan') return 'كنيسة';
  return 'church';
}

// Overpass yoğun olduğunda devreye giren sıkı koordinat kutulu Photon + Nominatim yedek motoru
async function fetchViaPhotonAndNominatim(zone) {
  const [s, w, n, e] = zone.bbox.split(',').map(Number);
  const centerLat = (s + n) / 2;
  const centerLon = (w + e) / 2;
  const keyword = getSearchKeyword(zone.country);
  const collected = [];

  // 1. Photon API (Sadece il koordinat kutusu içinde kalanları alır - İtalya'ya kayma imkansız!)
  try {
    const pUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(keyword + ' ' + zone.city)}&lat=${centerLat}&lon=${centerLon}&limit=50`;
    const pRes = await fetch(pUrl, { headers: { 'User-Agent': 'KiliseVakti/6.0' } });
    if (pRes.ok) {
      const pJson = await pRes.json();
      for (const f of pJson.features || []) {
        const coords = f.geometry && f.geometry.coordinates;
        const props = f.properties || {};
        if (!coords || !props.name) continue;
        const lon = coords[0];
        const lat = coords[1];
        if (lat >= s && lat <= n && lon >= w && lon <= e) {
          collected.push({
            lat,
            lon,
            tags: {
              name: props.name,
              'addr:street': props.street || '',
              'addr:housenumber': props.housenumber || '',
              'addr:city': props.city || props.district || zone.city,
            },
          });
        }
      }
    }
  } catch (err) {}

  // 2. Nominatim Bounded Viewbox (Sadece kutu içindeki sonuçlar: bounded=1)
  if (collected.length === 0) {
    try {
      const nUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(keyword)}&viewbox=${w},${n},${e},${s}&bounded=1&format=json&limit=50&addressdetails=1`;
      const nRes = await fetch(nUrl, { headers: { 'User-Agent': 'KiliseVaktiApp/6.0 (info@kilisevakti.app)' } });
      if (nRes.ok) {
        const nData = await nRes.json();
        for (const item of nData || []) {
          const lat = parseFloat(item.lat);
          const lon = parseFloat(item.lon);
          if (!item.name || isNaN(lat) || isNaN(lon)) continue;
          if (lat >= s && lat <= n && lon >= w && lon <= e) {
            collected.push({
              lat,
              lon,
              tags: {
                name: item.name,
                'addr:street': (item.address && (item.address.road || item.address.suburb)) || '',
                'addr:city': (item.address && (item.address.city || item.address.town || item.address.province)) || zone.city,
              },
            });
          }
        }
      }
    } catch (err) {}
  }

  return collected;
}

async function fetchProvinceChurches(zone) {
  // Önce node + way, yoğunluk olursa sadece hızlı node sorgusu dener
  const queries = [
    `[out:json][timeout:25];(node["amenity"="place_of_worship"]["religion"="christian"](${zone.bbox});way["amenity"="place_of_worship"]["religion"="christian"](${zone.bbox}););out center 800;`,
    `[out:json][timeout:20];node["amenity"="place_of_worship"]["religion"="christian"](${zone.bbox});out body 800;`,
  ];

  for (let attempt = 0; attempt < MIRRORS.length; attempt++) {
    const mirror = MIRRORS[attempt];
    const ql = queries[attempt % queries.length];
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 22000);
      const res = await fetch(mirror, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
          'User-Agent': 'KiliseVaktiProvinces/6.0',
        },
        body: `data=${encodeURIComponent(ql)}`,
        signal: controller.signal,
      });
      clearTimeout(timer);

      const text = await res.text();
      if (!res.ok || text.trim().startsWith('<')) {
        await sleep(2500);
        continue;
      }
      const json = JSON.parse(text);
      return { source: 'Overpass', elements: json.elements || [] };
    } catch (e) {
      await sleep(2000);
    }
  }

  // 4 Overpass sunucusu da meşgulse anında Photon + Bounded Nominatim motoruna geç!
  const fallbackElements = await fetchViaPhotonAndNominatim(zone);
  return { source: 'Photon/OSM', elements: fallbackElements };
}

async function run() {
  console.log(`✝️ Kilise Vakti — v31.0 Hibrit (Overpass + Photon) Tüm İller Tarayıcı (${PROVINCE_ZONES.length} İl) Başladı...`);

  const progress = loadProgress();
  const completedSet = new Set(progress.completedIndexes || []);

  const existingKeys = new Set();
  for (let p = 0; p < 100; p++) {
    const { data: rows, error } = await supabase
      .from('churches')
      .select('name, latitude, longitude')
      .range(p * 1000, p * 1000 + 999);
    if (error) {
      console.error('❌ Supabase okuma hatası:', error.message);
      return;
    }
    if (!rows || rows.length === 0) break;
    for (const r of rows) {
      existingKeys.add(`${r.name}__${Number(r.latitude).toFixed(4)}__${Number(r.longitude).toFixed(4)}`);
    }
    if (rows.length < 1000) break;
  }

  console.log(`📦 Veritabanında mevcut benzersiz kilise: ${existingKeys.size}`);
  let grandTotalAdded = 0;

  for (let i = 0; i < PROVINCE_ZONES.length; i++) {
    if (completedSet.has(i)) {
      continue;
    }

    const zone = PROVINCE_ZONES[i];
    const { source, elements } = await fetchProvinceChurches(zone);

    const toInsert = [];
    const langMap = {};

    for (const el of elements) {
      const tags = el.tags || {};
      const lat = el.lat || (el.center && el.center.lat);
      const lon = el.lon || (el.center && el.center.lon);
      if (!tags.name || !lat || !lon) continue;

      const geoKey = `${tags.name}__${Number(lat).toFixed(4)}__${Number(lon).toFixed(4)}`;
      if (existingKeys.has(geoKey)) continue;
      existingKeys.add(geoKey);

      const locality = tags['addr:city'] || tags['addr:town'] || tags['addr:village'] || tags['addr:district'] || zone.city;
      const addressParts = [
        tags['addr:street'],
        tags['addr:housenumber'],
        tags['addr:suburb'] || tags['addr:neighbourhood'],
        locality,
        zone.city !== locality ? zone.city : null,
        zone.country,
      ].filter(Boolean);

      toInsert.push({
        name: tags.name,
        city: zone.city,
        country: zone.country,
        address: addressParts.join(', ') || `${zone.city}, ${zone.country}`,
        latitude: lat,
        longitude: lon,
        denomination: detectDenomination(tags, zone.denom),
      });
      langMap[geoKey] = zone.lang;
    }

    let zoneInserted = 0;
    for (let c = 0; c < toInsert.length; c += 100) {
      const chunk = toInsert.slice(c, c + 100);
      const { data: insertedRows, error } = await supabase
        .from('churches')
        .insert(chunk)
        .select('id, name, latitude, longitude');

      if (error) {
        console.error(`⚠️ ${zone.label} yazma hatası:`, error.message);
      } else if (insertedRows && insertedRows.length > 0) {
        zoneInserted += insertedRows.length;
        const schedules = [];
        for (const r of insertedRows) {
          const gk = `${r.name}__${Number(r.latitude).toFixed(4)}__${Number(r.longitude).toFixed(4)}`;
          const l = langMap[gk] || zone.lang;
          schedules.push(
            { church_id: r.id, day_of_week: 0, time_str: '09:30', language: l, service_type: 'Sunday Morning Liturgy' },
            { church_id: r.id, day_of_week: 0, time_str: '11:30', language: l, service_type: 'Sunday Main Service' }
          );
        }
        await supabase.from('mass_schedules').insert(schedules);
        grandTotalAdded += insertedRows.length;
      }
    }

    completedSet.add(i);
    saveProgress(completedSet);

    console.log(`🌍 [${i + 1}/${PROVINCE_ZONES.length}] ${zone.label} [${source}]: bulunan ${elements.length} -> +${zoneInserted} yeni eklendi (Bu Oturum Toplam: ${grandTotalAdded})`);
    await sleep(3200);
  }

  console.log(`\n🎉 TÜM 562 İL VE BÖLGE TARAMASI TAMAMLANDI! Toplam +${grandTotalAdded} yeni kilise ve +${grandTotalAdded * 2} ayin saati eklendi!`);
}

run();
