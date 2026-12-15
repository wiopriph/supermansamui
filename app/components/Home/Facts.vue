<script setup lang="ts">
import { GOOGLE_MAPS_URL, GOOGLE_RATING, JOBS_IN_YEAR, JOBS_YEAR } from '~/constants/company';
import { PRICING } from '~/constants/pricing';
import { getListedEquipment } from '~/data/equipment';


const { t, locale } = useI18n();

const formatNumber = (value: number) => new Intl.NumberFormat(locale.value).format(value);

const facts = computed(() => [
  { value: `${JOBS_IN_YEAR}+`, label: t('jobs', { year: JOBS_YEAR }) },
  { value: `${GOOGLE_RATING.toFixed(1)} ★`, label: t('rating'), href: GOOGLE_MAPS_URL },
  { value: String(getListedEquipment().length), label: t('fleet') },
  { value: `${formatNumber(PRICING.excavators.pc30.hour)} ฿`, label: t('price') },
]);
</script>

<i18n lang="json">
{
  "ru": {
    "jobs": "объектов за последний год - больше одного в неделю",
    "rating": "рейтинг на Google Maps",
    "fleet": "машин собственного парка, все стоят на острове",
    "price": "в час - экскаватор с оператором, цены открыты"
  },
  "en": {
    "jobs": "jobs completed in the last year - more than one a week",
    "rating": "rating on Google Maps",
    "fleet": "machines in our own fleet, all based on the island",
    "price": "per hour for an excavator with operator, rates are public"
  },
  "th": {
    "jobs": "งานที่ทำเสร็จในปีที่ผ่านมา - มากกว่าสัปดาห์ละหนึ่งงาน",
    "rating": "คะแนนบน Google Maps",
    "fleet": "เครื่องจักรของเราเอง ประจำอยู่บนเกาะทั้งหมด",
    "price": "ต่อชั่วโมง รถขุดพร้อมคนขับ ราคาเปิดเผย"
  }
}
</i18n>

<template>
  <section class="bleed border-y border-default bg-elevated">
    <dl class="grid grid-cols-2 lg:grid-cols-4">
      <component
        :is="fact.href ? 'a' : 'div'"
        v-for="(fact, index) in facts"
        :key="index"
        :href="fact.href"
        :target="fact.href ? '_blank' : undefined"
        :rel="fact.href ? 'noopener' : undefined"
        class="border-default py-6 pr-5 not-first:pl-5 max-lg:odd:pl-0 max-lg:nth-[-n+2]:border-b lg:not-last:border-r max-lg:odd:border-r"
      >
        <dd class="font-display text-4xl leading-none font-bold text-highlighted">
          {{ fact.value }}
        </dd>

        <dt class="mt-2 text-sm leading-5 text-muted">
          {{ fact.label }}
        </dt>
      </component>
    </dl>
  </section>
</template>
