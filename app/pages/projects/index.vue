<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { JOBS_IN_YEAR } from '~/constants/company';
import { DISTRICTS, type DistrictKey } from '~/constants/districts';
import { SERVICE_ROUTE, type ServiceKey } from '~/constants/services';


const { t, locale } = useI18n();

const collectionName = computed(() => `projects_${locale.value}` as keyof Collections);

const { data: projects } = await useAsyncData(
  () => `projects-list-${locale.value}`,
  () => queryCollection(collectionName.value)
    .select('slug', 'title', 'cover', 'location', 'district', 'date', 'service', 'beforeAfter')
    .order('date', 'DESC')
    .all(),
  { watch: [locale] },
);

const projectItems = computed(() => projects.value || []);

const { labelFor } = useServiceLabels(locale);

const activeService = ref<ServiceKey | null>(null);
const activeDistrict = ref<DistrictKey | null>(null);

const countBy = (key: 'service' | 'district') => {
  const counts: Record<string, number> = {};

  for (const project of projectItems.value) {
    const value = project[key];

    if (value) {
      counts[value] = (counts[value] ?? 0) + 1;
    }
  }

  return counts;
};

const serviceOptions = computed(() => {
  const counts = countBy('service');

  return (Object.keys(SERVICE_ROUTE) as ServiceKey[])
    .filter(key => counts[key])
    .map(key => ({ key, label: labelFor(key), count: counts[key] }));
});

const districtOptions = computed(() => {
  const counts = countBy('district');

  return DISTRICTS
    .filter(district => counts[district.key])
    .map(district => ({
      key: district.key,
      label: district.label[locale.value as 'en' | 'ru' | 'th'] ?? district.label.en,
      count: counts[district.key],
    }));
});

const isShown = (project: { service: string; district?: string }) =>
  (!activeService.value || project.service === activeService.value) &&
  (!activeDistrict.value || project.district === activeDistrict.value);

const hasResults = computed(() => projectItems.value.some(isShown));

const filterGroups = computed(() => [
  { kind: 'service' as const, label: t('serviceFilter'), options: serviceOptions.value, active: activeService.value },
  { kind: 'district' as const, label: t('districtFilter'), options: districtOptions.value, active: activeDistrict.value },
]);

const activePillClass = 'border-inverted bg-inverted text-inverted';
const idlePillClass = 'border-default bg-elevated text-default hover:border-accented';

const setFilter = (kind: 'service' | 'district', key: string) => {
  if (kind === 'service') {
    activeService.value = (key || null) as ServiceKey | null;
  } else {
    activeDistrict.value = (key || null) as DistrictKey | null;
  }
};

const resetFilters = () => {
  activeService.value = null;
  activeDistrict.value = null;
};

useHead(() => ({
  title: t('seo.title'),
  meta: [
    { name: 'description', content: t('seo.description') },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { property: 'og:title', content: t('seo.title') },
    { property: 'og:description', content: t('seo.description') },
    { property: 'og:image', content: 'https://supermansamui.com/images/services/land-clearing/hero.webp' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: t('seo.title') },
    { name: 'twitter:description', content: t('seo.description') },
    { name: 'twitter:image', content: 'https://supermansamui.com/images/services/land-clearing/hero.webp' },
  ],
}));
</script>

<i18n lang="json">
{
  "ru": {
    "seo": {
      "title": "Проекты на Самуи",
      "description": "Примеры выполненных земляных работ, расчистки участков, дренажа и работы техники на Самуи."
    },
    "title": "Выполненные работы",
    "description": "Примеры объектов на Самуи: фото, задачи, услуги и краткое описание выполненных работ.",
    "empty": "Проекты пока не добавлены.",
    "eyebrow": "Портфолио · {shown} кейсов из {total}+ объектов за последний год",
    "all": "Все",
    "serviceFilter": "Услуга",
    "districtFilter": "Район",
    "noResults": "По этим фильтрам кейсов пока нет.",
    "reset": "Сбросить фильтры"
  },
  "en": {
    "seo": {
      "title": "Projects on Koh Samui",
      "description": "Examples of completed earthworks, land clearing, drainage and machinery work on Koh Samui."
    },
    "title": "Completed work",
    "description": "Project examples from Koh Samui with photos, services, locations and short descriptions.",
    "empty": "No projects have been added yet.",
    "eyebrow": "Portfolio · {shown} case studies out of {total}+ jobs in the last year",
    "all": "All",
    "serviceFilter": "Service",
    "districtFilter": "Area",
    "noResults": "No case studies match these filters yet.",
    "reset": "Reset filters"
  },
  "th": {
    "seo": {
      "title": "ผลงานบนเกาะสมุย",
      "description": "ตัวอย่างงานดิน ถางที่ งานระบายน้ำ และงานเครื่องจักรบนเกาะสมุย"
    },
    "title": "งานที่ทำเสร็จแล้ว",
    "description": "ตัวอย่างโครงการบนเกาะสมุย พร้อมรูปภาพ บริการ สถานที่ และคำอธิบายสั้น ๆ",
    "empty": "ยังไม่มีการเพิ่มผลงาน",
    "eyebrow": "ผลงาน · {shown} งานตัวอย่าง จากกว่า {total} งานในปีที่ผ่านมา",
    "all": "ทั้งหมด",
    "serviceFilter": "บริการ",
    "districtFilter": "พื้นที่",
    "noResults": "ยังไม่มีผลงานที่ตรงกับตัวกรองนี้",
    "reset": "ล้างตัวกรอง"
  }
}
</i18n>

