<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { getEquipmentById } from '~/data/equipment';


const SITE_URL = 'https://supermansamui.com';

const OG_LOCALE: Record<string, string> = {
  en: 'en_US',
  ru: 'ru_RU',
  th: 'th_TH',
};

function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
}


const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();

const slug = computed(() => String(route.params.slug || ''));
const collectionName = computed(() => `projects_${locale.value}` as keyof Collections);

const { data: project } = await useAsyncData(
  () => `project-${locale.value}-${slug.value}`,
  () => queryCollection(collectionName.value).where('slug', '=', slug.value)
    .first(),
  { watch: [locale, slug] },
);

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' });
}

const { data: relatedProjects } = await useAsyncData(
  () => `project-related-${locale.value}-${slug.value}`,
  async () => {
    const sameService = await queryCollection(collectionName.value)
      .where('service', '=', project.value!.service)
      .where('slug', '<>', slug.value)
      .order('date', 'DESC')
      .limit(3)
      .all();

    if (sameService.length >= 2) return sameService.slice(0, 3);

    const excludeSlugs = [slug.value, ...sameService.map(p => p.slug)];
    const needed = 3 - sameService.length;
    const others = await queryCollection(collectionName.value)
      .where('slug', 'NOT IN', excludeSlugs)
      .order('date', 'DESC')
      .limit(needed)
      .all();

    return [...sameService, ...others];
  },
  { watch: [locale, slug] },
);

// ─── Service helpers ──────────────────────────────────────────────────────────

const { labelFor, routeFor, relatedFor } = useServiceLabels(locale);

const serviceLabel = computed(() => labelFor(project.value?.service ?? ''));
const servicePath = computed(() => routeFor(project.value?.service ?? ''));
const relatedServices = computed(() => relatedFor(project.value?.service ?? ''));

// ─── URLs & paths ─────────────────────────────────────────────────────────────

const projectPath = computed(() =>
  localePath({ name: 'projects-slug', params: { slug: slug.value } }),
);
const projectsListPath = computed(() => localePath({ name: 'projects' }));
const canonicalUrl = computed(() => absoluteUrl(projectPath.value));

const contactMessage = computed(() => (project.value ?
  t('contactMessage', { title: project.value.title, location: project.value.location }) :
  ''));

const coverUrl = computed(() => absoluteUrl(project.value?.cover ?? ''));

// ─── Equipment used ──────────────────────────────────────────────────────────

const formatPrice = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const equipmentUsed = computed(() => (project.value?.equipment ?? [])
  .map(id => getEquipmentById(id))
  .filter(machine => machine !== undefined)
  .map((machine) => {
    const { hour, trip } = machine.prices;

    let price = '';

    if (hour) {
      price = t('perHour', { price: formatPrice(hour) });
    } else if (trip) {
      price = t('perTrip', { price: formatPrice(trip) });
    }

    return {
      id: machine.id,
      name: machine.name,
      image: machine.image,
      type: machine.i18n[locale.value as 'en' | 'ru' | 'th']?.type ?? machine.i18n.en.type,
      price,
    };
  }));

// ─── Fact sheet ──────────────────────────────────────────────────────────────

const { factsFor, dateFor } = useProjectFacts(locale);

const specs = computed(() => {
  if (!project.value) return [];

  return [
    { key: 'location', label: t('locationLabel'), value: project.value.location },
    { key: 'service', label: t('serviceLabel'), value: serviceLabel.value, to: servicePath.value },
    ...factsFor(project.value),
    { key: 'date', label: t('dateLabel'), value: dateFor(project.value.date) },
  ];
});

const mainPair = computed(() => project.value?.beforeAfter?.[0]);
const otherPairs = computed(() => project.value?.beforeAfter?.slice(1) ?? []);

// ─── Gallery ──────────────────────────────────────────────────────────────────

const galleryItems = computed(() => (project.value?.gallery ?? []).map(item => ({ src: item.src, alt: item.alt })));

// ─── Schema ───────────────────────────────────────────────────────────────────

