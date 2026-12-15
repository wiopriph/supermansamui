<script setup lang="ts">
defineProps<{
  text: string
}>();
</script>

<template>
  <section class="border-t border-default py-10 sm:py-12">
    <p
      class="max-w-3xl text-lg leading-8 text-default sm:text-xl sm:leading-9"
      v-text="text"
    />
  </section>
</template>