<template>
  <div>
    <div class="pb-14 sm:pb-20">
      <header class="pt-10 pb-8 sm:pt-14">
        <p class="eyebrow">
          {{ t('eyebrow', { shown: projectItems.length, total: JOBS_IN_YEAR }) }}
        </p>

        <h1 class="mt-5 text-4xl leading-[1.05] font-bold text-highlighted sm:text-6xl">
          {{ t('title') }}
        </h1>

        <p class="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          {{ t('description') }}
        </p>
      </header>

      <template v-if="projectItems.length">
        <div class="border-y border-default py-4">
          <div class="grid grid-cols-2 gap-3 sm:hidden">
            <label
              v-for="group in filterGroups"
              :key="group.kind"
              class="block"
            >
              <span class="data-label">{{ group.label }}</span>

              <span class="relative mt-1.5 block">
                <select
                  :value="group.active ?? ''"
                  class="w-full appearance-none rounded-sm bg-elevated py-2.5 pr-9 pl-3 text-base font-medium text-highlighted ring ring-default focus:ring-2 focus:ring-primary focus:outline-none"
                  @change="setFilter(group.kind, ($event.target as HTMLSelectElement).value)"
                >
                  <option value="">
                    {{ t('all') }}
                  </option>

                  <option
                    v-for="option in group.options"
                    :key="option.key"
                    :value="option.key"
                  >
                    {{ option.label }} ({{ option.count }})
                  </option>
                </select>

                <UIcon
                  name="i-lucide-chevron-down"
                  class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
                />
              </span>
            </label>
          </div>

          <div class="hidden space-y-3 sm:block">
            <div
              v-for="group in filterGroups"
              :key="group.kind"
              class="flex items-start gap-3"
            >
              <span class="data-label w-16 shrink-0 pt-2.5">{{ group.label }}</span>

              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  class="rounded-full border px-3.5 py-1.5 text-sm font-medium"
                  :class="group.active === null ? activePillClass : idlePillClass"
                  @click="setFilter(group.kind, '')"
                >
                  {{ t('all') }}
                </button>

                <button
                  v-for="option in group.options"
                  :key="option.key"
                  type="button"
                  class="rounded-full border px-3.5 py-1.5 text-sm font-medium"
                  :class="group.active === option.key ? activePillClass : idlePillClass"
                  @click="setFilter(group.kind, option.key)"
                >
                  {{ option.label }}

                  <sup class="ml-0.5 font-mono text-[10px] opacity-60">{{ option.count }}</sup>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- v-show keeps every project link in the HTML regardless of the filter -->
        <div class="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            v-for="project in projectItems"
            v-show="isShown(project)"
            :key="project.slug"
            :slug="project.slug"
            :title="project.title"
            :cover="project.cover"
            :location="project.location"
            :date="project.date"
            :service="project.service"
            :hasBeforeAfter="Boolean(project.beforeAfter?.length)"
          />
        </div>

        <div
          v-if="!hasResults"
          class="py-10 text-center"
        >
          <p class="text-muted">
            {{ t('noResults') }}
          </p>

          <UButton
            color="neutral"
            variant="outline"
            class="mt-4"
            @click="resetFilters"
          >
            {{ t('reset') }}
          </UButton>
        </div>
      </template>

      <UAlert
        v-else
        color="neutral"
        variant="soft"
        :title="t('empty')"
      />

      <CoreFloatingContact page="projects" />
    </div>

    <CoreContacts
      page="projects"
      location="projects_bottom"
    />
  </div>
</template>
