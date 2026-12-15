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

type District = {
  key: DistrictKey;
  /** Dot and label positions on the island map (OSM coastline), viewBox -24 0 448 280 */
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  label: Record<'en' | 'ru' | 'th', string>;
};

export const DISTRICTS: District[] = [
  { key: 'laem-yai', x: 108, y: 52, labelX: 80, labelY: 50, anchor: 'end', label: { en: 'Laem Yai', ru: 'Лаем Яй', th: 'แหลมใหญ่' } },
  { key: 'bang-makham', x: 135, y: 66, labelX: 96, labelY: 70, anchor: 'end', label: { en: 'Bang Makham', ru: 'Банг Макхам', th: 'บางมะขาม' } },
  { key: 'nathon', x: 126, y: 98, labelX: 108, labelY: 102, anchor: 'end', label: { en: 'Nathon', ru: 'Натон', th: 'หน้าทอน' } },
  { key: 'lipa-noi', x: 126, y: 143, labelX: 90, labelY: 147, anchor: 'end', label: { en: 'Lipa Noi', ru: 'Липа Ной', th: 'ลิปะน้อย' } },
  { key: 'taling-ngam', x: 126, y: 198, labelX: 106, labelY: 202, anchor: 'end', label: { en: 'Taling Ngam', ru: 'Талинг Нгам', th: 'ตลิ่งงาม' } },
  { key: 'phang-ka', x: 128, y: 229, labelX: 108, labelY: 233, anchor: 'end', label: { en: 'Phang Ka', ru: 'Пханг Ка', th: 'พังกา' } },
  { key: 'thong-krut', x: 153, y: 238, labelX: 146, labelY: 272, anchor: 'end', label: { en: 'Thong Krut', ru: 'Тонг Крут', th: 'ท้องกรูด' } },
  { key: 'bang-kao', x: 198, y: 232, labelX: 196, labelY: 276, anchor: 'middle', label: { en: 'Bang Kao', ru: 'Банг Као', th: 'บางเก่า' } },
  { key: 'laem-set', x: 219, y: 236, labelX: 240, labelY: 248, anchor: 'start', label: { en: 'Laem Set', ru: 'Лаем Сет', th: 'แหลมเส็ด' } },
  { key: 'hua-thanon', x: 241, y: 214, labelX: 268, labelY: 226, anchor: 'start', label: { en: 'Hua Thanon', ru: 'Хуа Тан', th: 'หัวถนน' } },
  { key: 'lamai', x: 262, y: 182, labelX: 312, labelY: 186, anchor: 'start', label: { en: 'Lamai', ru: 'Ламай', th: 'ละไม' } },
  { key: 'chaweng-noi', x: 267, y: 135, labelX: 292, labelY: 139, anchor: 'start', label: { en: 'Chaweng Noi', ru: 'Чавенг Ной', th: 'เฉวงน้อย' } },
  { key: 'chaweng', x: 271, y: 110, labelX: 296, labelY: 114, anchor: 'start', label: { en: 'Chaweng', ru: 'Чавенг', th: 'เฉวง' } },
  { key: 'chong-mon', x: 293, y: 73, labelX: 322, labelY: 78, anchor: 'start', label: { en: 'Choeng Mon', ru: 'Чонг Мон', th: 'เชิงมน' } },
  { key: 'plai-laem', x: 299, y: 43, labelX: 318, labelY: 38, anchor: 'start', label: { en: 'Plai Laem', ru: 'Плай Лаем', th: 'ปลายแหลม' } },
  { key: 'bang-rak', x: 260, y: 71, labelX: 254, labelY: 26, anchor: 'middle', label: { en: 'Bang Rak', ru: 'Банг Рак', th: 'บางรัก' } },
  { key: 'bo-phut', x: 237, y: 68, labelX: 237, labelY: 90, anchor: 'middle', label: { en: 'Bo Phut', ru: 'Бо Пут', th: 'บ่อผุด' } },
  { key: 'ban-tai', x: 222, y: 58, labelX: 222, labelY: 36, anchor: 'middle', label: { en: 'Ban Tai', ru: 'Бан Тай', th: 'บ้านใต้' } },
  { key: 'maenam', x: 205, y: 59, labelX: 202, labelY: 22, anchor: 'end', label: { en: 'Maenam', ru: 'Маенам', th: 'แม่น้ำ' } },
  { key: 'bang-por', x: 157, y: 47, labelX: 140, labelY: 24, anchor: 'end', label: { en: 'Bang Por', ru: 'Банг По', th: 'บางปอ' } },
  { key: 'lipa-yai', x: 170, y: 127, labelX: 182, labelY: 131, anchor: 'start', label: { en: 'Lipa Yai', ru: 'Липа Яй', th: 'ลิปะใหญ่' } },
  { key: 'na-mueang', x: 183, y: 180, labelX: 171, labelY: 184, anchor: 'end', label: { en: 'Na Mueang', ru: 'На Мыанг', th: 'หน้าเมือง' } },
  { key: 'maret', x: 229, y: 174, labelX: 229, labelY: 162, anchor: 'middle', label: { en: 'Maret', ru: 'Марет', th: 'มะเร็ต' } },
];
