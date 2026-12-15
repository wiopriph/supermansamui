<script setup lang="ts">
import { PRICING } from '~/constants/pricing';
import { getListedEquipment, type EquipmentCategory } from '~/data/equipment';


const CATEGORY_ORDER: EquipmentCategory[] = ['excavator', 'truck', 'tractor'];

const { t, locale } = useI18n();
const { formatBaht } = useEquipmentSpecs(locale);

const listed = getListedEquipment();

const categories = computed(() => {
  let position = 0;

  return CATEGORY_ORDER.map((key) => {
    const items = listed
      .filter(machine => machine.category === key)
      .map(machine => ({ machine, index: ++position }));

    return {
      key,
      label: t(`categories.${key}`),
      note: t(`notes.${key}`, {
        delivery: formatBaht(PRICING.delivery.excavator),
        hours: PRICING.delivery.excavatorFreeFromHours,
      }),
      items,
    };
  }).filter(category => category.items.length > 0);
});

const lowestHourRate = Math.min(...listed.flatMap(machine => (machine.prices.hour ? [machine.prices.hour] : [])));

const summary = computed(() => [
  ...categories.value.map(category => ({
    value: String(category.items.length),
    label: t(`summary.${category.key}`),
    to: `#${category.key}`,
  })),
  {
    value: formatBaht(0),
    label: t('summary.delivery', { hours: PRICING.delivery.excavatorFreeFromHours }),
    to: '',
  },
]);

const BASE_URL = 'https://supermansamui.com';
const OG_IMAGE = `${BASE_URL}/images/services/excavators/hero.webp`;

const canonicalUrl = computed(() => {
  const prefix = locale.value === 'en' ? '' : `/${locale.value}`;

  return `${BASE_URL}${prefix}/equipment`;
});

const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl.value}#list`,
      name: t('seo.title'),
      description: t('seo.description'),
      numberOfItems: listed.length,
      itemListElement: listed.map((item, index) => {
        const loc = item.i18n[locale.value as 'en' | 'ru' | 'th'] ?? item.i18n.en;
        const prefix = locale.value === 'en' ? '' : `/${locale.value}`;

        return {
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          description: loc.summary,
          url: `${BASE_URL}${prefix}/equipment/${item.id}`,
          image: `${BASE_URL}${item.image}`,
        };
      }),
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${BASE_URL}#business`,
      name: 'Superman Samui',
      url: BASE_URL,
      telephone: '+66645351695',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ko Samui',
        addressRegion: 'Surat Thani',
        addressCountry: 'TH',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Koh Samui, Surat Thani, Thailand',
      },
    },
  ],
}));

useHead(() => {
  const title = t('seo.title');
  const description = t('seo.description');
  const keywords = t('seo.keywords');

  return {
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },

      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonicalUrl.value },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:width', content: '960' },
      { property: 'og:image:height', content: '466' },
      { property: 'og:image:alt', content: t('seo.imageAlt') },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: OG_IMAGE },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(jsonLd.value),
      },
    ],
  };
});
</script>

