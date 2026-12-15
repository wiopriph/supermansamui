type LocaleCode = 'en' | 'ru' | 'th';

type FactsSource = {
  facts?: {
    areaSqm?: number | null;
    durationDays?: number | null;
    truckTrips?: number | null;
  } | null;
  equipment?: string[] | null;
};

const LABELS: Record<LocaleCode, Record<'area' | 'duration' | 'machines' | 'trips', string>> = {
  en: { area: 'Area', duration: 'Duration', machines: 'Machines', trips: 'Truck trips' },
  ru: { area: 'Площадь', duration: 'Срок', machines: 'Техника', trips: 'Рейсы' },
  th: { area: 'พื้นที่', duration: 'ระยะเวลา', machines: 'เครื่องจักร', trips: 'เที่ยวรถ' },
};

const UNITS: Record<LocaleCode, { sqm: string; days: (count: number) => string; machines: string }> = {
  en: { sqm: 'm²', days: count => (count === 1 ? 'day' : 'days'), machines: '' },
  ru: { sqm: 'м²', days: () => 'дн.', machines: 'ед.' },
  th: { sqm: 'ตร.ม.', days: () => 'วัน', machines: 'คัน' },
};

/** `locale` is the caller's own ref from useI18n(), same reason as in useServiceLabels */
export function useProjectFacts(locale: Ref<string>) {
  const code = computed(() => (locale.value in LABELS ? locale.value : 'en') as LocaleCode);
  const formatNumber = (value: number) => new Intl.NumberFormat(code.value).format(value);

  function factsFor(project: FactsSource) {
    const labels = LABELS[code.value];
    const units = UNITS[code.value];
    const machinesCount = project.equipment?.length ?? 0;
    const { areaSqm, durationDays, truckTrips } = project.facts ?? {};

    return [
      areaSqm ? { key: 'area', label: labels.area, value: `${formatNumber(areaSqm)} ${units.sqm}` } : null,
      durationDays ? { key: 'duration', label: labels.duration, value: `${durationDays} ${units.days(durationDays)}` } : null,
      machinesCount ? { key: 'machines', label: labels.machines, value: `${machinesCount} ${units.machines}`.trim() } : null,
      truckTrips ? { key: 'trips', label: labels.trips, value: formatNumber(truckTrips) } : null,
    ].filter(fact => fact !== null);
  }

  function dateFor(date: string | Date) {
    const formatted = new Intl.DateTimeFormat(code.value, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

    // Russian output ends with a redundant " г."
    return formatted.replace(/\s*г\.$/, '');
  }

  return { factsFor, dateFor };
}
