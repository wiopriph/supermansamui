<script setup lang="ts">
type BeforeAfterPair = {
  beforeImage: string
  beforeAlt: string
  afterImage: string
  afterAlt: string
};

type BeforeAfterItem = {
  title: string
  description?: string
  slug: string
  pairs: BeforeAfterPair[]
};

defineProps<{
  title: string
  items: BeforeAfterItem[]
}>();

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<i18n lang="json">
{
  "en": {
    "details": "View project"
  },
  "ru": {
    "details": "Подробнее"
  },
  "th": {
    "details": "ดูโครงการ"
  }
}
</i18n>

<template>
  <section class="py-14">
    <CoreSectionHeading :title="title" />

    <div class="mt-10 grid gap-x-7 gap-y-12 lg:grid-cols-2">
      <article
        v-for="item in items"
        :key="item.slug"
      >
        <div class="space-y-4">
          <BeforeAfterSlider
            v-for="(pair, pairIndex) in item.pairs"
            :key="pairIndex"
            v-bind="pair"
          />
        </div>

        <h3
          class="mt-5 text-xl leading-6 font-semibold text-highlighted sm:text-2xl"
          v-text="item.title"
        />

        <p
          v-if="item.description"
          class="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7"
          v-text="item.description"
        />

        <UButton
          :to="localePath({ name: 'projects-slug', params: { slug: item.slug } })"
          variant="link"
          color="neutral"
          trailingIcon="i-lucide-arrow-right"
          class="mt-3 px-0 font-semibold underline decoration-primary decoration-2 underline-offset-4"
        >
          {{ t('details') }}
        </UButton>
      </article>
    </div>
  </section>
</template>
