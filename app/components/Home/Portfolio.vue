<script setup lang="ts">
import { JOBS_IN_YEAR, JOBS_YEAR } from '~/constants/company';
import type { DistrictKey } from '~/constants/districts';


type Project = {
  slug: string;
  title: string;
  summary: string;
  cover: string;
  location: string;
  district?: DistrictKey;
  date: string | Date;
  service: string;
  equipment?: string[];
  facts?: { areaSqm?: number | null; durationDays?: number | null; truckTrips?: number | null } | null;
  beforeAfter?: { beforeImage: string; beforeAlt: string; afterImage: string; afterAlt: string }[];
};

const props = defineProps<{
  projects: Project[];
}>();

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();
const { labelFor } = useServiceLabels(locale);
const { factsFor } = useProjectFacts(locale);

// The lead case needs a before/after pair; one with filled-in facts is preferred
const featured = computed(() =>
  props.projects.find(project => project.beforeAfter?.length && project.facts?.areaSqm) ??
  props.projects.find(project => project.beforeAfter?.length) ??
  props.projects[0]);

const others = computed(() => props.projects.filter(project => project.slug !== featured.value?.slug).slice(0, 3));

const featuredFacts = computed(() => (featured.value ? factsFor(featured.value).slice(0, 3) : []));
const featuredPair = computed(() => featured.value?.beforeAfter?.[0]);
const featuredLink = computed(() => localeRoute({ name: 'projects-slug', params: { slug: featured.value?.slug } }));

const districtCounts = computed(() => {
  const counts: Partial<Record<DistrictKey, number>> = {};

  for (const project of props.projects) {
    if (project.district) {
      counts[project.district] = (counts[project.district] ?? 0) + 1;
    }
  }

  return counts;
});
</script>

<i18n lang="json">
{
  "ru": {
    "eyebrow": "Портфолио",
    "title": "Объекты по всему острову",
    "description": "За последний год сдали больше {count} объектов - часть из них разобрали подробно: фото до и после, техника, сроки.",
    "all": "Все кейсы",
    "view": "Смотреть кейс",
    "island": "Работаем по всему острову"
  },
  "en": {
    "eyebrow": "Portfolio",
    "title": "Jobs across the island",
    "description": "We completed over {count} jobs in the last year - some of them are written up in detail: before and after photos, machines, timing.",
    "all": "All case studies",
    "view": "View case study",
    "island": "We work all over the island"
  },
  "th": {
    "eyebrow": "ผลงาน",
    "title": "ผลงานทั่วทั้งเกาะ",
    "description": "ในปีที่ผ่านมาเราทำงานเสร็จมากกว่า {count} งาน - บางงานมีรายละเอียดครบ ทั้งรูปก่อนและหลัง เครื่องจักร และระยะเวลา",
    "all": "ผลงานทั้งหมด",
    "view": "ดูผลงาน",
    "island": "รับงานทั่วทั้งเกาะ"
  }
}
</i18n>

<template>
  <section
    v-if="featured"
    class="bleed border-y border-default bg-elevated/60 py-14 sm:py-20"
  >
    <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <CoreSectionHeading
        :eyebrow="t('eyebrow')"
        :title="t('title')"
        :subtitle="t('description', { year: JOBS_YEAR, count: JOBS_IN_YEAR })"
        class="max-w-2xl"
      />

      <UButton
        :to="localeRoute({ name: 'projects' })"
        color="neutral"
        variant="outline"
        trailingIcon="i-lucide-arrow-right"
        class="shrink-0 self-start sm:self-auto"
      >
        {{ t('all') }}
      </UButton>
    </div>

    <div class="mt-9 grid gap-7 lg:grid-cols-[1.5fr_1fr]">
      <article class="overflow-hidden rounded-sm bg-default ring ring-default">
        <BeforeAfterSlider
          v-if="featuredPair"
          v-bind="featuredPair"
          class="rounded-none!"
        />

        <img
          v-else
          :src="featured.cover"
          :alt="featured.title"
          loading="lazy"
          class="aspect-video w-full object-cover"
        >

        <div class="p-5 sm:p-6">
          <p class="data-label">
            {{ featured.location }} · {{ labelFor(featured.service) }}
          </p>

          <h3 class="mt-2 text-2xl leading-tight font-semibold text-highlighted sm:text-3xl">
            <NuxtLink
              :to="featuredLink"
              class="hover:text-primary"
            >
              {{ featured.title }}
            </NuxtLink>
          </h3>

          <p class="mt-3 line-clamp-3 text-base leading-7 text-muted">
            {{ featured.summary }}
          </p>

          <div class="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-default pt-4">
            <dl class="flex flex-wrap gap-x-8 gap-y-3">
              <div
                v-for="fact in featuredFacts"
                :key="fact.key"
              >
                <dt class="data-label">
                  {{ fact.label }}
                </dt>

                <dd class="mt-0.5 font-display text-xl font-semibold text-highlighted">
                  {{ fact.value }}
                </dd>
              </div>
            </dl>

            <NuxtLink
              :to="featuredLink"
              class="inline-flex items-center gap-2 border-b-2 border-primary pb-0.5 text-sm font-semibold text-highlighted hover:text-primary"
            >
              {{ t('view') }}

              <UIcon
                name="i-lucide-arrow-right"
                class="size-4"
              />
            </NuxtLink>
          </div>
        </div>
      </article>

      <aside class="flex flex-col rounded-sm bg-default p-5 ring ring-default">
        <HomeIslandMap
          :counts="districtCounts"
          class="flex-1"
        />

        <p class="border-t border-default pt-4 text-sm text-muted">
          {{ t('island') }}
        </p>
      </aside>
    </div>

    <div class="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="project in others"
        :key="project.slug"
        :slug="project.slug"
        :title="project.title"
        :cover="project.cover"
        :location="project.location"
        :date="project.date"
        :service="project.service"
        class="sm:last:hidden lg:last:block"
      />
    </div>
  </section>
</template>