<i18n lang="json">
{
  "ru": {
    "seo": {
      "title": "Аренда строительной техники на Самуи",
      "description": "Собственный парк техники Superman Samui на Ко Самуи: 5 экскаваторов, 5 грузовиков, трактор. Технические характеристики, стоимость аренды и фотографии каждой единицы.",
      "keywords": "строительная техника Самуи, аренда экскаватора Самуи, самосвал Ко Самуи, трактор аренда Самуи, строительные работы Самуи, Superman Samui техника",
      "imageAlt": "Строительная техника Superman Samui на Ко Самуи",
      "intro": "Весь парк находится в собственности компании и постоянно базируется на Ко Самуи - без посредников и ожидания доставки с материка. Операторы работают с этой техникой каждый день, поэтому мы гарантируем точные сроки и предсказуемое качество работ."
    },
    "title": "Техника и цены",
    "description": "Экскаваторы от 3 до 13 тонн, грузовики от 2 до 10 тонн и трактор. Все машины наши, стоят на Самуи и работают с нашими операторами.",
    "categories": {
      "excavator": "Экскаваторы",
      "truck": "Грузовики",
      "tractor": "Трактор"
    },
    "eyebrow": "Свой парк · {count} машин на Самуи",
    "price": "от {price}/час",
    "priceNote": "Экскаваторы считаем по часам, грузовики по рейсам. Оператор или водитель включён.",
    "notes": {
      "excavator": "Цена за час работы с оператором. При заказе от {hours} часов привозим бесплатно, на более короткую работу доставка {delivery}.",
      "truck": "Цена за рейс или за смену, водитель включён. Самосвалы, грузовик с краном и платформа для перевозки техники.",
      "tractor": "Чистовая планировка отвалом и покос высокой травы на открытых участках."
    },
    "summary": {
      "excavator": "экскаваторов от 3 до 13 тонн",
      "truck": "грузовиков от 2 до 10 тонн",
      "tractor": "трактор с отвалом и косилкой",
      "delivery": "доставка экскаватора при заказе от {hours} часов"
    },
    "help": {
      "title": "Не знаете, какая машина нужна?",
      "text": "Пришлите фото участка и локацию. Подберём технику по ширине въезда, объёму работ и грунту и скажем, сколько часов или рейсов это займёт."
    },
    "cta": {
      "title": "Подберём технику под вашу задачу",
      "text": "Опишите работу и пришлите фото или адрес - назовём машину, цену и срок."
    }
  },
  "en": {
    "seo": {
      "title": "Construction Equipment Rental on Koh Samui",
      "description": "Superman Samui owns and operates 11 machines on Koh Samui: 5 excavators, 5 trucks and a tractor. Full specifications, rental rates and photos for every unit.",
      "keywords": "construction equipment Koh Samui, excavator rental Samui, dump truck rental Samui, tractor Samui, earthworks machinery Samui, Superman Samui equipment",
      "imageAlt": "Superman Samui construction equipment fleet on Koh Samui",
      "intro": "All machinery is company-owned and permanently based on Koh Samui - no middlemen, no waiting for mainland deliveries. Our operators work with these machines daily, so you get reliable schedules and consistent quality on every job."
    },
    "title": "Machines and rates",
    "description": "Excavators from 3 to 13 tonnes, trucks from 2 to 10 tonnes and a tractor. Every machine is ours, based on Koh Samui and run by our own operators.",
    "categories": {
      "excavator": "Excavators",
      "truck": "Trucks",
      "tractor": "Tractor"
    },
    "eyebrow": "Own fleet · {count} machines on Koh Samui",
    "price": "from {price}/hour",
    "priceNote": "Excavators are priced by the hour, trucks by the trip. Operator or driver included.",
    "notes": {
      "excavator": "Hourly rate with an operator. Delivery is free for bookings of {hours} hours or more; for shorter jobs it is {delivery}.",
      "truck": "Priced per trip or per shift, driver included. Dump trucks, a crane truck and a flatbed for moving machinery.",
      "tractor": "Final grading with a blade and mowing tall grass on open ground."
    },
    "summary": {
      "excavator": "excavators from 3 to 13 tonnes",
      "truck": "trucks from 2 to 10 tonnes",
      "tractor": "tractor with a blade and a mower",
      "delivery": "excavator delivery on bookings of {hours} hours or more"
    },
    "help": {
      "title": "Not sure which machine you need?",
      "text": "Send photos of the plot and its location. We will pick the machine by access width, the amount of work and the ground, and tell you how many hours or trips it will take."
    },
    "cta": {
      "title": "We will match a machine to your job",
      "text": "Describe the work and send photos or the address - we will name the machine, the price and the time."
    }
  },
  "th": {
    "seo": {
      "title": "เครื่องจักรก่อสร้าง เกาะสมุย - รถขุด รถดั๊มพ์ แทรกเตอร์",
      "description": "Superman Samui มีเครื่องจักร 11 คันบนเกาะสมุย: รถขุด 5 คัน รถบรรทุก 5 คัน และแทรกเตอร์ พร้อมสเปค ราคา และรูปภาพ",
      "keywords": "เครื่องจักรก่อสร้างเกาะสมุย, เช่ารถขุดสมุย, รถดั๊มพ์สมุย, แทรกเตอร์สมุย, งานดินสมุย, Superman Samui",
      "imageAlt": "เครื่องจักรก่อสร้าง Superman Samui บนเกาะสมุย",
      "intro": "เครื่องจักรทั้งหมดเป็นของบริษัทและประจำอยู่บนเกาะสมุย ไม่มีตัวกลาง ไม่ต้องรอขนส่งจากแผ่นดินใหญ่ ผู้ควบคุมของเราทำงานกับเครื่องจักรเหล่านี้ทุกวัน จึงรับประกันตารางงานที่แม่นยำและคุณภาพงานที่สม่ำเสมอ"
    },
    "title": "เครื่องจักรและราคา",
    "description": "รถขุดขนาด 3 ถึง 13 ตัน รถบรรทุกขนาด 2 ถึง 10 ตัน และรถไถ ทุกคันเป็นของเราเอง ประจำอยู่บนเกาะสมุย และทำงานโดยคนขับของเรา",
    "categories": {
      "excavator": "รถขุด",
      "truck": "รถบรรทุก",
      "tractor": "รถไถ"
    },
    "eyebrow": "เครื่องจักรของเราเอง · {count} คันบนเกาะสมุย",
    "price": "เริ่มต้น {price}/ชม.",
    "priceNote": "รถขุดคิดเป็นรายชั่วโมง รถบรรทุกคิดเป็นรายเที่ยว รวมคนขับแล้ว",
    "notes": {
      "excavator": "ราคาต่อชั่วโมงรวมคนขับ จ้าง {hours} ชั่วโมงขึ้นไปส่งเครื่องฟรี งานสั้นกว่านั้นคิดค่าขนส่ง {delivery}",
      "truck": "คิดราคาเป็นรายเที่ยวหรือเหมาวัน รวมคนขับ มีรถดั๊ม รถบรรทุกติดเครน และรถพื้นเรียบสำหรับขนเครื่องจักร",
      "tractor": "เกลี่ยปรับหน้าดินด้วยใบมีดและตัดหญ้าสูงบนพื้นที่โล่ง"
    },
    "summary": {
      "excavator": "รถขุด ขนาด 3 ถึง 13 ตัน",
      "truck": "รถบรรทุก ขนาด 2 ถึง 10 ตัน",
      "tractor": "รถไถพร้อมใบมีดและเครื่องตัดหญ้า",
      "delivery": "ค่าส่งรถขุดเมื่อจ้าง {hours} ชั่วโมงขึ้นไป"
    },
    "help": {
      "title": "ไม่แน่ใจว่าต้องใช้เครื่องจักรแบบไหน?",
      "text": "ส่งรูปที่ดินและพิกัดมา เราจะเลือกเครื่องจักรตามความกว้างทางเข้า ปริมาณงาน และสภาพดิน พร้อมแจ้งว่าต้องใช้กี่ชั่วโมงหรือกี่เที่ยว"
    },
    "cta": {
      "title": "เราช่วยเลือกเครื่องจักรให้เหมาะกับงานของคุณ",
      "text": "เล่ารายละเอียดงานและส่งรูปหรือที่อยู่มา เราจะแจ้งเครื่องจักร ราคา และระยะเวลา"
    }
  }
}
</i18n>