const jsonLd = computed(() => {
  if (!project.value) return {};

  const images = [coverUrl.value, ...project.value.gallery.map(item => absoluteUrl(item.src))];
  const dateIso = new Date(project.value.date).toISOString();
  const businessRef = { '@id': `${SITE_URL}#business` };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl.value}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl.value },
        headline: project.value.title,
        description: project.value.summary,
        image: images,
        datePublished: dateIso,
        dateModified: dateIso,
        inLanguage: locale.value,
        author: businessRef,
        publisher: businessRef,
        keywords: [...new Set([serviceLabel.value, project.value.location, 'Koh Samui', 'Superman Samui'])].join(', '),
        articleSection: serviceLabel.value,
        about: {
          '@type': 'Service',
          name: serviceLabel.value,
          provider: businessRef,
          areaServed: project.value.location,
          serviceType: serviceLabel.value,
        },
        contentLocation: {
          '@type': 'Place',
          name: project.value.location,
          containedInPlace: { '@type': 'Place', name: 'Koh Samui, Surat Thani, Thailand' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl.value}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('nav.home'), item: absoluteUrl(localePath({ name: 'index' })) },
          { '@type': 'ListItem', position: 2, name: t('nav.projects'), item: absoluteUrl(projectsListPath.value) },
          { '@type': 'ListItem', position: 3, name: project.value.title, item: canonicalUrl.value },
        ],
      },
    ],
  };
});

// ─── Head ─────────────────────────────────────────────────────────────────────

useHead(() => {
  if (!project.value) return {};

  const dateIso = new Date(project.value.date).toISOString();

  return {
    title: project.value.title,
    link: [{ rel: 'canonical', href: canonicalUrl.value }],
    meta: [
      { name: 'description', content: project.value.summary },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },

      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: canonicalUrl.value },
      { property: 'og:title', content: project.value.title },
      { property: 'og:description', content: project.value.summary },
      { property: 'og:image', content: coverUrl.value },
      { property: 'og:image:alt', content: project.value.title },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: OG_LOCALE[locale.value] ?? 'en_US' },
      { property: 'og:site_name', content: 'Superman Samui' },

      { property: 'article:published_time', content: dateIso },
      { property: 'article:modified_time', content: dateIso },
      { property: 'article:section', content: serviceLabel.value },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: project.value.title },
      { name: 'twitter:description', content: project.value.summary },
      { name: 'twitter:image', content: coverUrl.value },
    ],
    script: [{ key: 'project-schema', type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }],
  };
});
</script>

