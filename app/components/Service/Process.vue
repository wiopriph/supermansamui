<script setup lang="ts">
type Step = {
  title: string
  description?: string
};

defineProps<{
  title: string
  items: Step[]
}>();
</script>

<template>
  <section class="py-14">
    <CoreSectionHeading :title="title" />

    <ol class="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="border-t-2 border-inverted pt-4 first:border-primary"
      >
        <span class="font-display text-5xl leading-none font-bold text-dimmed">{{ index + 1 }}</span>

        <h3
          class="mt-3 text-xl leading-6 font-semibold text-highlighted"
          v-text="item.title"
        />

        <p
          v-if="item.description"
          class="mt-2 text-sm leading-6 text-muted"
          v-text="item.description"
        />
      </li>
    </ol>
  </section>
</template>
