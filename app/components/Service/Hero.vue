<script setup lang="ts">
import {
  CONTACT_PHONE,
  SOCIALS_WHATSAPP,
  SOCIALS_LINE,
} from '~/constants/contacts';
import type { SocialKey } from '~/composables/useAnalyticsEvent';


const props = defineProps<{
  title: string;
  description: string;
  imageSrc: string;
  page: string;
  /** Small line above the title; service pages get a default one */
  eyebrow?: string;
  /** Headline price, e.g. "from 1,000 ฿/hour" */
  price?: string;
  priceNote?: string;
}>();

const LOCATION = 'hero';

const { t, locale } = useI18n();
const route = useRoute();
const { trackPhoneClick, trackSocialClick } = useAnalyticsEvent();

const isServicePage = computed(() => String(route.name ?? '').startsWith('services'));
const eyebrowText = computed(() => props.eyebrow ?? (isServicePage.value ? t('service') : ''));

const whatsappLink = computed(() => `${SOCIALS_WHATSAPP}?text=${encodeURIComponent(t('message', { title: props.title }))}`);

const onPhoneClick = () => {
  trackPhoneClick({
    page: props.page,
    locale: locale.value,
    location: LOCATION,
    phone: CONTACT_PHONE,
  });
};

const onSocialClick = (social: SocialKey, url: string) => {
  trackSocialClick({
    page: props.page,
    locale: locale.value,
    location: LOCATION,
    social,
    url,
  });
};
</script>

<i18n lang="json">
{
  "ru": {
    "service": "Услуга · Ко Самуи",
    "whatsapp": "Узнать цену в WhatsApp",
    "message": "Здравствуйте! Интересует: {title}. Хочу узнать цену."
  },
  "en": {
    "service": "Service · Koh Samui",
    "whatsapp": "Get a quote on WhatsApp",
    "message": "Hi! I'm interested in: {title}. I'd like a quote."
  },
  "th": {
    "service": "บริการ · เกาะสมุย",
    "whatsapp": "สอบถามราคาทาง WhatsApp",
    "message": "สวัสดีครับ สนใจ: {title} ขอสอบถามราคาครับ"
  }
}
</i18n>

<template>
  <section class="grid gap-8 pt-8 pb-10 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:pb-14">
    <div>
      <p
        v-if="eyebrowText"
        class="eyebrow"
      >
        {{ eyebrowText }}
      </p>

      <h1 class="mt-5 text-4xl leading-[1.05] font-bold text-balance text-highlighted sm:text-5xl xl:text-6xl">
        {{ title }}
      </h1>

      <p class="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
        {{ description }}
      </p>

      <div
        v-if="price"
        class="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-default py-4"
      >
        <span class="font-display text-3xl font-bold text-highlighted">{{ price }}</span>

        <span
          v-if="priceNote"
          class="text-sm leading-6 text-muted"
        >{{ priceNote }}</span>
      </div>

      <div class="mt-7 flex flex-wrap gap-3">
        <UButton
          :to="whatsappLink"
          target="_blank"
          rel="noopener"
          icon="i-simple-icons-whatsapp"
          trailingIcon="i-lucide-arrow-right"
          size="xl"
          class="w-full justify-center font-semibold sm:w-auto"
          @click="onSocialClick('whatsapp', SOCIALS_WHATSAPP)"
        >
          {{ t('whatsapp') }}
        </UButton>

        <UButton
          :to="SOCIALS_LINE"
          target="_blank"
          rel="noopener"
          icon="i-simple-icons-line"
          color="neutral"
          variant="outline"
          size="xl"
          class="flex-1 justify-center font-semibold sm:flex-none"
          @click="onSocialClick('line', SOCIALS_LINE)"
        >
          LINE
        </UButton>

        <UButton
          :to="`tel:${CONTACT_PHONE}`"
          icon="i-lucide-phone"
          color="neutral"
          variant="outline"
          size="xl"
          class="flex-1 justify-center font-semibold sm:flex-none"
          @click="onPhoneClick"
        >
          {{ CONTACT_PHONE }}
        </UButton>
      </div>
    </div>

    <img
      :src="imageSrc"
      :alt="title"
      fetchpriority="high"
      class="aspect-video w-full rounded-sm object-cover lg:aspect-[4/3]"
    >
  </section>
</template>
