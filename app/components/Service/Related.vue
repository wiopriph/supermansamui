<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';


type RelatedService = {
  icon: string
  title: string
  description: string
  to: RouteLocationRaw | undefined
};

defineProps<{
  title: string
  subtitle?: string
  items: RelatedService[]
}>();
</script>

<template>
  <section class="bleed border-y border-default bg-elevated/60 py-14">
    <CoreSectionHeading
      :title="title"
      :subtitle="subtitle"
    />

    <div class="mt-10 grid gap-4 md:grid-cols-2">
      <NuxtLink
        v-for="item in items"
        :key="item.title"
        :to="item.to"
        class="group flex h-full gap-4 rounded-sm bg-default p-5 ring ring-default hover:ring-accented focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <UIcon
          :name="item.icon"
          class="mt-1 size-5 shrink-0 text-dimmed group-hover:text-primary"
          aria-hidden="true"
        />

        <div class="min-w-0 flex-1">
          <h3
            class="text-xl leading-6 font-semibold text-highlighted"
            v-text="item.title"
          />

          <p
            class="mt-2 text-sm leading-6 text-muted"
            v-text="item.description"
          />
        </div>

        <UIcon
          name="i-lucide-arrow-right"
          class="mt-1 size-4 shrink-0 text-dimmed group-hover:text-primary"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>
  </section>
</template>
