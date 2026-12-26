<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { PRICING } from '~/constants/pricing';
import { getEquipmentById, getListedEquipment, getMainRate, type Equipment } from '~/data/equipment';


const SITE_URL = 'https://supermansamui.com';
const PASSPORT_SIZE = 4;

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const { rowsFor, textsFor, formatBaht } = useEquipmentSpecs(locale);
const { labelFor, routeFor } = useServiceLabels(locale);

const slug = computed(() => String(route.params.slug || ''));
const equipment = computed(() => getEquipmentById(slug.value));

if (!equipment.value) {
  throw createError({ statusCode: 404, statusMessage: 'Equipment not found' });
}

const localeData = computed(() => textsFor(equipment.value!));

const specRows = computed(() => (equipment.value ? rowsFor(equipment.value) : []));
const passport = computed(() => specRows.value.slice(0, PASSPORT_SIZE));

// ─── Prices ──────────────────────────────────────────────────────────────────

type PriceRow = { label: string; value: string; note?: string };

const rateOf = (machine: Equipment) => {
  const rate = getMainRate(machine);

  return t(rate.unit === 'hour' ? 'perHour' : 'perTrip', { price: formatBaht(rate.price) });
};

const priceRows = computed<PriceRow[]>(() => {
  if (!equipment.value) {
    return [];
  }

  const { prices, category } = equipment.value;
  const rows: PriceRow[] = [];

  const hourRow = prices.hour ? [{ label: t('prices.hour'), value: formatBaht(prices.hour) }] : [];
  const tripRow = prices.trip ? [{ label: t('prices.trip'), value: formatBaht(prices.trip) }] : [];

  rows.push(...(category === 'truck' ? [...tripRow, ...hourRow] : [...hourRow, ...tripRow]));

  if (prices.shift) {
    rows.push({ label: t('prices.shift'), value: formatBaht(prices.shift) });
  }

  if (category === 'excavator') {
    rows.push({
      label: t('prices.delivery'),
      value: formatBaht(PRICING.delivery.excavator),
      note: t('prices.deliveryNote', { hours: PRICING.delivery.excavatorFreeFromHours }),
    });
  }

  return rows;
});

const heroPriceNote = computed(() => {
  if (!equipment.value) {
    return '';
  }

  const { category, prices } = equipment.value;

  return t(prices.shift ? `priceNote.${category}` : 'priceNote.hourly', {
    shift: formatBaht(prices.shift ?? 0),
    hour: formatBaht(prices.hour ?? 0),
    hours: PRICING.delivery.excavatorFreeFromHours,
    minHours: PRICING.truckMinHours,
  });
});

// ─── Related ─────────────────────────────────────────────────────────────────

const serviceLinks = computed(() => (equipment.value?.services ?? []).flatMap((service) => {
  const to = routeFor(service);

  return to ? [{ key: service, label: labelFor(service), to }] : [];
}));

const otherMachines = computed(() => getListedEquipment()
  .filter(machine => machine.category === equipment.value?.category && machine.id !== slug.value)
  .map(machine => ({
    title: machine.name,
    image: machine.image,
    subtitle: textsFor(machine).type,
    description: textsFor(machine).summary,
    to: localePath({ name: 'equipment-slug', params: { slug: machine.id } }),
    prices: [
      { label: t('rate'), value: rateOf(machine) },
      machine.prices.shift ?
        { label: t('shift'), value: formatBaht(machine.prices.shift) } :
        { label: t('hour'), value: t('perHour', { price: formatBaht(machine.prices.hour ?? 0) }) },
    ],
  })));

const collectionName = computed(() => `projects_${locale.value}` as keyof Collections);

const { data: linkedProjects } = await useAsyncData(
  () => `equipment-projects-${locale.value}-${slug.value}`,
  async () => {
    const all = await queryCollection(collectionName.value).order('date', 'DESC')
      .all();

    return all.filter(project => (project.equipment ?? []).includes(slug.value)).slice(0, 6);
  },
  { watch: [locale, slug] },
);

// ─── SEO ─────────────────────────────────────────────────────────────────────

const canonicalUrl = computed(() =>
  `${SITE_URL}${localePath({ name: 'equipment-slug', params: { slug: slug.value } })}`,
);

const equipmentPath = computed(() =>
  localePath({ name: 'equipment-slug', params: { slug: slug.value } }),
);
const equipmentListPath = computed(() => localePath({ name: 'equipment' }));

const contactMessage = computed(() => (equipment.value ?
  t('contactMessage', { name: equipment.value.name, type: localeData.value.type }) :
  ''));