<i18n lang="json">
{
  "ru": {
    "nav": {
      "home": "Главная",
      "projects": "Все проекты",
      "crumb": "Проекты"
    },
    "details": "О проекте",
    "serviceLabel": "Услуга",
    "locationLabel": "Локация",
    "gallery": "Фотоотчёт",
    "beforeAfterTitle": "До и после",
    "relatedProjects": "Похожие проекты",
    "relatedServices": "Связанные услуги",
    "contacts": "Обсудить похожий проект",
    "contactsDescription": "Расскажите о вашем участке - подберём технику и порядок работ.",
    "contactButton": "Обсудить мою задачу",
    "contactMessage": "Здравствуйте! Увидел у вас проект «{title}» ({location}). У меня похожая задача, хочу обсудить.",
    "equipmentUsed": "Техника на объекте",
    "dateLabel": "Дата",
    "moreBeforeAfter": "Ещё до и после",
    "perHour": "от {price}/час",
    "perTrip": "от {price}/рейс",
    "sideTitle": "Похожая задача?",
    "sideDescription": "Опишите задачу и пришлите фото или адрес - назовём цену и срок."
  },
  "en": {
    "nav": {
      "home": "Home",
      "projects": "All projects",
      "crumb": "Projects"
    },
    "details": "Project details",
    "serviceLabel": "Service",
    "locationLabel": "Location",
    "gallery": "Photo report",
    "beforeAfterTitle": "Before & after",
    "relatedProjects": "Related projects",
    "relatedServices": "Related services",
    "contacts": "Discuss a similar project",
    "contactsDescription": "Tell us about your site and we will suggest the right machinery and work plan.",
    "contactButton": "Discuss my job",
    "contactMessage": "Hi! I saw your project \"{title}\" ({location}). I have a similar job and would like to discuss it.",
    "equipmentUsed": "Machines on site",
    "dateLabel": "Date",
    "moreBeforeAfter": "More before & after",
    "perHour": "from {price}/hr",
    "perTrip": "from {price}/trip",
    "sideTitle": "A similar job?",
    "sideDescription": "Describe the job and send photos or the address - we will quote a price and timing."
  },
  "th": {
    "nav": {
      "home": "หน้าหลัก",
      "projects": "ผลงานทั้งหมด",
      "crumb": "ผลงาน"
    },
    "details": "เกี่ยวกับโครงการ",
    "serviceLabel": "บริการ",
    "locationLabel": "สถานที่",
    "gallery": "ภาพหน้างาน",
    "beforeAfterTitle": "ก่อนและหลัง",
    "relatedProjects": "โครงการที่เกี่ยวข้อง",
    "relatedServices": "บริการที่เกี่ยวข้อง",
    "contacts": "คุยเรื่องโครงการที่คล้ายกัน",
    "contactsDescription": "บอกเราเกี่ยวกับพื้นที่ของคุณ แล้วเราจะแนะนำเครื่องจักรและลำดับงานที่เหมาะสม",
    "contactButton": "ปรึกษางานของฉัน",
    "contactMessage": "สวัสดีครับ/ค่ะ เห็นผลงาน \"{title}\" ({location}) ของคุณ ผม/ดิฉันมีงานคล้ายกัน อยากปรึกษาครับ/ค่ะ",
    "equipmentUsed": "เครื่องจักรที่ใช้ในงาน",
    "dateLabel": "วันที่",
    "moreBeforeAfter": "ก่อนและหลังเพิ่มเติม",
    "perHour": "เริ่ม {price}/ชม.",
    "perTrip": "เริ่ม {price}/เที่ยว",
    "sideTitle": "มีงานลักษณะเดียวกัน?",
    "sideDescription": "เล่างานของคุณ พร้อมส่งรูปหรือพิกัดมาให้เรา เราจะแจ้งราคาและระยะเวลา"
  }
}
</i18n>

