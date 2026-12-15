<script setup lang="ts">
type ServiceItem = {
  key: string
  title: string
  text: string
  image: string
  imageAlt?: string
  to?: string | Record<string, any>
};

defineProps<{
  eyebrow: string
  title: string
  subtitle: string
  items: ServiceItem[]
}>();
</script>

<template>
  <section class="py-14 sm:py-20">
    <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <CoreSectionHeading
        :eyebrow="eyebrow"
        :title="title"
      />

      <p class="max-w-md text-base leading-7 text-muted">
        {{ subtitle }}
      </p>
    </div>

    <div class="mt-9 grid border-t border-inverted md:grid-cols-2">
      <NuxtLink
        v-for="service in items"
        :key="service.key"
        :to="service.to"
        class="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-default py-4 focus-visible:outline-none sm:grid-cols-[6rem_1fr_auto] sm:gap-5 md:odd:border-r md:odd:pr-7 md:even:pl-7"
      >
        <img
          :src="service.image"
          :alt="service.imageAlt || service.title"
          loading="lazy"
          class="aspect-[4/3] w-full rounded-sm object-cover"
        >

        <div class="min-w-0">
          <h3 class="text-xl leading-tight font-semibold text-highlighted group-hover:text-primary group-focus-visible:text-primary">
            {{ service.title }}
          </h3>

          <p class="mt-1 line-clamp-2 text-sm leading-5 text-muted">
            {{ service.text }}
          </p>
        </div>

        <UIcon
          name="i-lucide-arrow-right"
          class="size-5 text-dimmed transition-transform group-hover:translate-x-1 group-hover:text-primary"
        />
      </NuxtLink>
    </div>
  </section>
</template>
