<script setup lang="ts">
import { GOOGLE_MAPS_URL, GOOGLE_RATING, REVIEWS } from '~/constants/company';


const { t } = useI18n();
</script>

<i18n lang="json">
{
  "ru": {
    "eyebrow": "Отзывы",
    "title": "Что говорят клиенты",
    "summary": "Оценка 5 из 5 на Google Maps.",
    "all": "Все отзывы на Google Maps",
    "write": "Оставить отзыв"
  },
  "en": {
    "eyebrow": "Reviews",
    "title": "What clients say",
    "summary": "Rated 5 out of 5 on Google Maps.",
    "all": "All reviews on Google Maps",
    "write": "Write a review"
  },
  "th": {
    "eyebrow": "รีวิว",
    "title": "เสียงจากลูกค้า",
    "summary": "คะแนน 5 เต็ม 5 บน Google Maps",
    "all": "รีวิวทั้งหมดบน Google Maps",
    "write": "เขียนรีวิว"
  }
}
</i18n>

<template>
  <section class="py-14 sm:py-20">
    <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <CoreSectionHeading
        :eyebrow="t('eyebrow')"
        :title="t('title')"
      />

      <UButton
        :to="GOOGLE_MAPS_URL"
        target="_blank"
        rel="noopener"
        color="neutral"
        variant="outline"
        trailingIcon="i-lucide-arrow-up-right"
        class="shrink-0 self-start sm:self-auto"
      >
        {{ t('all') }}
      </UButton>
    </div>

    <div class="mt-9 grid border-t border-inverted lg:grid-cols-[13rem_repeat(3,1fr)]">
      <div class="flex items-center gap-5 py-6 lg:block lg:pr-6">
        <p class="font-display text-6xl leading-none font-bold text-highlighted">
          {{ GOOGLE_RATING.toFixed(1) }}
        </p>

        <div>
          <p class="tracking-[0.15em] text-amber-400 lg:mt-3">
            ★★★★★
          </p>

          <p class="mt-1 text-sm leading-5 text-muted lg:mt-2">
            {{ t('summary') }}
          </p>
        </div>
      </div>

      <figure
        v-for="review in REVIEWS"
        :key="review.author"
        class="flex flex-col gap-4 border-default py-6 max-lg:border-t lg:border-l lg:px-6"
      >
        <p class="text-sm tracking-[0.15em] text-amber-400">
          ★★★★★
        </p>

        <blockquote
          lang="en"
          class="text-base leading-7 text-default"
        >
          "{{ review.text }}"
        </blockquote>

        <figcaption class="mt-auto">
          <p class="font-semibold text-highlighted">
            {{ review.author }}
          </p>

          <p class="data-label mt-1">
            Google Maps · {{ review.year }}
          </p>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
