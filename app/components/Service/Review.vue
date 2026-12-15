<script setup lang="ts">
import { GOOGLE_MAPS_URL, GOOGLE_RATING, REVIEWS } from '~/constants/company';


const props = withDefaults(defineProps<{
  /** Index in REVIEWS */
  index?: number
}>(), {
  index: 0,
});

const { t } = useI18n();

const review = computed(() => REVIEWS[props.index] ?? REVIEWS[0]);
</script>

<i18n lang="json">
{
  "ru": { "source": "Отзыв на Google Maps", "rating": "Оценка {rating} из 5", "all": "Все отзывы" },
  "en": { "source": "Google Maps review", "rating": "Rated {rating} out of 5", "all": "All reviews" },
  "th": { "source": "รีวิวบน Google Maps", "rating": "คะแนน {rating} เต็ม 5", "all": "รีวิวทั้งหมด" }
}
</i18n>

<template>
  <section
    v-if="review"
    class="bleed border-y border-default bg-elevated/60 py-12 sm:py-14"
  >
    <figure class="mx-auto max-w-3xl">
      <p class="font-mono text-sm tracking-[0.2em] text-primary">
        ★★★★★
      </p>

      <blockquote class="mt-4 font-display text-2xl leading-snug font-semibold text-highlighted sm:text-3xl">
        "{{ review.text }}"
      </blockquote>

      <figcaption class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
        <span class="font-medium text-default">{{ review.author }}</span>

        <span class="data-label">{{ t('source') }} · {{ review.year }}</span>

        <a
          :href="GOOGLE_MAPS_URL"
          target="_blank"
          rel="noopener"
          class="ml-auto inline-flex items-center gap-1.5 font-medium text-highlighted underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
        >
          {{ t('rating', { rating: GOOGLE_RATING.toFixed(1) }) }}

          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-4"
          />
        </a>
      </figcaption>
    </figure>
  </section>
</template>
