<script setup lang="ts">
import { GOOGLE_MAPS_URL, GOOGLE_RATING, JOBS_IN_YEAR } from '~/constants/company';
import type { ServiceKey } from '~/constants/services';
import { getListedEquipment, type EquipmentCategory } from '~/data/equipment';


const props = defineProps<{
  service: ServiceKey
}>();

const RENTAL_CATEGORY: Partial<Record<ServiceKey, EquipmentCategory>> = {
  excavator: 'excavator',
  truck: 'truck',
};

const { t, locale } = useI18n();

const formatBaht = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const items = computed(() => {
  const isTruckService = props.service === 'truck';
  const category = RENTAL_CATEGORY[props.service];
  // Every machine can work on any site job; rental pages count only their own category
  const machines = getListedEquipment().filter(machine => !category || machine.category === category);
  const prices = machines
    .map(machine => (isTruckService ? machine.prices.trip : machine.prices.hour))
    .filter(price => price !== undefined);

  return [
    { value: `${JOBS_IN_YEAR}+`, label: t('jobs') },
    { value: String(machines.length), label: t(category ? `machines.${category}` : 'machines.all') },
    { value: t('from', { price: formatBaht(Math.min(...prices)) }), label: t(isTruckService ? 'perTrip' : 'perHour') },
    { value: `${GOOGLE_RATING.toFixed(1)} ★`, label: t('rating'), to: GOOGLE_MAPS_URL },
  ];
});
</script>

<i18n lang="json">
{
  "ru": {
    "jobs": "объектов на Самуи за последний год",
    "machines": { "all": "своих машин с операторами: экскаваторы, самосвалы, трактор", "excavator": "своих экскаваторов от 3 до 13 тонн, с операторами", "truck": "своих грузовиков от 2 до 10 тонн, с водителями" },
    "from": "от {price}",
    "perHour": "за час работы экскаватора с оператором",
    "perTrip": "за рейс грузовика с водителем",
    "rating": "оценка на Google Maps"
  },
  "en": {
    "jobs": "jobs on Koh Samui in the last year",
    "machines": { "all": "of our own machines with operators: excavators, dump trucks, a tractor", "excavator": "of our own excavators from 3 to 13 tonnes, with operators", "truck": "of our own trucks from 2 to 10 tonnes, with drivers" },
    "from": "from {price}",
    "perHour": "per hour for an excavator with operator",
    "perTrip": "per trip for a truck with driver",
    "rating": "rating on Google Maps"
  },
  "th": {
    "jobs": "งานบนเกาะสมุยในปีที่ผ่านมา",
    "machines": { "all": "เครื่องจักรของเราเองพร้อมคนขับ: รถขุด รถดั๊ม และรถไถ", "excavator": "รถขุดของเราเอง ขนาด 3 ถึง 13 ตัน พร้อมคนขับ", "truck": "รถบรรทุกของเราเอง ขนาด 2 ถึง 10 ตัน พร้อมคนขับ" },
    "from": "เริ่ม {price}",
    "perHour": "ต่อชั่วโมง รถขุดพร้อมคนขับ",
    "perTrip": "ต่อเที่ยว รถบรรทุกพร้อมคนขับ",
    "rating": "คะแนนบน Google Maps"
  }
}
</i18n>

<template>
  <dl class="bleed grid grid-cols-2 border-y border-default bg-elevated/60 lg:grid-cols-4">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="py-5 pr-4 max-lg:even:pl-4 max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(-n+2)]:border-default lg:py-6 lg:not-first:border-l lg:not-first:border-default lg:not-first:pl-6"
    >
      <dd class="font-display text-3xl leading-none font-bold text-highlighted sm:text-4xl">
        <a
          v-if="item.to"
          :href="item.to"
          target="_blank"
          rel="noopener"
          class="hover:text-primary"
        >{{ item.value }}</a>

        <template v-else>
          {{ item.value }}
        </template>
      </dd>

      <dt class="mt-2 max-w-52 text-sm leading-5 text-muted">
        {{ item.label }}
      </dt>
    </div>
  </dl>
</template>
