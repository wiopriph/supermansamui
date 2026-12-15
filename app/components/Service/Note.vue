<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  icon?: string
}>();
</script>

<template>
  <div class="flex gap-4 rounded-sm border-l-2 border-primary bg-elevated p-5">
    <UIcon
      v-if="icon"
      :name="icon"
      class="mt-0.5 size-5 shrink-0 text-primary"
    />

    <div>
      <p class="font-display text-xl leading-6 font-semibold text-highlighted">
        {{ title }}
      </p>

      <p
        v-if="description"
        class="mt-2 max-w-3xl text-sm leading-6 text-muted sm:text-base sm:leading-7"
      >
        {{ description }}
      </p>
    </div>
  </div>
</template>
