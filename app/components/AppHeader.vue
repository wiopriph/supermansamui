<script setup lang="ts">
import {
  CONTACT_PHONE,
  SOCIALS_LINE,
  SOCIALS_WHATSAPP,
  SOCIALS_MESSENGER,
} from '~/constants/contacts';
import { SERVICE_ICON, SERVICE_ROUTE, type ServiceKey } from '~/constants/services';
import type { SocialKey } from '~/composables/useAnalyticsEvent';


const { t, locale, locales } = useI18n();
const localeRoute = useLocaleRoute();
const switchLocalePath = useSwitchLocalePath();
const availableLocales = computed(() => locales.value.filter(item => item.code !== locale.value));

const route = useRoute();

const { trackPhoneClick, trackSocialClick } = useAnalyticsEvent();

const { labelFor } = useServiceLabels(locale);

type ServiceLink = {
  key: ServiceKey;
  label: string;
  icon: string;
  to: ReturnType<typeof localeRoute>;
};

const serviceLink = (key: ServiceKey, label?: string): ServiceLink => ({
  key,
  label: label ?? labelFor(key),
  icon: SERVICE_ICON[key],
  to: localeRoute({ name: SERVICE_ROUTE[key] }),
});

const serviceGroups = computed(() => [
  {
    title: t('header.groupWorks'),
    links: (['earthworks', 'site-preparation', 'land-clearing', 'land-leveling', 'drainage'] as ServiceKey[])
      .map(key => serviceLink(key)),
  },
  {
    title: t('header.groupRental'),
    links: [
      serviceLink('excavator', t('header.excavator')),
      serviceLink('truck', t('header.truck')),
    ],
  },
]);

const pageLinks = computed(() => [
  { label: t('header.projects'), to: localeRoute({ name: 'projects' }) },
  { label: t('header.equipment'), to: localeRoute({ name: 'equipment' }) },
]);

const isServicesOpen = ref(false);
const isServicesActive = computed(() => String(route.name).startsWith('services'));

watch(() => route.fullPath, () => {
  isServicesOpen.value = false;
});

type SocialItem = {
  key: SocialKey;
  label: string;
  icon: string;
  href: string;
};

const socials = computed(() =>
  [
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      icon: 'i-simple-icons-whatsapp',
      href: SOCIALS_WHATSAPP,
    },
    {
      key: 'line',
      label: 'LINE',
      icon: 'i-simple-icons-line',
      href: SOCIALS_LINE,
    },
    {
      key: 'messenger',
      label: 'Messenger',
      icon: 'i-simple-icons-messenger',
      href: SOCIALS_MESSENGER,
    },
  ].filter((item) => item.href),
);

const phoneLink = computed(() => `tel:${CONTACT_PHONE}`);
const page = computed(() => route.path.replace(/^\/(ru|en|th)(?=\/|$)/, '') || '/');

const onPhoneClick = (location: string) => {
  trackPhoneClick({
    page: page.value,
    locale: locale.value,
    location,
    phone: CONTACT_PHONE,
  });
};

const onSocialClick = (social: SocialItem, location: string) => {
  trackSocialClick({
    page: page.value,
    locale: locale.value,
    location,
    social: social.key,
    url: social.href,
  });
};
</script>

