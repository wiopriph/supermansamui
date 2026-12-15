<script setup lang="ts">
const { t } = useI18n();

const steps = computed(() => [1, 2, 3, 4].map(number => ({
  number: String(number).padStart(2, '0'),
  title: t(`steps.${number}.title`),
  text: t(`steps.${number}.text`),
})));
</script>

<i18n lang="json">
{
  "ru": {
    "eyebrow": "Как мы работаем",
    "title": "От фото участка до чистой площадки",
    "steps": {
      "1": { "title": "Вы присылаете фото и локацию", "text": "Участок, подъезд к нему и пара слов о задаче. Хватит сообщения в мессенджере." },
      "2": { "title": "Называем цену и срок", "text": "Подбираем машины под объём и подъезд. Если нужно, приезжаем посмотреть. Цена согласована до начала." },
      "3": { "title": "Техника выходит на участок", "text": "Своя, стоит на острове. Дополнительные работы обсуждаем заранее, а не по факту." },
      "4": { "title": "Сдаём с фотоотчётом", "text": "Присылаем фото результата. Многие объекты потом попадают в портфолио." }
    }
  },
  "en": {
    "eyebrow": "How we work",
    "title": "From a photo of your site to a clean plot",
    "steps": {
      "1": { "title": "You send photos and a location", "text": "The site, the access road and a few words about the job. A chat message is enough." },
      "2": { "title": "We quote a price and a timeline", "text": "We match machines to the volume and the access. We visit the site if needed. The price is agreed before we start." },
      "3": { "title": "Machines arrive on site", "text": "Our own fleet, based on the island. Any extra work is discussed in advance, not after the fact." },
      "4": { "title": "We hand over with a photo report", "text": "You get photos of the result. Many jobs later appear in our portfolio." }
    }
  },
  "th": {
    "eyebrow": "ขั้นตอนการทำงาน",
    "title": "จากรูปถ่ายพื้นที่ ถึงพื้นที่พร้อมใช้งาน",
    "steps": {
      "1": { "title": "ส่งรูปและโลเคชันมาให้เรา", "text": "รูปพื้นที่ ทางเข้า และรายละเอียดงานสั้น ๆ ส่งทางแชตได้เลย" },
      "2": { "title": "เราแจ้งราคาและระยะเวลา", "text": "เลือกเครื่องจักรให้เหมาะกับปริมาณงานและทางเข้า หากจำเป็นเราจะไปดูหน้างาน ตกลงราคาก่อนเริ่มงาน" },
      "3": { "title": "เครื่องจักรเข้าหน้างาน", "text": "เครื่องจักรของเราเอง ประจำอยู่บนเกาะ งานเพิ่มเติมคุยกันก่อนทุกครั้ง" },
      "4": { "title": "ส่งมอบงานพร้อมรูปถ่าย", "text": "เราส่งรูปผลงานให้ หลายงานถูกนำไปลงในหน้าผลงานของเรา" }
    }
  }
}
</i18n>

<template>
  <section class="py-14 sm:py-20">
    <CoreSectionHeading
      :eyebrow="t('eyebrow')"
      :title="t('title')"
    />

    <ol class="mt-9 grid border-t border-inverted sm:grid-cols-2 lg:grid-cols-4">
      <li
        v-for="step in steps"
        :key="step.number"
        class="border-default py-6 max-lg:border-b sm:pr-6 sm:not-first:pl-6 sm:max-lg:odd:border-r sm:max-lg:odd:pl-0 lg:not-last:border-r"
      >
        <span class="font-mono text-sm font-medium text-primary">{{ step.number }}</span>

        <h3 class="mt-5 text-xl leading-tight font-semibold text-highlighted sm:mt-7">
          {{ step.title }}
        </h3>

        <p class="mt-2 text-sm leading-6 text-muted">
          {{ step.text }}
        </p>
      </li>
    </ol>
  </section>
</template>
