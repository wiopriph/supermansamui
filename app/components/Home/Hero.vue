<script setup lang="ts">
import { NuxtLink } from '#components';
import { CONTACT_PHONE, SOCIALS_LINE, SOCIALS_WHATSAPP } from '~/constants/contacts';


const props = defineProps<{
  title: string;
  description: string;
  eyebrow: string;
  page: string;
  /** Latest job, shown as the hero photo with a caption */
  project?: {
    slug: string;
    title: string;
    cover: string;
    location: string;
    date: string | Date;
  } | null;
  fallbackImage: string;
}>();

const LOCATION = 'hero';

const { t, locale } = useI18n();
const localeRoute = useLocaleRoute();
const { dateFor } = useProjectFacts(locale);
const { trackPhoneClick, trackSocialClick } = useAnalyticsEvent();

const phoneLink = `tel:${CONTACT_PHONE}`;
const whatsappLink = computed(() => `${SOCIALS_WHATSAPP}?text=${encodeURIComponent(t('message'))}`);

const onSocialClick = (social: 'whatsapp' | 'line', url: string) => {
  trackSocialClick({
    page: props.page,
    locale: locale.value,
    location: LOCATION,
    social,
    url,
  });
};

const onPhoneClick = () => {
  trackPhoneClick({
    page: props.page,
    locale: locale.value,
    location: LOCATION,
    phone: CONTACT_PHONE,
  });
};
</script>

<i18n lang="json">
{
  "ru": {
    "whatsapp": "Отправить фото участка в WhatsApp",
    "call": "Позвонить",
    "hint": "Говорим по-тайски, по-английски и по-русски.",
    "project": "Объект",
    "message": "Здравствуйте! Хочу обсудить работы на участке на Самуи."
  },
  "en": {
    "whatsapp": "Send site photos on WhatsApp",
    "call": "Call",
    "hint": "We speak Thai, English and Russian.",
    "project": "Project",
    "message": "Hi! I'd like to discuss work on my site on Koh Samui."
  },
  "th": {
    "whatsapp": "ส่งรูปพื้นที่ทาง WhatsApp",
    "call": "โทร",
    "hint": "สื่อสารได้ทั้งภาษาไทย อังกฤษ และรัสเซีย",
    "project": "ผลงาน",
    "message": "สวัสดีครับ/ค่ะ อยากปรึกษาเรื่องงานบนพื้นที่ที่เกาะสมุย"
  }
}
</i18n>

<template>
  <section class="grid items-end gap-10 pt-8 sm:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-16">
    <div class="lg:pb-14">
      <p class="eyebrow">
        {{ eyebrow }}
      </p>

      <h1 class="mt-5 text-4xl leading-[1.05] font-bold text-balance text-highlighted sm:text-5xl xl:text-6xl">
        {{ title }}
      </h1>

      <p class="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
        {{ description }}
      </p>

      <div class="mt-7 flex flex-wrap gap-3">
        <UButton
          :to="whatsappLink"
          icon="i-simple-icons-whatsapp"
          trailingIcon="i-lucide-arrow-right"
          target="_blank"
          rel="noopener"
          size="xl"
          class="w-full justify-center font-semibold sm:w-auto"
          @click="onSocialClick('whatsapp', whatsappLink)"
        >
          {{ t('whatsapp') }}
        </UButton>

        <UButton
          v-if="SOCIALS_LINE"
          :to="SOCIALS_LINE"
          icon="i-simple-icons-line"
          target="_blank"
          rel="noopener"
          color="neutral"
          variant="outline"
          size="xl"
          class="flex-1 justify-center font-semibold sm:flex-none"
          @click="onSocialClick('line', SOCIALS_LINE)"
        >
          LINE
        </UButton>

        <UButton
          :to="phoneLink"
          icon="i-lucide-phone"
          color="neutral"
          variant="outline"
          size="xl"
          class="flex-1 justify-center font-semibold sm:flex-none"
          @click="onPhoneClick"
        >
          {{ t('call') }}
        </UButton>
      </div>

      <p class="mt-4 text-sm text-dimmed">
        {{ t('hint') }}
      </p>
    </div>

    <component
      :is="project ? NuxtLink : 'div'"
      :to="project ? localeRoute({ name: 'projects-slug', params: { slug: project.slug } }) : undefined"
      class="group relative block overflow-hidden rounded-t-sm bg-elevated"
    >
      <img
        :src="project?.cover || fallbackImage"
        :alt="project?.title || title"
        fetchpriority="high"
        class="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] lg:aspect-[5/4.4]"
      >

      <div
        v-if="project"
        class="absolute bottom-0 left-0 max-w-[90%] bg-default px-4 py-3.5"
      >
        <p class="data-label">
          {{ t('project') }} · {{ dateFor(project.date) }}
        </p>

        <p class="mt-1 font-display text-lg leading-snug font-semibold text-highlighted group-hover:text-primary">
          {{ project.title }}
        </p>
      </div>
    </component>
  </section>
</template>