<i18n lang="json">
{
  "ru": {
    "header": {
      "contactUs": "Свяжитесь с нами",
      "projects": "Проекты",
      "equipment": "Техника и цены",
      "services": "Услуги",
      "groupWorks": "Работы на участке",
      "groupRental": "Аренда техники с оператором",
      "excavator": "Аренда экскаватора",
      "truck": "Самосвалы и перевозки",
      "menu": "Меню",
      "whatsapp": "Написать в WhatsApp",
      "call": "Позвонить",
      "language": "Язык",
      "estimate": "Рассчитать работы",
      "title": "Superman Samui"
    }
  },
  "en": {
    "header": {
      "contactUs": "Contact us",
      "projects": "Projects",
      "equipment": "Equipment & rates",
      "services": "Services",
      "groupWorks": "Site works",
      "groupRental": "Equipment hire with operator",
      "excavator": "Excavator rental",
      "truck": "Dump trucks & transport",
      "menu": "Menu",
      "whatsapp": "Message on WhatsApp",
      "call": "Call",
      "language": "Language",
      "estimate": "Get a quote",
      "title": "Superman Samui"
    }
  },
  "th": {
    "header": {
      "contactUs": "ติดต่อเรา",
      "projects": "ผลงาน",
      "equipment": "เครื่องจักรและราคา",
      "services": "บริการ",
      "groupWorks": "งานบนพื้นที่",
      "groupRental": "เช่าเครื่องจักรพร้อมคนขับ",
      "excavator": "บริการเช่ารถขุด",
      "truck": "รถดั๊มและบริการขนส่ง",
      "menu": "เมนู",
      "whatsapp": "ส่งข้อความทาง WhatsApp",
      "call": "โทร",
      "language": "ภาษา",
      "estimate": "ขอใบเสนอราคา",
      "title": "Superman Samui"
    }
  }
}
</i18n>

