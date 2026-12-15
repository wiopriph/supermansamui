<script setup lang="ts">
type GalleryItem = {
  src: string
  alt: string
  /** Short caption; the alt text is shown when it is missing */
  title?: string
};

const props = defineProps<{
  title: string
  items: GalleryItem[]
}>();

const { t } = useI18n();

const isOpen = ref(false);
const activeIndex = ref(0);
const touchStartX = ref<number | null>(null);

const active = computed(() => props.items[activeIndex.value]);
const hasMultiple = computed(() => props.items.length > 1);

const numberOf = (index: number) => String(index + 1).padStart(2, '0');

const open = (index: number) => {
  activeIndex.value = index;
  isOpen.value = true;
};

const step = (delta: number) => {
  activeIndex.value = (activeIndex.value + delta + props.items.length) % props.items.length;
};

const onKeydown = (event: KeyboardEvent) => {
  if (!isOpen.value) {
    return;
  }

  if (event.key === 'ArrowLeft') {
    step(-1);
  } else if (event.key === 'ArrowRight') {
    step(1);
  }
};

const onTouchstart = (event: TouchEvent) => {
  touchStartX.value = event.touches[0]?.clientX ?? null;
};

const onTouchend = (event: TouchEvent) => {
  const endX = event.changedTouches[0]?.clientX;

  if (touchStartX.value === null || endX === undefined) {
    return;
  }

  const distance = endX - touchStartX.value;

  if (Math.abs(distance) > 40) {
    step(distance < 0 ? 1 : -1);
  }

  touchStartX.value = null;
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
</script>

<i18n lang="json">
{
  "ru": { "count": "{count} фото", "previous": "Предыдущее фото", "next": "Следующее фото", "close": "Закрыть", "open": "Открыть фото {number}" },
  "en": { "count": "{count} photos", "previous": "Previous photo", "next": "Next photo", "close": "Close", "open": "Open photo {number}" },
  "th": { "count": "{count} รูป", "previous": "รูปก่อนหน้า", "next": "รูปถัดไป", "close": "ปิด", "open": "เปิดรูปที่ {number}" }
}
</i18n>

<template>
  <section v-if="items.length">
    <div class="flex items-end justify-between gap-4">
      <h2 class="title-bar text-2xl font-semibold text-highlighted sm:text-3xl">
        {{ title }}
      </h2>

      <span class="data-label shrink-0">{{ t('count', { count: items.length }) }}</span>
    </div>

    <ol class="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3">
      <li
        v-for="(item, index) in items"
        :key="item.src"
      >
        <figure>
          <button
            type="button"
            :aria-label="t('open', { number: index + 1 })"
            class="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-sm bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            @click="open(index)"
          >
            <img
              :src="item.src"
              :alt="item.alt"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            >

            <span class="data-label absolute top-0 left-0 bg-default/90 px-2 py-1.5 text-highlighted">
              {{ numberOf(index) }}
            </span>
          </button>

          <figcaption class="mt-2.5 text-sm leading-5 text-muted">
            {{ item.title ?? item.alt }}
          </figcaption>
        </figure>
      </li>
    </ol>

    <UModal
      v-model:open="isOpen"
      fullscreen
      :title="title"
      :description="active?.alt"
      :ui="{ content: 'zone-graphite bg-pit' }"
    >
      <template #content>
        <div
          class="flex h-full flex-col"
          @touchstart.passive="onTouchstart"
          @touchend.passive="onTouchend"
        >
          <div class="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <span class="data-label text-highlighted">
              {{ numberOf(activeIndex) }} / {{ numberOf(items.length - 1) }}
            </span>

            <UButton
              icon="i-lucide-x"
              color="neutral"
              variant="ghost"
              size="lg"
              :aria-label="t('close')"
              @click="isOpen = false"
            />
          </div>

          <div class="relative min-h-0 flex-1">
            <img
              v-if="active"
              :key="active.src"
              :src="active.src"
              :alt="active.alt"
              class="h-full w-full object-contain"
            >

            <template v-if="hasMultiple">
              <UButton
                icon="i-lucide-chevron-left"
                color="neutral"
                variant="solid"
                size="xl"
                :aria-label="t('previous')"
                class="absolute top-1/2 left-3 -translate-y-1/2 rounded-full max-sm:hidden"
                @click="step(-1)"
              />

              <UButton
                icon="i-lucide-chevron-right"
                color="neutral"
                variant="solid"
                size="xl"
                :aria-label="t('next')"
                class="absolute top-1/2 right-3 -translate-y-1/2 rounded-full max-sm:hidden"
                @click="step(1)"
              />
            </template>
          </div>

          <div class="flex items-center gap-3 px-4 py-4 sm:justify-center sm:px-6">
            <UButton
              v-if="hasMultiple"
              icon="i-lucide-chevron-left"
              color="neutral"
              variant="outline"
              :aria-label="t('previous')"
              class="sm:hidden"
              @click="step(-1)"
            />

            <p class="min-h-10 flex-1 text-sm leading-5 text-default sm:max-w-2xl sm:flex-none sm:text-center sm:text-base">
              {{ active?.title ?? active?.alt }}
            </p>

            <UButton
              v-if="hasMultiple"
              icon="i-lucide-chevron-right"
              color="neutral"
              variant="outline"
              :aria-label="t('next')"
              class="sm:hidden"
              @click="step(1)"
            />
          </div>
        </div>
      </template>
    </UModal>
  </section>
</template>
