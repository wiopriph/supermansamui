<script setup lang="ts">
import { PRICING } from '~/constants/pricing';
import { getEquipmentById, getListedEquipment } from '~/data/equipment';


const FEATURED_IDS = ['komatsu-pc30-7', 'caterpillar-305cr', 'komatsu-pc128us', 'hino-300', 'kubota-l3608'];

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();

const formatPrice = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const machines = computed(() => FEATURED_IDS
  .map(id => getEquipmentById(id))
  .filter(machine => machine !== undefined)
  .map((machine) => {
    const { hour, trip, shift } = machine.prices;

    return {
      id: machine.id,
      name: machine.name,
      image: machine.image,
      type: machine.i18n[locale.value as 'en' | 'ru' | 'th']?.type ?? machine.i18n.en.type,
      mainPrice: hour ? t('perHour', { price: formatPrice(hour) }) : t('perTrip', { price: formatPrice(trip ?? 0) }),
      shiftPrice: t('perShift', { price: formatPrice(shift) }),
    };
  }));

const fleetSize = getListedEquipment().length;
</script>

<i18n lang="json">
{
  "ru": {
    "eyebrow": "Техника и цены",
    "title": "Свой парк, открытые тарифы",
    "description": "Стартовые цены с оператором. Доставка экскаватора - {delivery}, бесплатно при заказе от 3 часов.",
    "all": "Весь парк, {count} машин",
    "perHour": "{price}/час",
    "perTrip": "{price}/рейс",
    "perShift": "{price}/смена"
  },
  "en": {
    "eyebrow": "Equipment and rates",
    "title": "Our own fleet, public rates",
    "description": "Starting rates with an operator. Excavator delivery is {delivery}, free when you book 3 hours or more.",
    "all": "Full fleet, {count} machines",
    "perHour": "{price}/hour",
    "perTrip": "{price}/trip",
    "perShift": "{price}/day"
  },
  "th": {
    "eyebrow": "เครื่องจักรและราคา",
    "title": "เครื่องจักรของเราเอง ราคาเปิดเผย",
    "description": "ราคาเริ่มต้นพร้อมคนขับ ค่าขนส่งรถขุด {delivery} ฟรีเมื่อจองตั้งแต่ 3 ชั่วโมงขึ้นไป",
    "all": "เครื่องจักรทั้งหมด {count} คัน",
    "perHour": "{price}/ชม.",
    "perTrip": "{price}/เที่ยว",
    "perShift": "{price}/วัน"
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
      <NuxtLink
        v-for="machine in machines"
        :key="machine.id"
        :to="localeRoute({ name: 'equipment-slug', params: { slug: machine.id } })"
        class="group flex flex-col overflow-hidden max-lg:nth-5:hidden rounded-sm bg-default ring ring-default hover:ring-accented focus-visible:outline-none"
      >
        <img
          :src="machine.image"
          :alt="machine.name"
          loading="lazy"
          class="aspect-[4/3] w-full object-cover"
        >

        <div class="flex flex-1 flex-col p-4">
          <h3 class="text-lg leading-tight font-semibold text-highlighted group-hover:text-primary sm:text-xl">
            {{ machine.name }}
          </h3>

          <p class="mt-1 mb-4 line-clamp-2 text-sm text-muted">
            {{ machine.type }}
          </p>

          <p class="mt-auto flex flex-wrap justify-between gap-x-3 gap-y-1 border-t lg:flex-col border-default pt-3 font-mono text-[13px]">
            <span class="font-medium text-highlighted">{{ machine.mainPrice }}</span>

            <span class="text-dimmed">{{ machine.shiftPrice }}</span>
          </p>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