const jsonLd = computed(() => {
  if (!equipment.value) return {};

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${canonicalUrl.value}#product`,
        name: equipment.value.name,
        description: localeData.value.summary,
        image: equipment.value.gallery.length ? equipment.value.gallery : [equipment.value.image],
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'THB',
          lowPrice: Math.min(...Object.values(equipment.value.prices)),
          highPrice: Math.max(...Object.values(equipment.value.prices)),
          offerCount: priceRows.value.length,
        },
        brand: { '@type': 'Brand', name: equipment.value.name.split(' ')[0] },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl.value}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${SITE_URL}${localePath({ name: 'index' })}` },
          { '@type': 'ListItem', position: 2, name: t('nav.equipment'), item: `${SITE_URL}${equipmentListPath.value}` },
          { '@type': 'ListItem', position: 3, name: equipment.value.name, item: canonicalUrl.value },
        ],
      },
    ],
  };
});

const previewMeta = useSharePreview(() => equipment.value?.image ?? '');

useHead(() => {
  if (!equipment.value) return {};

  const title = `${equipment.value.name} - ${localeData.value.type}`;

  return {
    title,
    link: [{ rel: 'canonical', href: canonicalUrl.value }],
    meta: [
      { name: 'description', content: localeData.value.summary },
      { property: 'og:title', content: title },
      { property: 'og:description', content: localeData.value.summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: localeData.value.summary },
      ...previewMeta.value,
    ],
    script: [{ key: 'equipment-schema', type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }],
  };
});
</script>

<i18n lang="json">
{
  "ru": {
    "nav": {
      "home": "Главная",
      "equipment": "Техника"
    },
    "prices": {
      "hour": "Час работы",
      "trip": "Рейс",
      "shift": "Смена, 8 часов",
      "delivery": "Доставка",
      "deliveryNote": "Бесплатно при заказе от {hours} часов"
    },
    "features": "Для каких задач",
    "specsTitle": "Характеристики",
    "pricesTitle": "Стоимость",
    "projectsTitle": "Проекты с этой машиной",
    "contactTitle": "Узнать цену и свободные даты",
    "contactDescription": "Опишите задачу и пришлите фото или адрес - скажем, подходит ли эта машина, цену и срок.",
    "contactButton": "Узнать цену и даты",
    "contactMessage": "Здравствуйте! Интересует аренда {name} ({type}). Подскажите доступность и стоимость.",
    "priceNote": {
      "excavator": "Смена {shift}. Оператор включён, доставка бесплатно при заказе от {hours} часов.",
      "truck": "Смена {shift}. Водитель включён.",
      "hourly": "Час {hour}, заказ от {minHours} часов. Водитель включён.",
      "tractor": "Смена {shift}. Оператор включён."
    },
    "included": {
      "excavator": "Оператор входит в цену.",
      "truck": "Водитель входит в цену.",
      "tractor": "Оператор входит в цену."
    },
    "perHour": "{price}/час",
    "perTrip": "{price}/рейс",
    "rate": "Тариф",
    "shift": "Смена",
    "hour": "Час",
    "servicesTitle": "В каких работах участвует",
    "projectsNote": "Где {name} уже работал: задача, сроки и фото.",
    "others": {
      "excavator": "Другие экскаваторы",
      "truck": "Другие грузовики",
      "tractor": "Другая техника"
    },
    "cta": {
      "title": "Нужен {name}?",
      "text": "Опишите задачу и пришлите фото или адрес - скажем, подходит ли эта машина, цену и срок."
    }
  },
  "en": {
    "nav": {
      "home": "Home",
      "equipment": "Equipment"
    },
    "prices": {
      "hour": "Per hour",
      "trip": "Per trip",
      "shift": "Shift, 8 hours",
      "delivery": "Delivery",
      "deliveryNote": "Free for bookings of {hours} hours or more"
    },
    "features": "What it is used for",
    "specsTitle": "Specifications",
    "pricesTitle": "Rates",
    "projectsTitle": "Projects with this machine",
    "contactTitle": "Ask for a price and free dates",
    "contactDescription": "Describe the job and send photos or the address - we will tell you whether this machine fits, the price and the timing.",
    "contactButton": "Ask for price and dates",
    "contactMessage": "Hi! I'm interested in hiring the {name} ({type}). Could you tell me about availability and price?",
    "priceNote": {
      "excavator": "Shift {shift}. Operator included, free delivery for bookings of {hours} hours or more.",
      "truck": "Shift {shift}. Driver included.",
      "hourly": "Hour {hour}, minimum {minHours} hours. Driver included.",
      "tractor": "Shift {shift}. Operator included."
    },
    "included": {
      "excavator": "The operator is included in the price.",
      "truck": "The driver is included in the price.",
      "tractor": "The operator is included in the price."
    },
    "perHour": "{price}/hr",
    "perTrip": "{price}/trip",
    "rate": "Rate",
    "shift": "Full shift",
    "hour": "Hour",
    "servicesTitle": "Jobs this machine works on",
    "projectsNote": "Where the {name} has already worked: the task, the timing and photos.",
    "others": {
      "excavator": "Other excavators",
      "truck": "Other trucks",
      "tractor": "Other machines"
    },
    "cta": {
      "title": "Need the {name}?",
      "text": "Describe the job and send photos or the address - we will tell you whether this machine fits, the price and the timing."
    }
  },
  "th": {
    "nav": {
      "home": "หน้าหลัก",
      "equipment": "เครื่องจักร"
    },
    "prices": {
      "hour": "ต่อชั่วโมง",
      "trip": "ต่อเที่ยว",
      "shift": "เหมาวัน 8 ชั่วโมง",
      "delivery": "ค่าขนส่งเครื่อง",
      "deliveryNote": "ฟรีเมื่อจ้าง {hours} ชั่วโมงขึ้นไป"
    },
    "features": "เหมาะกับงานแบบไหน",
    "specsTitle": "ข้อมูลจำเพาะ",
    "pricesTitle": "ราคา",
    "projectsTitle": "ผลงานที่ใช้เครื่องจักรคันนี้",
    "contactTitle": "สอบถามราคาและคิวว่าง",
    "contactDescription": "เล่ารายละเอียดงานและส่งรูปหรือที่อยู่มา เราจะแจ้งว่าเครื่องจักรคันนี้เหมาะหรือไม่ พร้อมราคาและระยะเวลา",
    "contactButton": "สอบถามราคาและคิวว่าง",
    "contactMessage": "สวัสดีครับ/ค่ะ สนใจเช่า {name} ({type}) ขอทราบคิวว่างและราคาครับ/ค่ะ",
    "priceNote": {
      "excavator": "เหมาวัน {shift} รวมคนขับ ส่งเครื่องฟรีเมื่อจ้าง {hours} ชั่วโมงขึ้นไป",
      "truck": "เหมาวัน {shift} รวมคนขับ",
      "hourly": "ชั่วโมงละ {hour} ขั้นต่ำ {minHours} ชั่วโมง รวมคนขับ",
      "tractor": "เหมาวัน {shift} รวมคนขับ"
    },
    "included": {
      "excavator": "ราคารวมคนขับแล้ว",
      "truck": "ราคารวมคนขับแล้ว",
      "tractor": "ราคารวมคนขับแล้ว"
    },
    "perHour": "{price}/ชม.",
    "perTrip": "{price}/เที่ยว",
    "rate": "อัตรา",
    "shift": "เหมาวัน",
    "hour": "รายชั่วโมง",
    "servicesTitle": "งานที่ใช้เครื่องจักรคันนี้",
    "projectsNote": "งานที่ {name} เคยทำ พร้อมรายละเอียดงาน ระยะเวลา และรูปถ่าย",
    "others": {
      "excavator": "รถขุดคันอื่น",
      "truck": "รถบรรทุกคันอื่น",
      "tractor": "เครื่องจักรอื่น"
    },
    "cta": {
      "title": "ต้องการใช้ {name}?",
      "text": "เล่ารายละเอียดงานและส่งรูปหรือที่อยู่มา เราจะแจ้งว่าเครื่องจักรคันนี้เหมาะหรือไม่ พร้อมราคาและระยะเวลา"
    }
  }
}
</i18n>

<template>
  <article
    v-if="equipment"
    class="pb-12 sm:pb-16"
  >
    <nav
      :aria-label="t('nav.equipment')"
      class="data-label flex min-w-0 items-center gap-2 pt-7 sm:pt-9"
    >
      <NuxtLink
        :to="equipmentListPath"
        class="inline-flex items-center gap-1.5 hover:text-highlighted"
      >
        <UIcon
          name="i-lucide-arrow-left"
          class="size-3.5"
        />
        {{ t('nav.equipment') }}
      </NuxtLink>

      <span aria-hidden="true">/</span>

      <span class="truncate">{{ equipment.name }}</span>
    </nav>

    <ServiceHero
      :title="equipment.name"
      :description="localeData.summary"
      :imageSrc="equipment.image"
      :page="equipmentPath"
      :eyebrow="localeData.type"
      :price="rateOf(equipment)"
      :priceNote="heroPriceNote"
      class="pt-5! sm:pt-6!"
    />

    <dl class="grid grid-cols-2 border-t border-inverted sm:flex sm:flex-wrap">
      <div
        v-for="spec in passport"
        :key="spec.key"
        class="border-b border-default py-4 pr-5 max-sm:odd:border-r max-sm:even:pl-5 sm:flex-1 sm:not-first:pl-5 sm:not-last:border-r"
      >
        <dt class="data-label">
          {{ spec.label }}
        </dt>

        <dd class="mt-1 font-display text-xl leading-snug font-semibold text-highlighted sm:text-2xl">
          {{ spec.value }}
        </dd>
      </div>
    </dl>

    <div class="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-14">
      <div>
        <CoreSectionHeading :title="t('features')" />

        <p class="mt-6 max-w-2xl text-base leading-7 text-default sm:text-lg sm:leading-8">
          {{ localeData.description }}
        </p>

        <ol class="mt-8 grid gap-x-10 sm:grid-cols-2">
          <li
            v-for="(feature, index) in localeData.features"
            :key="feature"
            class="flex gap-4 border-t border-default py-4"
          >
            <span class="pt-0.5 font-mono text-xs font-medium text-primary">{{ String(index + 1).padStart(2, '0') }}</span>

            <span class="text-base leading-6 text-highlighted">{{ feature }}</span>
          </li>
        </ol>
      </div>

      <aside class="lg:sticky lg:top-24">
        <div class="rounded-sm border-t-2 border-primary bg-elevated p-5">
          <h2 class="data-label">
            {{ t('pricesTitle') }}
          </h2>

          <dl class="mt-2 divide-y divide-default">
            <div
              v-for="row in priceRows"
              :key="row.label"
              class="py-3"
            >
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-sm text-muted">
                  {{ row.label }}
                </dt>

                <dd class="font-display text-2xl font-bold whitespace-nowrap text-highlighted">
                  {{ row.value }}
                </dd>
              </div>

              <p
                v-if="row.note"
                class="mt-1 text-xs leading-5 text-muted"
              >
                {{ row.note }}
              </p>
            </div>
          </dl>

          <p class="mt-2 text-sm leading-6 text-muted">
            {{ t(`included.${equipment.category}`) }}
          </p>

          <CoreContactModal
            :page="equipmentPath"
            location="equipment_sidebar"
            :name="equipment.name"
            :message="contactMessage"
            :title="t('contactTitle')"
            :description="t('contactDescription')"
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
      </aside>
    </div>

    <section class="mt-14 sm:mt-20">
      <CoreSectionHeading :title="t('specsTitle')" />

      <dl class="mt-8 grid gap-x-14 border-t border-inverted sm:grid-cols-2">
        <div
          v-for="row in specRows"
          :key="row.key"
          class="flex items-baseline justify-between gap-6 border-b border-default py-3.5"
        >
          <dt class="text-sm text-muted">
            {{ row.label }}
          </dt>

          <dd class="text-right font-mono text-sm font-medium text-highlighted sm:text-base">
            {{ row.value }}
          </dd>
        </div>
      </dl>
    </section>

    <section
      v-if="serviceLinks.length"
      class="mt-14 sm:mt-20"
    >
      <h2 class="data-label">
        {{ t('servicesTitle') }}
      </h2>

      <ul class="mt-4 flex flex-wrap gap-2.5">
        <li
          v-for="service in serviceLinks"
          :key="service.key"
        >
          <NuxtLink
            :to="service.to"
            class="inline-flex items-center gap-2 rounded-sm border border-default px-3.5 py-2 text-sm font-medium text-highlighted hover:border-primary hover:text-primary"
          >
            {{ service.label }}
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section
      v-if="linkedProjects?.length"
      class="bleed mt-14 border-y border-default bg-elevated/60 py-14 sm:mt-20"
    >
      <CoreSectionHeading
        :title="t('projectsTitle')"
        :subtitle="t('projectsNote', { name: equipment.name })"
      />

      <div class="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="project in linkedProjects"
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

    <ServiceEquipment
      v-if="otherMachines.length"
      :title="t(`others.${equipment.category}`)"
      :items="otherMachines"
    />

    <div class="mt-6">
      <CoreContacts
        :page="equipmentPath"
        location="equipment_bottom"
        :title="t('cta.title', { name: equipment.name })"
        :description="t('cta.text')"
        :name="equipment.name"
        :message="contactMessage"
      />
    </div>

    <CoreFloatingContact
      :page="equipmentPath"
      :name="equipment.name"
      :message="contactMessage"
    />
  </article>
</template>