<template>
  <div class="pb-12 sm:pb-16">
    <ServiceHero
      :title="t('title')"
      :description="t('description')"
      :eyebrow="t('eyebrow', { count: listed.length })"
      :price="t('price', { price: formatBaht(lowestHourRate) })"
      :priceNote="t('priceNote')"
      imageSrc="/images/services/trucks/hero.webp"
      page="equipment"
    />

    <dl class="bleed grid grid-cols-2 border-y border-default bg-elevated/60 lg:grid-cols-4">
      <div
        v-for="(item, index) in summary"
        :key="index"
        class="py-5 pr-4 max-lg:even:pl-4 max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(-n+2)]:border-default lg:py-6 lg:not-first:border-l lg:not-first:border-default lg:not-first:pl-6"
      >
        <dd class="font-display text-3xl leading-none font-bold text-highlighted sm:text-4xl">
          <a
            v-if="item.to"
            :href="item.to"
            class="hover:text-primary"
          >{{ item.value }}</a>

          <template v-else>
            {{ item.value }}
          </template>
        </dd>

        <dt class="mt-2 max-w-52 text-sm leading-5 text-muted">
          {{ item.label }}
        </dt>
      </div>
    </dl>

    <section
      v-for="category in categories"
      :id="category.key"
      :key="category.key"
      class="scroll-mt-24 pt-14 sm:pt-20"
    >
      <CoreSectionHeading
        :title="category.label"
        :subtitle="category.note"
        class="max-w-3xl"
      />

      <div class="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <EquipmentCard
          v-for="item in category.items"
          :key="item.machine.id"
          :machine="item.machine"
          :index="item.index"
        />
      </div>
    </section>

    <ServiceNote
      icon="i-lucide-message-circle-question"
      :title="t('help.title')"
      :description="t('help.text')"
      class="mt-14 sm:mt-20"
    />

    <p class="mt-8 max-w-3xl text-sm leading-6 text-muted">
      {{ t('seo.intro') }}
    </p>

    <div class="mt-14 sm:mt-20">
      <CoreContacts
        page="equipment"
        location="equipment_bottom"
        :title="t('cta.title')"
        :description="t('cta.text')"
      />
    </div>

    <CoreFloatingContact page="equipment" />
  </div>
</template>
