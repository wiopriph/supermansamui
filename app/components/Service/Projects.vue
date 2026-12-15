<script setup lang="ts">
import { getEquipmentById, type EquipmentCategory } from '~/data/equipment';


const props = defineProps<{
  service?: string
  /** Show projects where a machine of this category worked, whatever the project's service */
  equipmentCategory?: EquipmentCategory
  /** Pin exact projects, in this order */
  slugs?: string[]
  /** Slugs already shown elsewhere on the page */
  exclude?: string[]
  limit?: number
}>();

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();
const collectionName = computed(() => `projects_${locale.value}` as 'projects_en' | 'projects_ru' | 'projects_th');

const { data: projects } = await useAsyncData(
  () => `service-projects-${locale.value}`,
  () => queryCollection(collectionName.value)
    .select('slug', 'title', 'cover', 'location', 'date', 'service', 'equipment', 'beforeAfter')
    .order('date', 'DESC')
    .all(),
  { watch: [locale] },
);

const latestProjects = computed(() => {
  const all = projects.value ?? [];

  let matched = all;

  if (props.slugs) {
    matched = props.slugs.map(slug => all.find(project => project.slug === slug)).filter(project => project !== undefined);
  } else if (props.equipmentCategory) {
    matched = all.filter(project => (project.equipment ?? []).some(id => getEquipmentById(id)?.category === props.equipmentCategory));
  } else if (props.service && props.service !== 'earthworks') {
    matched = all.filter(project => project.service === props.service);
  }

  return matched
    .filter(project => !props.exclude?.includes(project.slug))
    .slice(0, props.limit ?? 3);
});

const titleKey = computed(() => {
  if (props.equipmentCategory) {
    return props.equipmentCategory === 'truck' ? 'titleTruck' : 'titleExcavator';
  }

  return props.service ? 'title' : 'titleAll';
});
</script>

<i18n lang="json">
{
  "ru": {
    "serviceProjects": {
      "title": "Ещё проекты по этой услуге",
      "titleAll": "Выполненные работы на Самуи",
      "description": "Разбор с фото: что было, что сделали, какая техника работала.",
      "descriptionAll": "Расчистка участков, рытьё котлованов, дренаж, выравнивание - смотрите реальные объекты с фото.",
      "viewAll": "Все проекты",
      "titleExcavator": "Где работали наши экскаваторы",
      "titleTruck": "Что и куда мы возили"
    }
  },
  "en": {
    "serviceProjects": {
      "title": "More projects for this service",
      "titleAll": "Completed work on Koh Samui",
      "description": "Write-ups with photos: what the site looked like, what we did and which machines worked.",
      "descriptionAll": "Land clearing, pool excavations, drainage, leveling - real projects with photos from across the island.",
      "viewAll": "All projects",
      "titleExcavator": "Where our excavators worked",
      "titleTruck": "What we hauled and where"
    }
  },
  "th": {
    "serviceProjects": {
      "title": "ผลงานอื่นของบริการนี้",
      "titleAll": "งานที่เสร็จแล้วบนเกาะสมุย",
      "description": "รายละเอียดพร้อมรูป: สภาพก่อนทำ สิ่งที่เราทำ และเครื่องจักรที่ใช้",
      "descriptionAll": "เคลียร์พื้นที่ ขุดบ่อ ระบายน้ำ ปรับระดับ - ดูงานจริงพร้อมรูปภาพจากทั่วเกาะ",
      "viewAll": "ผลงานทั้งหมด",
      "titleExcavator": "งานที่รถขุดของเราทำ",
      "titleTruck": "เราขนอะไร ไปที่ไหน"
    }
  }
}
</i18n>

<template>
  <section
    v-if="latestProjects.length"
    class="py-14"
  >
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <CoreSectionHeading
        :title="t(`serviceProjects.${titleKey}`)"
        :subtitle="titleKey === 'titleAll' ? t('serviceProjects.descriptionAll') : t('serviceProjects.description')"
      />

      <UButton
        :to="localeRoute({ name: 'projects' })"
        variant="outline"
        color="neutral"
        trailingIcon="i-lucide-arrow-right"
      >
        {{ t('serviceProjects.viewAll') }}
      </UButton>
    </div>

    <div class="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="project in latestProjects"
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
  </section>
</template>
