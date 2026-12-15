<script setup lang="ts">
import { SOCIALS_WHATSAPP } from '~/constants/contacts';


const props = defineProps<{
  error: {
    statusCode?: number
    message?: string
  }
}>();

// The error page can render outside the normal page context, so no i18n
// composables here - the locale is read straight from the URL prefix.
const route = useRoute();

const prefix = computed(() => {
  const segment = route.path.split('/')[1];

  return segment === 'ru' || segment === 'th' ? `/${segment}` : '';
});

const MESSAGES = {
  en: {
    title: 'Page not found',
    subtitle: 'This page does not exist or has been moved.',
    hint: 'Where to go from here',
    code: 'Error',
    cta: 'Message us on WhatsApp',
    home: 'Home',
    services: 'Services',
    projects: 'Projects',
    equipment: 'Equipment',
  },
  ru: {
    title: 'Страница не найдена',
    subtitle: 'Такой страницы не существует или она была перемещена.',
    hint: 'Куда перейти',
    code: 'Ошибка',
    cta: 'Написать в WhatsApp',
    home: 'Главная',
    services: 'Услуги',
    projects: 'Проекты',
    equipment: 'Техника',
  },
  th: {
    title: 'ไม่พบหน้านี้',
    subtitle: 'หน้าที่คุณค้นหาไม่มีอยู่หรือถูกย้ายแล้ว',
    hint: 'ไปต่อที่ไหนดี',
    code: 'ข้อผิดพลาด',
    cta: 'ทักทาง WhatsApp',
    home: 'หน้าหลัก',
    services: 'บริการ',
    projects: 'ผลงาน',
    equipment: 'เครื่องจักร',
  },
} as const;

const msg = computed(() => {
  const segment = route.path.split('/')[1];

  return MESSAGES[segment === 'ru' || segment === 'th' ? segment : 'en'];
});

useHead(() => ({
  title: msg.value.title,
}));

const links = computed(() => [
  { label: msg.value.home, to: prefix.value || '/' },
  { label: msg.value.services, to: `${prefix.value}/services/earthworks` },
  { label: msg.value.projects, to: `${prefix.value}/projects` },
  { label: msg.value.equipment, to: `${prefix.value}/equipment` },
]);

const goTo = (path: string) => {
  clearError({ redirect: path });
};
</script>

<template>
  <div class="flex min-h-screen flex-col justify-center px-4 py-20">
    <div class="mx-auto w-full max-w-xl">
      <p class="eyebrow">
        {{ msg.code }} {{ props.error.statusCode ?? 404 }}
      </p>

      <h1 class="mt-5 text-4xl leading-[1.05] font-bold text-highlighted sm:text-6xl">
        {{ msg.title }}
      </h1>

      <p class="mt-5 text-base leading-7 text-muted sm:text-lg">
        {{ msg.subtitle }}
      </p>

      <p class="data-label mt-10">
        {{ msg.hint }}
      </p>

      <div class="mt-3 border-t border-inverted">
        <button
          v-for="link in links"
          :key="link.label"
          type="button"
          class="group flex w-full items-center justify-between gap-4 border-b border-default py-4 text-left font-display text-xl font-semibold text-highlighted hover:text-primary"
          @click="goTo(link.to)"
        >
          {{ link.label }}
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 shrink-0 text-dimmed group-hover:text-primary"
          />
        </button>
      </div>

      <UButton
        :to="SOCIALS_WHATSAPP"
        target="_blank"
        rel="noopener"
        size="xl"
        icon="i-simple-icons-whatsapp"
        trailingIcon="i-lucide-arrow-right"
        class="mt-8 w-full justify-center font-semibold sm:w-auto"
      >
        {{ msg.cta }}
      </UButton>
    </div>
  </div>
</template>