<template>
  <article
    v-if="project"
    class="pb-12 sm:pb-16"
  >
    <header class="pt-7 sm:pt-9">
      <nav
        :aria-label="t('nav.projects')"
        class="data-label flex min-w-0 items-center gap-2"
      >
        <NuxtLink
          :to="projectsListPath"
          class="inline-flex items-center gap-1.5 hover:text-highlighted"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-3.5"
          />
          {{ t('nav.crumb') }}
        </NuxtLink>

        <span aria-hidden="true">/</span>

        <span class="truncate">{{ serviceLabel }}</span>
      </nav>

      <h1 class="mt-5 max-w-5xl text-3xl leading-[1.08] font-bold text-balance text-highlighted sm:text-5xl lg:text-6xl">
        {{ project.title }}
      </h1>

      <p class="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
        {{ project.summary }}
      </p>

      <dl class="mt-8 grid grid-cols-2 border-t border-inverted sm:mt-10 sm:flex sm:flex-wrap">
        <div
          v-for="spec in specs"
          :key="spec.key"
          class="border-b border-default py-4 pr-5 max-sm:odd:border-r max-sm:even:pl-5 sm:flex-1 sm:not-first:pl-5 sm:not-last:border-r"
        >
          <dt class="data-label">
            {{ spec.label }}
          </dt>

          <dd class="mt-1 font-display text-xl leading-snug font-semibold text-highlighted sm:text-2xl">
            <NuxtLink
              v-if="'to' in spec && spec.to"
              :to="spec.to"
              class="underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
            >
              {{ spec.value }}
            </NuxtLink>

            <template v-else>
              {{ spec.value }}
            </template>
          </dd>
        </div>
      </dl>
    </header>

    <div class="mt-8 sm:mt-10">
      <BeforeAfterSlider
        v-if="mainPair"
        v-bind="mainPair"
        class="lg:aspect-[21/9]"
      />

      <img
        v-else
        :src="project.cover"
        :alt="project.title"
        fetchpriority="high"
        class="aspect-video w-full rounded-sm object-cover lg:aspect-[21/9]"
      >
    </div>

    <div class="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-14">
      <ContentRenderer
        :value="project"
        class="project-prose max-w-3xl min-w-0"
      />

      <aside class="space-y-5 lg:sticky lg:top-24">
        <div class="rounded-sm border-t-2 border-primary bg-elevated p-5">
          <h2 class="font-display text-2xl font-semibold text-highlighted">
            {{ t('sideTitle') }}
          </h2>

          <p class="mt-2 text-base leading-6 text-muted">
            {{ t('sideDescription') }}
          </p>

          <CoreContactModal
            :page="projectPath"
            location="project_sidebar"
            :name="project.title"
            :message="contactMessage"
            :title="t('contacts')"
            :description="t('contactsDescription')"
          >
            <UButton
              trailingIcon="i-lucide-arrow-right"
              size="xl"
              class="mt-5 w-full justify-center font-semibold"
            >
              {{ t('contactButton') }}
            </UButton>
          </CoreContactModal>
        </div>

        <div
          v-if="equipmentUsed.length"
          class="rounded-sm bg-elevated p-5"
        >
          <h2 class="data-label">
            {{ t('equipmentUsed') }}
          </h2>

          <ul class="mt-2 divide-y divide-default">
            <li
              v-for="machine in equipmentUsed"
              :key="machine.id"
            >
              <NuxtLink
                :to="localePath({ name: 'equipment-slug', params: { slug: machine.id } })"
                class="group flex items-center gap-3 py-3"
              >
                <img
                  :src="machine.image"
                  :alt="machine.name"
                  class="h-12 w-16 shrink-0 rounded-xs object-cover"
                  loading="lazy"
                >

                <div class="min-w-0">
                  <p class="truncate font-display text-lg leading-6 font-semibold text-highlighted group-hover:text-primary">
                    {{ machine.name }}
                  </p>

                  <p class="truncate font-mono text-xs text-muted">
                    {{ machine.price || machine.type }}
                  </p>
                </div>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div
          v-if="relatedServices.length"
          class="rounded-sm bg-elevated p-5"
        >
          <h2 class="data-label">
            {{ t('relatedServices') }}
          </h2>

          <ul class="mt-2 divide-y divide-default">
            <li
              v-for="svc in relatedServices"
              :key="svc.key"
            >
              <NuxtLink
                :to="svc.to"
                class="group flex items-center gap-2.5 py-2.5 text-sm font-medium text-default hover:text-highlighted"
              >
                <UIcon
                  :name="svc.icon"
                  class="size-4 shrink-0 text-dimmed group-hover:text-primary"
                />

                <span>{{ svc.label }}</span>

                <UIcon
                  name="i-lucide-arrow-right"
                  class="ml-auto size-3.5 text-dimmed"
                />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <section
      v-if="otherPairs.length"
      class="mt-14 sm:mt-20"
    >
      <h2 class="title-bar text-2xl font-semibold text-highlighted sm:text-3xl">
        {{ t('moreBeforeAfter') }}
      </h2>

      <div
        class="mt-7 grid gap-5"
        :class="otherPairs.length > 1 && 'sm:grid-cols-2'"
      >
        <BeforeAfterSlider
          v-for="(pair, index) in otherPairs"
          :key="index"
          v-bind="pair"
        />
      </div>
    </section>

    <ProjectGallery
      :title="t('gallery')"
      :items="galleryItems"
      class="mt-14 sm:mt-20"
    />

    <section
      v-if="relatedProjects?.length"
      class="bleed mt-14 border-t border-default bg-elevated/60 py-14 sm:mt-20"
    >
      <h2 class="eyebrow">
        {{ t('relatedProjects') }}
      </h2>

      <div class="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="related in relatedProjects"
          :key="related.slug"
          :slug="related.slug"
          :title="related.title"
          :cover="related.cover"
          :location="related.location"
          :date="related.date"
          :service="related.service"
          :hasBeforeAfter="Boolean(related.beforeAfter?.length)"
        />
      </div>
    </section>

    <CoreContacts
      compact
      :page="projectPath"
      location="project_bottom"
      :title="t('contacts')"
      :description="t('contactsDescription')"
      :name="project.title"
      :message="contactMessage"
      class="mt-6"
    />

    <CoreFloatingContact
      :page="projectPath"
      :name="project.title"
      :message="contactMessage"
    />
  </article>
</template>
