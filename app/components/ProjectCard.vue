<script setup lang="ts">
const props = defineProps<{
  slug: string;
  title: string;
  cover: string;
  location: string;
  date: string | Date;
  service: string;
  hasBeforeAfter?: boolean;
}>();

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();
const { labelFor } = useServiceLabels(locale);
const { dateFor } = useProjectFacts(locale);

// "Lamai, Koh Samui" -> "Lamai": the island is implied everywhere on the site
const district = computed(() => props.location.split(/[,→]/)[0]?.trim() || props.location);
</script>

<i18n lang="json">
{
  "ru": { "beforeAfter": "До / после" },
  "en": { "beforeAfter": "Before / after" },
  "th": { "beforeAfter": "ก่อน / หลัง" }
}
</i18n>

<template>
  <NuxtLink
    :to="localeRoute({ name: 'projects-slug', params: { slug } })"
    class="group block focus-visible:outline-none"
  >
    <div class="relative overflow-hidden rounded-sm bg-elevated">
      <img
        :src="cover"
        :alt="title"
        loading="lazy"
        class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      >

      <span class="data-label absolute bottom-0 left-0 bg-default px-2.5 py-1.5 text-highlighted">
        {{ labelFor(service) }}
      </span>

      <span
        v-if="hasBeforeAfter"
        class="data-label absolute right-0 bottom-0 bg-primary px-2.5 py-1.5 text-white"
      >
        {{ t('beforeAfter') }}
      </span>
    </div>

    <p class="data-label mt-4">
      {{ district }} · {{ dateFor(date) }}
    </p>

    <h3 class="mt-1.5 text-xl leading-snug font-semibold text-highlighted group-hover:text-primary group-focus-visible:text-primary">
      {{ title }}
    </h3>
  </NuxtLink>
</template>
