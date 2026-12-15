<script setup lang="ts">
import { getListedEquipment, type EquipmentCategory } from '~/data/equipment';


const CATEGORY_ORDER: EquipmentCategory[] = ['excavator', 'truck', 'tractor'];

const { t, locale } = useI18n();
const localePath = useLocalePath();

const formatBaht = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const items = computed(() => [...getListedEquipment()]
  .sort((first, second) => CATEGORY_ORDER.indexOf(first.category) - CATEGORY_ORDER.indexOf(second.category))
  .map((machine) => {
    const { hour, trip, shift } = machine.prices;
    const texts = machine.i18n[locale.value as 'en' | 'ru' | 'th'] ?? machine.i18n.en;

    return {
      title: machine.name,
      image: machine.image,
      subtitle: texts.type,
      description: texts.summary,
      to: localePath({ name: 'equipment-slug', params: { slug: machine.id } }),
      prices: [
        { label: t('rate'), value: hour ? t('perHour', { price: formatBaht(hour) }) : t('perTrip', { price: formatBaht(trip ?? 0) }) },
        { label: t('shift'), value: formatBaht(shift) },
      ],
    };
  }));
</script>

<i18n lang="json">
{
  "ru": {
    "title": "Наша техника и цены",
    "note": "Работу считаем по времени машин и рейсам, поэтому тарифы открыты. Сколько часов и рейсов нужно вашему участку, скажем по фото и локации.",
    "rate": "Тариф",
    "shift": "Смена",
    "perHour": "{price}/час",
    "perTrip": "{price}/рейс"
  },
  "en": {
    "title": "Our machines and rates",
    "note": "We price the work by machine hours and truck trips, so the rates are public. Send photos and the location and we will tell you how many hours and trips your plot needs.",
    "rate": "Rate",
    "shift": "Full shift",
    "perHour": "{price}/hr",
    "perTrip": "{price}/trip"
  },
  "th": {
    "title": "เครื่องจักรของเราและราคา",
    "note": "เราคิดค่างานตามชั่วโมงเครื่องจักรและจำนวนเที่ยวรถ จึงเปิดเผยราคาได้ ส่งรูปและพิกัดมา เราจะบอกว่าต้องใช้กี่ชั่วโมงและกี่เที่ยว",
    "rate": "ราคา",
    "shift": "เหมาวัน",
    "perHour": "{price}/ชม.",
    "perTrip": "{price}/เที่ยว"
  }
}
</i18n>

<template>
  <ServiceEquipment
    :title="t('title')"
    :note="t('note')"
    :items="items"
    :collapsedCount="5"
  />
</template>
