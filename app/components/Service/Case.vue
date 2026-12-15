<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { getEquipmentById } from '~/data/equipment';


const props = defineProps<{
  slug: string
}>();

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();
const { factsFor, dateFor } = useProjectFacts(locale);

const collectionName = computed(() => `projects_${locale.value}` as keyof Collections);

const { data: project } = await useAsyncData(
  () => `service-case-${locale.value}-${props.slug}`,
  () => queryCollection(collectionName.value)
    .select('slug', 'title', 'summary', 'cover', 'location', 'date', 'equipment', 'facts', 'beforeAfter')
    .where('slug', '=', props.slug)
    .first(),
  { watch: [locale] },
);

const pair = computed(() => project.value?.beforeAfter?.[0]);
const facts = computed(() => (project.value ? factsFor(project.value).filter(fact => fact.key !== 'machines') : []));
const link = computed(() => localeRoute({ name: 'projects-slug', params: { slug: props.slug } }));

const machines = computed(() => (project.value?.equipment ?? [])
  .map(id => getEquipmentById(id)?.name)
  .filter(name => name !== undefined));
</script>

<i18n lang="json">
{
  "ru": { "eyebrow": "Кейс", "machines": "Техника на объекте", "open": "Смотреть кейс целиком" },
  "en": { "eyebrow": "Case study", "machines": "Machines on site", "open": "See the full case study" },
  "th": { "eyebrow": "ผลงานตัวอย่าง", "machines": "เครื่องจักรที่ใช้ในงาน", "open": "ดูรายละเอียดผลงาน" }
}
</i18n>

<template>
  <section
    v-if="project"
    class="grid gap-7 py-14 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12"
  >
    <BeforeAfterSlider
      v-if="pair"
      v-bind="pair"
    />

    <img
      v-else
      :src="project.cover"
      :alt="project.title"
      loading="lazy"
      class="aspect-video w-full rounded-sm object-cover"
    >

    <div>
      <p class="eyebrow">
        {{ t('eyebrow') }} · {{ project.location }} · {{ dateFor(project.date) }}
      </p>

      <h2 class="mt-4 text-2xl leading-tight font-semibold text-highlighted sm:text-3xl">
        <NuxtLink
          :to="link"
          class="hover:text-primary"
        >
          {{ project.title }}
        </NuxtLink>
      </h2>

      <p class="mt-3 text-base leading-7 text-muted">
        {{ project.summary }}
      </p>

      <dl
        v-if="facts.length"
        class="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-default pt-4"
      >
        <div
          v-for="fact in facts"
          :key="fact.key"
        >
          <dt class="data-label">
            {{ fact.label }}
          </dt>

          <dd class="mt-0.5 font-display text-2xl font-semibold text-highlighted">
            {{ fact.value }}
          </dd>
        </div>
      </dl>

      <p
        v-if="machines.length"
        class="mt-4 border-t border-default pt-4 text-sm leading-6 text-muted"
      >
        <span class="data-label mr-2">{{ t('machines') }}</span>
        {{ machines.join(' · ') }}
      </p>

      <NuxtLink
        :to="link"
        class="mt-5 inline-flex items-center gap-2 font-semibold text-highlighted underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
      >
        {{ t('open') }}

        <UIcon
          name="i-lucide-arrow-right"
          class="size-4"
        />
      </NuxtLink>
    </div>
  </section>
</template>