<template>
  <UHeader class="bg-default">
    <template #left>
      <NuxtLink
        :to="localeRoute({ name: 'index' })"
        class="flex items-center gap-2"
        aria-label="Superman Samui"
      >
        <img
          src="/man.webp"
          alt="Superman Samui"
          class="h-10 w-auto sm:hidden"
        >

        <img
          src="/logo.webp"
          alt="Superman Samui"
          class="h-10 w-auto hidden sm:block"
        >
      </NuxtLink>
    </template>

    <nav
      class="flex items-center gap-1 text-sm font-medium"
      :aria-label="t('header.menu')"
    >
      <UPopover
        v-model:open="isServicesOpen"
        mode="hover"
        :openDelay="0"
        :closeDelay="120"
        :content="{ align: 'start', sideOffset: 14 }"
        :ui="{ content: 'rounded-sm bg-default ring-default shadow-xl shadow-black/10' }"
      >
        <button
          type="button"
          class="flex items-center gap-1.5 px-3 py-2 hover:text-highlighted"
          :class="isServicesOpen || isServicesActive ? 'text-highlighted' : 'text-muted'"
        >
          {{ t('header.services') }}

          <UIcon
            name="i-lucide-chevron-down"
            class="size-4 transition-transform"
            :class="{ 'rotate-180': isServicesOpen }"
          />
        </button>

        <template #content>
          <div class="grid w-[38rem] grid-cols-[1.1fr_1fr] gap-x-8 p-6">
            <div
              v-for="group in serviceGroups"
              :key="group.title"
            >
              <p class="data-label mb-3 border-b border-default pb-3">
                {{ group.title }}
              </p>

              <NuxtLink
                v-for="link in group.links"
                :key="link.key"
                :to="link.to"
                class="group flex items-center gap-3 py-2 text-[15px] font-medium text-default hover:text-highlighted"
                activeClass="text-highlighted"
              >
                <UIcon
                  :name="link.icon"
                  class="size-5 shrink-0 text-dimmed group-hover:text-primary"
                />

                <span>{{ link.label }}</span>
              </NuxtLink>
            </div>
          </div>
        </template>
      </UPopover>

      <NuxtLink
        v-for="link in pageLinks"
        :key="link.label"
        :to="link.to"
        class="px-3 py-2 text-muted hover:text-highlighted"
        activeClass="text-highlighted"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>

    <template #right>
      <div class="flex items-center gap-2 lg:gap-4">
        <nav
          class="flex items-center gap-2 lg:hidden"
          :aria-label="t('header.language')"
        >
          <a
            v-for="lang in availableLocales"
            :key="lang.code"
            :href="switchLocalePath(lang.code)"
            :title="lang.name"
            :aria-label="lang.name"
            class="flex size-8 items-center justify-center rounded-sm border border-default hover:border-accented"
          >
            <UIcon
              :name="lang.flag"
              class="size-5"
            />
          </a>
        </nav>

        <nav
          class="hidden items-center gap-3 font-mono text-xs font-medium uppercase lg:flex"
          :aria-label="t('header.language')"
        >
          <span class="text-highlighted underline underline-offset-4">{{ locale }}</span>

          <a
            v-for="lang in availableLocales"
            :key="lang.code"
            :href="switchLocalePath(lang.code)"
            :title="lang.name"
            class="text-muted hover:text-highlighted"
          >{{ lang.code }}</a>
        </nav>

        <a
          :href="phoneLink"
          class="hidden font-mono text-sm font-medium text-highlighted xl:block"
          @click="onPhoneClick('header')"
        >{{ CONTACT_PHONE }}</a>

        <CoreContactModal
          :page="page"
          location="header"
        >
          <UButton
            size="md"
            class="hidden font-semibold sm:inline-flex"
          >
            {{ t('header.estimate') }}
          </UButton>
        </CoreContactModal>
      </div>
    </template>

    <template #body>
      <div class="flex min-h-full flex-col gap-8">
        <div
          v-for="group in serviceGroups"
          :key="group.title"
        >
          <p class="data-label mb-1 border-b border-default pb-3">
            {{ group.title }}
          </p>

          <NuxtLink
            v-for="link in group.links"
            :key="link.key"
            :to="link.to"
            class="flex items-center gap-3 border-b border-muted py-3.5 font-display text-xl font-semibold text-highlighted"
            activeClass="text-primary"
          >
            <UIcon
              :name="link.icon"
              class="size-5 shrink-0 text-dimmed"
            />

            <span class="flex-1">{{ link.label }}</span>

            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 text-dimmed"
            />
          </NuxtLink>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <NuxtLink
            v-for="link in pageLinks"
            :key="link.label"
            :to="link.to"
            class="flex items-center justify-between rounded-sm bg-elevated px-4 py-4 font-display text-lg font-semibold text-highlighted ring ring-default"
          >
            {{ link.label }}

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 text-dimmed"
            />
          </NuxtLink>
        </div>

        <div class="mt-auto space-y-3 pb-6">
          <UButton
            v-if="socials[0]"
            :to="socials[0].href"
            :icon="socials[0].icon"
            target="_blank"
            rel="noopener noreferrer"
            size="xl"
            block
            class="font-semibold"
            @click="onSocialClick(socials[0] as SocialItem, 'header_mobile')"
          >
            {{ t('header.whatsapp') }}
          </UButton>

          <div class="grid grid-cols-2 gap-3">
            <UButton
              v-if="socials[1]"
              :to="socials[1].href"
              :icon="socials[1].icon"
              target="_blank"
              rel="noopener noreferrer"
              color="neutral"
              variant="outline"
              size="xl"
              block
              class="font-semibold"
              @click="onSocialClick(socials[1] as SocialItem, 'header_mobile')"
            >
              {{ socials[1].label }}
            </UButton>

            <UButton
              :to="phoneLink"
              icon="i-lucide-phone"
              color="neutral"
              variant="outline"
              size="xl"
              block
              class="font-semibold"
              @click="onPhoneClick('header_mobile')"
            >
              {{ t('header.call') }}
            </UButton>
          </div>

          <nav
            class="flex items-center justify-center gap-5 pt-4 font-mono text-xs font-medium uppercase"
            :aria-label="t('header.language')"
          >
            <span class="text-highlighted underline underline-offset-4">{{ locale }}</span>

            <a
              v-for="lang in availableLocales"
              :key="lang.code"
              :href="switchLocalePath(lang.code)"
              class="text-muted"
            >{{ lang.name }}</a>
          </nav>
        </div>
      </div>
    </template>
  </UHeader>
</template>
