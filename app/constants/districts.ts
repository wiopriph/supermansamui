export type DistrictKey =
  | 'laem-yai'
  | 'bang-makham'
  | 'nathon'
  | 'lipa-noi'
  | 'taling-ngam'
  | 'phang-ka'
  | 'thong-krut'
  | 'bang-kao'
  | 'laem-set'
  | 'hua-thanon'
  | 'lamai'
  | 'chaweng-noi'
  | 'chaweng'
  | 'chong-mon'
  | 'plai-laem'
  | 'bang-rak'
  | 'bo-phut'
  | 'ban-tai'
  | 'maenam'
  | 'bang-por'
  | 'lipa-yai'
  | 'na-mueang'
  | 'maret';

type LocaleKey = 'en' | 'ru' | 'th';

export const DISTRICT_LABELS: Record<LocaleKey, Record<DistrictKey, string>> = {
  en: {
    'laem-yai': 'Laem Yai',
    'bang-makham': 'Bang Makham',
    'nathon': 'Nathon',
    'lipa-noi': 'Lipa Noi',
    'taling-ngam': 'Taling Ngam',
    'phang-ka': 'Phang Ka',
    'thong-krut': 'Thong Krut',
    'bang-kao': 'Bang Kao',
    'laem-set': 'Laem Set',
    'hua-thanon': 'Hua Thanon',
    'lamai': 'Lamai',
    'chaweng-noi': 'Chaweng Noi',
    'chaweng': 'Chaweng',
    'chong-mon': 'Choeng Mon',
    'plai-laem': 'Plai Laem',
    'bang-rak': 'Bang Rak',
    'bo-phut': 'Bo Phut',
    'ban-tai': 'Ban Tai',
    'maenam': 'Maenam',
    'bang-por': 'Bang Por',
    'lipa-yai': 'Lipa Yai',
    'na-mueang': 'Na Mueang',
    'maret': 'Maret',
  },
  ru: {
    'laem-yai': 'Лаем Яй',
    'bang-makham': 'Банг Макхам',
    'nathon': 'Натон',
    'lipa-noi': 'Липа Ной',
    'taling-ngam': 'Талинг Нгам',
    'phang-ka': 'Пханг Ка',
    'thong-krut': 'Тонг Крут',
    'bang-kao': 'Банг Као',
    'laem-set': 'Лаем Сет',
    'hua-thanon': 'Хуа Тан',
    'lamai': 'Ламай',
    'chaweng-noi': 'Чавенг Ной',
    'chaweng': 'Чавенг',
    'chong-mon': 'Чонг Мон',
    'plai-laem': 'Плай Лаем',
    'bang-rak': 'Банг Рак',
    'bo-phut': 'Бо Пут',
    'ban-tai': 'Бан Тай',
    'maenam': 'Маенам',
    'bang-por': 'Банг По',
    'lipa-yai': 'Липа Яй',
    'na-mueang': 'На Мыанг',
    'maret': 'Марет',
  },
  th: {
    'laem-yai': 'แหลมใหญ่',
    'bang-makham': 'บางมะขาม',
    'nathon': 'หน้าทอน',
    'lipa-noi': 'ลิปะน้อย',
    'taling-ngam': 'ตลิ่งงาม',
    'phang-ka': 'พังกา',
    'thong-krut': 'ท้องกรูด',
    'bang-kao': 'บางเก่า',
    'laem-set': 'แหลมเส็ด',
    'hua-thanon': 'หัวถนน',
    'lamai': 'ละไม',
    'chaweng-noi': 'เฉวงน้อย',
    'chaweng': 'เฉวง',
    'chong-mon': 'เชิงมน',
    'plai-laem': 'ปลายแหลม',
    'bang-rak': 'บางรัก',
    'bo-phut': 'บ่อผุด',
    'ban-tai': 'บ้านใต้',
    'maenam': 'แม่น้ำ',
    'bang-por': 'บางปอ',
    'lipa-yai': 'ลิปะใหญ่',
    'na-mueang': 'หน้าเมือง',
    'maret': 'มะเร็ต',
  },
};

export function districtLabel(key: DistrictKey, locale: string): string {
  return (DISTRICT_LABELS[locale as LocaleKey] ?? DISTRICT_LABELS.en)[key];
}

type DistrictPoint = {
  key: DistrictKey;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
};

/** Dot and label positions on the island map (OSM coastline), viewBox -24 0 448 280; listed clockwise from the north-west */
export const DISTRICT_POINTS: DistrictPoint[] = [
  { key: 'laem-yai', x: 108, y: 52, labelX: 80, labelY: 50, anchor: 'end' },
  { key: 'bang-makham', x: 135, y: 66, labelX: 96, labelY: 70, anchor: 'end' },
  { key: 'nathon', x: 126, y: 98, labelX: 108, labelY: 102, anchor: 'end' },
  { key: 'lipa-noi', x: 126, y: 143, labelX: 90, labelY: 147, anchor: 'end' },
  { key: 'taling-ngam', x: 126, y: 198, labelX: 106, labelY: 202, anchor: 'end' },
  { key: 'phang-ka', x: 128, y: 229, labelX: 108, labelY: 233, anchor: 'end' },
  { key: 'thong-krut', x: 153, y: 238, labelX: 146, labelY: 272, anchor: 'end' },
  { key: 'bang-kao', x: 198, y: 232, labelX: 196, labelY: 276, anchor: 'middle' },
  { key: 'laem-set', x: 219, y: 236, labelX: 240, labelY: 248, anchor: 'start' },
  { key: 'hua-thanon', x: 241, y: 214, labelX: 268, labelY: 226, anchor: 'start' },
  { key: 'lamai', x: 262, y: 182, labelX: 312, labelY: 186, anchor: 'start' },
  { key: 'chaweng-noi', x: 267, y: 135, labelX: 292, labelY: 139, anchor: 'start' },
  { key: 'chaweng', x: 271, y: 110, labelX: 296, labelY: 114, anchor: 'start' },
  { key: 'chong-mon', x: 293, y: 73, labelX: 322, labelY: 78, anchor: 'start' },
  { key: 'plai-laem', x: 299, y: 43, labelX: 318, labelY: 38, anchor: 'start' },
  { key: 'bang-rak', x: 260, y: 71, labelX: 254, labelY: 26, anchor: 'middle' },
  { key: 'bo-phut', x: 237, y: 68, labelX: 237, labelY: 90, anchor: 'middle' },
  { key: 'ban-tai', x: 222, y: 58, labelX: 222, labelY: 36, anchor: 'middle' },
  { key: 'maenam', x: 205, y: 59, labelX: 202, labelY: 22, anchor: 'end' },
  { key: 'bang-por', x: 157, y: 47, labelX: 140, labelY: 24, anchor: 'end' },
  { key: 'lipa-yai', x: 170, y: 127, labelX: 182, labelY: 131, anchor: 'start' },
  { key: 'na-mueang', x: 183, y: 180, labelX: 171, labelY: 184, anchor: 'end' },
  { key: 'maret', x: 229, y: 174, labelX: 229, labelY: 162, anchor: 'middle' },
];
