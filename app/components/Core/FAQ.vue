<script setup lang="ts">
type FaqItem = {
  question: string
  answer: string
};

const props = defineProps<{
  title: string
  items: FaqItem[]
}>();

const accordionItems = computed(() =>
  props.items.map((item, index) => ({
    label: item.question,
    content: item.answer,
    value: String(index),
  })),
);

const faqJsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: props.items.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}));

useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify(faqJsonLd.value),
  }],
}));
</script>

<template>
  <section class="grid gap-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
    <CoreSectionHeading
      v-if="props.title"
      :title="props.title"
      class="lg:sticky lg:top-24 lg:self-start"
    />

    <UAccordion
      :items="accordionItems"
      :unmountOnHide="false"
      type="multiple"
      class="border-t border-inverted"
      :ui="{
        trigger: 'py-4 text-base font-medium sm:text-lg',
        body: 'max-w-2xl pb-5 text-base leading-7 text-muted',
      }"
    />
  </section>
</template>
