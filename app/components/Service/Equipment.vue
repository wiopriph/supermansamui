<script setup lang="ts">
type PriceItem = {
  label: string
  value: string | number
};

type EquipmentItem = {
  title: string
  subtitle?: string
  description?: string
  image?: string
  prices?: PriceItem[]
  to?: string
};

const props = defineProps<{
  title: string
  note?: string
  items: EquipmentItem[]
  /** Show only this many rows until the visitor expands the table */
  collapsedCount?: number
}>();

const { t } = useI18n();

const isExpanded = ref(false);
const isCollapsible = computed(() => Boolean(props.collapsedCount) && props.items.length > (props.collapsedCount ?? 0));
const isRowShown = (index: number) => !isCollapsible.value || isExpanded.value || index < (props.collapsedCount ?? 0);

const priceLabels = computed(() => (props.items[0]?.prices ?? []).map(price => price.label));
</script>

<i18n lang="json">
{
  "ru": { "showAll": "Показать все машины: {count}" },
  "en": { "showAll": "Show all {count} machines" },
  "th": { "showAll": "ดูเครื่องจักรทั้งหมด {count} คัน" }
}
</i18n>

<template>
  <section class="py-14">
    <CoreSectionHeading
      :title="props.title"
      :subtitle="props.note"
    />

    <div class="mt-10 border-t border-inverted">
      <div class="hidden items-center gap-5 border-b border-default py-2.5 lg:flex">
        <span class="w-24 shrink-0" />

        <span class="flex-1" />

        <span
          v-for="label in priceLabels"
          :key="label"
          class="data-label w-28 shrink-0 text-right"
        >{{ label }}</span>

        <span class="w-4 shrink-0" />
      </div>

      <NuxtLink
        v-for="(item, index) in props.items"
        v-show="isRowShown(index)"
        :key="item.title"
        :to="item.to"
        class="group flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-default py-4 hover:bg-elevated/60 lg:flex-nowrap"
      >
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.title"
          loading="lazy"
          class="h-16 w-24 shrink-0 rounded-xs object-cover"
        >

        <div class="min-w-0 flex-1">
          <h3 class="text-xl leading-6 font-semibold text-highlighted group-hover:text-primary">
            {{ item.title }}
          </h3>

          <p
            v-if="item.subtitle"
            class="mt-1 text-sm text-default"
          >
            {{ item.subtitle }}
          </p>

          <p
            v-if="item.description"
            class="mt-1 line-clamp-2 hidden text-sm leading-5 text-muted sm:block"
          >
            {{ item.description }}
          </p>
        </div>

        <dl class="flex w-full gap-8 lg:contents">
          <div
            v-for="price in item.prices"
            :key="price.label"
            class="lg:w-28 lg:shrink-0 lg:text-right"
          >
            <dt class="data-label lg:hidden">
              {{ price.label }}
            </dt>

            <dd class="font-mono text-base font-medium whitespace-nowrap text-highlighted">
              {{ price.value }}
            </dd>
          </div>
        </dl>

        <UIcon
          name="i-lucide-arrow-right"
          class="hidden size-4 shrink-0 text-dimmed group-hover:text-primary lg:block"
        />
      </NuxtLink>
    </div>

    <UButton
      v-if="isCollapsible && !isExpanded"
      color="neutral"
      variant="outline"
      trailingIcon="i-lucide-chevron-down"
      class="mt-5"
      @click="isExpanded = true"
    >
      {{ t('showAll', { count: props.items.length }) }}
    </UButton>
  </section>
</template>
