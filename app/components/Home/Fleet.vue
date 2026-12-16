<script setup lang="ts">
import { PRICING } from '~/constants/pricing';
import { getEquipmentById, getListedEquipment } from '~/data/equipment';


const FEATURED_IDS = ['komatsu-pc30-7', 'caterpillar-305cr', 'komatsu-pc128us', 'hino-300', 'kubota-l3608'];

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();

const formatPrice = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const machines = FEATURED_IDS
  .map(id => getEquipmentById(id))
  .filter(machine => machine !== undefined);

const fleetSize = getListedEquipment().length;
</script>

<i18n lang="json">
{
  "ru": {
    "eyebrow": "Техника и цены",
    "title": "Свой парк, открытые тарифы",
    "description": "Стартовые цены с оператором. Доставка экскаватора - {delivery}, бесплатно при заказе от 3 часов.",
    "all": "Весь парк, {count} машин"
  },
  "en": {
    "eyebrow": "Equipment and rates",
    "title": "Our own fleet, public rates",
    "description": "Starting rates with an operator. Excavator delivery is {delivery}, free when you book 3 hours or more.",
    "all": "Full fleet, {count} machines"
  },
  "th": {
    "eyebrow": "เครื่องจักรและราคา",
    "title": "เครื่องจักรของเราเอง ราคาเปิดเผย",
    "description": "ราคาเริ่มต้นพร้อมคนขับ ค่าขนส่งรถขุด {delivery} ฟรีเมื่อจองตั้งแต่ 3 ชั่วโมงขึ้นไป",
    "all": "เครื่องจักรทั้งหมด {count} คัน"
  }
}
</i18n>

<template>
  <section class="bleed border-y border-default bg-elevated/60 py-14 sm:py-20">
    <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <CoreSectionHeading
        :eyebrow="t('eyebrow')"
        :title="t('title')"
        :subtitle="t('description', { delivery: formatPrice(PRICING.delivery.excavator) })"
        class="max-w-2xl"
      />

      <UButton
        :to="localeRoute({ name: 'equipment' })"
        color="neutral"
        variant="outline"
        trailingIcon="i-lucide-arrow-right"
        class="shrink-0 self-start sm:self-auto"
      >
        {{ t('all', { count: fleetSize }) }}
      </UButton>
    </div>

    <div class="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
      <EquipmentCard
        v-for="machine in machines"
        :key="machine.id"
        :machine="machine"
        isCompact
        class="max-lg:nth-5:hidden"
      />
    </div>
  </section>
</template>
