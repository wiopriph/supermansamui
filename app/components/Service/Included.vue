<script setup lang="ts">
type FeatureItem = {
  title: string
  description?: string
};

const props = withDefaults(defineProps<{
  title: string
  items: FeatureItem[]
  /** 'muted' puts the section on a full-width band */
  tone?: 'default' | 'muted'
}>(), {
  tone: 'default',
});

const numberOf = (index: number) => String(index + 1).padStart(2, '0');
</script>

<template>
  <section
    :class="[
      'py-14',
      props.tone === 'muted' && 'bleed border-y border-default bg-elevated/60',
    ]"
  >
    <CoreSectionHeading :title="props.title" />

    <ol class="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="(item, index) in props.items"
        :key="index"
        class="border-t border-default py-5"
      >
        <span class="font-mono text-xs font-medium text-primary">{{ numberOf(index) }}</span>

        <h3
          class="mt-2 text-xl leading-6 font-semibold text-highlighted"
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
