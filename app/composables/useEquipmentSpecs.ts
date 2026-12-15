import type { Equipment, EquipmentCategory, EquipmentSpecs } from '~/data/equipment';


type LocaleKey = 'en' | 'ru' | 'th';
type SpecKey = keyof EquipmentSpecs;

export type EquipmentSpecRow = { key: SpecKey; label: string; value: string };

const SPEC_ORDER: Record<EquipmentCategory, SpecKey[]> = {
  excavator: ['operatingWeight', 'maxDigDepth', 'trackWidth', 'bucketCapacity', 'maxReach', 'tailSwing', 'enginePower'],
  truck: ['payload', 'bodyVolume', 'bodyType', 'bodyDimensions', 'gvw', 'axles'],
  tractor: ['enginePower', 'bladeWidth', 'mowerWidth', 'operatingWeight', 'drivetrain', 'pto'],
};

const SPEC_LABELS: Record<LocaleKey, Record<SpecKey, string>> = {
  en: {
    operatingWeight: 'Operating weight',
    bucketCapacity: 'Bucket capacity',
    maxDigDepth: 'Dig depth',
    maxReach: 'Max reach',
    enginePower: 'Engine power',
    tailSwing: 'Tail swing',
    trackWidth: 'Track width',
    payload: 'Payload',
    bodyVolume: 'Body volume',
    gvw: 'Gross weight',
    axles: 'Axle configuration',
    bodyType: 'Body type',
    bodyDimensions: 'Body size',
    drivetrain: 'Drivetrain',
    bladeWidth: 'Blade width',
    mowerWidth: 'Mower width',
    pto: 'PTO',
  },
  ru: {
    operatingWeight: 'Рабочая масса',
    bucketCapacity: 'Объём ковша',
    maxDigDepth: 'Глубина копания',
    maxReach: 'Вылет стрелы',
    enginePower: 'Мощность двигателя',
    tailSwing: 'Задний свес',
    trackWidth: 'Ширина по гусеницам',
    payload: 'Грузоподъёмность',
    bodyVolume: 'Объём кузова',
    gvw: 'Полная масса',
    axles: 'Колёсная формула',
    bodyType: 'Тип кузова',
    bodyDimensions: 'Размер кузова',
    drivetrain: 'Привод',
    bladeWidth: 'Ширина отвала',
    mowerWidth: 'Ширина косилки',
    pto: 'Вал отбора мощности',
  },
  th: {
    operatingWeight: 'น้ำหนักเครื่อง',
    bucketCapacity: 'ความจุบุ้งกี๋',
    maxDigDepth: 'ความลึกขุด',
    maxReach: 'ระยะเอื้อมสูงสุด',
    enginePower: 'กำลังเครื่องยนต์',
    tailSwing: 'ท้ายเครื่อง',
    trackWidth: 'ความกว้างตีนตะขาบ',
    payload: 'น้ำหนักบรรทุก',
    bodyVolume: 'ปริมาตรกระบะ',
    gvw: 'น้ำหนักรวม',
    axles: 'จำนวนล้อขับเคลื่อน',
    bodyType: 'ประเภทกระบะ',
    bodyDimensions: 'ขนาดกระบะ',
    drivetrain: 'ระบบขับเคลื่อน',
    bladeWidth: 'ความกว้างใบมีด',
    mowerWidth: 'ความกว้างเครื่องตัดหญ้า',
    pto: 'เพลา PTO',
  },
};

// Spec values are stored in English; these are the non-numeric ones
const VALUE_TEXT: Record<Exclude<LocaleKey, 'en'>, Record<string, string>> = {
  ru: {
    'Compact radius': 'Уменьшенный',
    'Conventional': 'Стандартный',
    'Short tail swing': 'Укороченный',
    'Zero tail swing': 'Без свеса',
    'Enclosed cage body with roof': 'Закрытая клетка с крышей',
    'Flatbed / lowbed': 'Платформа, трал',
    'Tipper / dump + crane': 'Самосвал с краном',
    'Tipper / dump': 'Самосвал',
    'Rear PTO': 'Задний',
    '4WD': 'Полный, 4WD',
  },
  th: {
    'Compact radius': 'รัศมีแคบ',
    'Conventional': 'แบบมาตรฐาน',
    'Short tail swing': 'ท้ายสั้น',
    'Zero tail swing': 'ท้ายไม่ยื่น',
    'Enclosed cage body with roof': 'กระบะคอกมีหลังคา',
    'Flatbed / lowbed': 'พื้นเรียบ / โลว์เบด',
    'Tipper / dump + crane': 'ดั๊มพร้อมเครน',
    'Tipper / dump': 'ดั๊ม',
    'Rear PTO': 'ด้านหลัง',
    '4WD': 'ขับเคลื่อน 4 ล้อ',
  },
};

const UNITS: Record<Exclude<LocaleKey, 'en'>, [RegExp, string][]> = {
  ru: [
    [/\bkg\b/g, 'кг'],
    [/\bmm\b/g, 'мм'],
    [/\bm³/g, 'м³'],
    [/\bkW\b/g, 'кВт'],
    [/\bhp\b/g, 'л.с.'],
    [/(\d) t\b/g, '$1 т'],
    [/(\d)\.(\d)/g, '$1,$2'],
  ],
  th: [
    [/\bkg\b/g, 'กก.'],
    [/\bmm\b/g, 'มม.'],
    [/\bm³/g, 'ลบ.ม.'],
    [/\bhp\b/g, 'แรงม้า'],
    [/(\d) t\b/g, '$1 ตัน'],
  ],
};

/** `locale` is the page's own ref from useI18n(); calling useI18n here again would clash with the page's local scope */
export function useEquipmentSpecs(locale: Ref<string>) {
  const localeKey = computed<LocaleKey>(() => (locale.value in SPEC_LABELS ? locale.value as LocaleKey : 'en'));

  function valueFor(raw: string): string {
    if (localeKey.value === 'en') {
      return raw;
    }

    const text = VALUE_TEXT[localeKey.value][raw];

    if (text) {
      return text;
    }

    return UNITS[localeKey.value].reduce((value, [pattern, unit]) => value.replace(pattern, unit), raw);
  }

  /** All filled specs of a machine, most telling first */
  function rowsFor(machine: Equipment): EquipmentSpecRow[] {
    return SPEC_ORDER[machine.category].flatMap((key) => {
      const raw = machine.specs[key];

      return raw ? [{ key, label: SPEC_LABELS[localeKey.value][key], value: valueFor(raw) }] : [];
    });
  }

  function textsFor(machine: Equipment) {
    return machine.i18n[localeKey.value] ?? machine.i18n.en;
  }

  const formatBaht = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

  return { rowsFor, textsFor, formatBaht };
}
