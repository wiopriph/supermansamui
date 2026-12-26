<script setup lang="ts">
import { getMainRate, type Equipment } from '~/data/equipment';


const props = defineProps<{
  machine: Equipment;
  /** Position in the catalogue, shown as "01", "02"... */
  index?: number;
  /** Photo, type, name and price only: for teasers outside the catalogue */
  isCompact?: boolean;
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();
const { rowsFor, textsFor, formatBaht } = useEquipmentSpecs(locale);

const texts = computed(() => textsFor(props.machine));
const specs = computed(() => rowsFor(props.machine).slice(0, 3));

const rate = computed(() => {
  const { unit, price } = getMainRate(props.machine);

  return { value: formatBaht(price), unit: t(unit) };
});

// Trucks lead with the trip price, so their hourly rate goes next to the shift
const extraRates = computed(() => {
  const { hour, shift } = props.machine.prices;
  const isHourExtra = Boolean(hour) && getMainRate(props.machine).unit === 'trip';

  return [
    ...(isHourExtra ? [t('hourRate', { price: formatBaht(hour ?? 0) })] : []),
    ...(shift ? [t('shift', { price: formatBaht(shift) })] : []),
  ].join(' · ');
});
</script>

<i18n lang="json">
{
  "ru": {
    "hour": "час",
    "trip": "рейс",
    "shift": "Смена {price}",
    "hourRate": "Час {price}"
  },
  "en": {
    "hour": "hour",
    "trip": "trip",
    "shift": "Shift {price}",
    "hourRate": "Hour {price}"
  },
  "th": {
    "hour": "ชม.",
    "trip": "เที่ยว",
    "shift": "เหมาวัน {price}",
    "hourRate": "ชม. {price}"
  }
}
</i18n>

<template>
  <NuxtLink
    :to="localePath({ name: 'equipment-slug', params: { slug: machine.id } })"
    class="group flex flex-col"
  >
    <div class="relative overflow-hidden rounded-sm bg-elevated">
      <img
        :src="machine.image"
        :alt="`${machine.name} - ${texts.type}`"
        loading="lazy"
        class="aspect-[4/3] w-full object-cover photo-zoom"
      >

      <span
        v-if="index"
        class="absolute top-0 left-0 bg-default px-2.5 py-1.5 font-mono text-xs font-medium text-highlighted"
      >
        {{ String(index).padStart(2, '0') }}
      </span>
    </div>

    <p
      class="data-label"
      :class="isCompact ? 'order-2 mt-1.5' : 'mt-4'"
    >
      {{ texts.type }}
    </p>

    <h3
      class="font-bold text-highlighted group-hover:text-primary"
      :class="isCompact ? 'order-1 mt-4 text-xl leading-6' : 'mt-1.5 text-2xl leading-7'"
    >
      {{ machine.name }}
    </h3>

    <p
      v-if="!isCompact"
      class="mt-2 text-sm leading-6 text-muted"
    >
      {{ texts.summary }}
    </p>

    <dl
      v-if="!isCompact"
      class="mt-4 border-t border-default"
    >
      <div
        v-for="spec in specs"
        :key="spec.key"
        class="flex items-baseline justify-between gap-4 border-b border-default py-2"
      >
        <dt class="text-sm text-muted">
          {{ spec.label }}
        </dt>

        <dd class="text-right font-mono text-sm font-medium text-highlighted">
          {{ spec.value }}
        </dd>
      </div>
    </dl>

    <div
      class="mt-auto flex flex-wrap items-baseline justify-between gap-y-1"
      :class="isCompact ? 'order-3 gap-x-3 pt-3' : 'gap-x-4 pt-4'"
    >
      <p
        class="font-display font-bold whitespace-nowrap text-highlighted"
        :class="isCompact ? 'text-xl' : 'text-2xl'"
      >
        {{ rate.value }}<span class="ml-1 font-mono text-xs font-medium text-muted">/ {{ rate.unit }}</span>
      </p>

      <p class="font-mono text-xs whitespace-nowrap text-muted">
        {{ extraRates }}
      </p>
    </div>
  </NuxtLink>
</template>
