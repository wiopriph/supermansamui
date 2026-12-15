<script setup lang="ts">
import { DISTRICTS, type DistrictKey } from '~/constants/districts';


const props = defineProps<{
  /** Number of published case studies per district */
  counts: Partial<Record<DistrictKey, number>>;
}>();

const { t, locale } = useI18n();

const points = computed(() => DISTRICTS
  .map(district => ({
    ...district,
    count: props.counts[district.key] ?? 0,
    name: district.label[locale.value as 'en' | 'ru' | 'th'] ?? district.label.en,
  }))
  .filter(district => district.count > 0));
</script>

<i18n lang="json">
{
  "ru": { "caption": "Кейсы на карте · схема", "alt": "Схема Самуи с числом кейсов по районам" },
  "en": { "caption": "Case studies by area · sketch", "alt": "Sketch of Koh Samui with case studies per area" },
  "th": { "caption": "ผลงานตามพื้นที่ · แผนผัง", "alt": "แผนผังเกาะสมุยพร้อมจำนวนผลงานในแต่ละพื้นที่" }
}
</i18n>

<template>
  <figure class="flex h-full flex-col">
    <figcaption class="data-label">
      {{ t('caption') }}
    </figcaption>

    <svg
      viewBox="-24 0 448 280"
      role="img"
      :aria-label="t('alt')"
      class="my-auto w-full py-4"
    >
      <path
        d="M88 47 L90 48 L93 48 L100 55 L101 55 L104 58 L108 64 L111 69 L113 81 L118 94 L117 109 L118 109 L115 118 L118 131 L117 140 L115 145 L108 152 L103 152 L100 151 L100 149 L102 148 L99 149 L97 152 L97 155 L99 154 L100 154 L106 160 L108 168 L107 171 L108 172 L110 171 L111 173 L109 175 L111 174 L112 174 L110 176 L112 175 L113 176 L115 184 L116 197 L117 200 L117 204 L119 211 L117 217 L117 223 L118 231 L121 233 L121 235 L118 240 L115 238 L115 237 L112 236 L110 237 L109 243 L110 251 L119 250 L124 246 L127 244 L132 245 L131 248 L133 248 L132 246 L135 247 L137 244 L139 244 L149 248 L151 251 L151 253 L154 255 L154 259 L158 262 L173 251 L181 246 L186 244 L200 242 L203 241 L205 243 L207 243 L208 245 L212 245 L215 248 L217 246 L220 246 L222 243 L224 242 L225 242 L226 241 L225 241 L225 238 L231 228 L234 223 L234 218 L235 217 L235 215 L239 211 L240 207 L242 206 L245 207 L246 206 L247 207 L252 203 L255 205 L255 204 L259 197 L265 186 L268 183 L273 180 L278 179 L278 181 L278 179 L288 179 L290 181 L293 182 L294 185 L295 185 L296 184 L297 182 L299 181 L300 180 L299 177 L295 176 L296 173 L296 170 L292 171 L290 169 L292 162 L291 158 L284 154 L284 149 L283 143 L281 140 L278 139 L277 137 L277 134 L278 128 L279 126 L277 125 L278 121 L285 103 L286 101 L289 100 L294 96 L295 92 L297 89 L304 87 L305 87 L303 82 L303 76 L305 74 L306 71 L307 69 L308 67 L313 65 L312 64 L314 62 L318 62 L319 61 L319 57 L319 55 L320 54 L321 49 L322 48 L319 47 L319 46 L316 45 L316 44 L312 45 L309 42 L309 40 L310 40 L309 35 L310 33 L310 31 L308 30 L309 24 L309 23 L307 23 L306 24 L301 25 L298 21 L296 21 L294 21 L294 19 L295 16 L293 16 L291 17 L289 21 L293 24 L294 29 L290 40 L283 39 L289 41 L288 42 L283 40 L288 43 L284 49 L283 47 L284 47 L281 45 L281 47 L282 47 L284 50 L284 53 L284 56 L277 62 L272 65 L270 64 L260 61 L258 55 L257 54 L256 58 L248 61 L244 61 L235 57 L228 52 L227 48 L229 46 L225 41 L222 45 L216 47 L206 48 L200 46 L194 41 L186 33 L181 26 L181 24 L168 28 L161 29 L154 33 L140 35 L119 37 L117 36 L115 37 L115 39 L114 39 L103 42 L98 39 L96 38 L93 43 L92 46 L91 47 L90 46 Z"
        class="fill-(--ui-bg-accented)/50 stroke-(--ui-border-accented)"
        stroke-width="1.5"
      />

      <g
        v-for="point in points"
        :key="point.key"
      >
        <circle
          :cx="point.x"
          :cy="point.y"
          :r="6 + point.count * 3.5"
          class="fill-primary/20"
        />

        <circle
          :cx="point.x"
          :cy="point.y"
          r="3.5"
          class="fill-primary"
        />

        <text
          :x="point.labelX"
          :y="point.labelY"
          :text-anchor="point.anchor"
          class="fill-(--ui-text) font-mono text-[11px]"
        >
          {{ point.name }}
          <tspan class="fill-(--ui-text-dimmed)">{{ point.count }}</tspan>
        </text>
      </g>
    </svg>
  </figure>
</template>
