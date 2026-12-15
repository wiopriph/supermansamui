<script setup lang="ts">
import { PRICING } from '~/constants/pricing';
import { getEquipmentByCategory } from '~/data/equipment';


const { t, locale } = useI18n();
const localePath = useLocalePath();

const heroTitle = computed(() => t('trucks.hero.title'));
const heroDescription = computed(() => t('trucks.hero.description'));

const formatBaht = (value: number) => `${new Intl.NumberFormat(locale.value).format(value)} ฿`;

const heroPrice = computed(() => {
  const machines = getEquipmentByCategory('truck');

  return {
    price: t('trucks.hero.price', { price: formatBaht(Math.min(...machines.map(machine => machine.prices.trip ?? Infinity))) }),
    note: t('trucks.hero.priceNote', {
      shift: formatBaht(Math.min(...machines.map(machine => machine.prices.shift))),
      hours: PRICING.delivery.excavatorFreeFromHours,
    }),
  };
});

const tasksItems = computed(() => [
  {
    icon: 'i-lucide-mountain',
    title: t('trucks.tasks.t1.title'),
    description: t('trucks.tasks.t1.description'),
  },
  {
    icon: 'i-lucide-trash-2',
    title: t('trucks.tasks.t2.title'),
    description: t('trucks.tasks.t2.description'),
  },
  {
    icon: 'i-lucide-package-plus',
    title: t('trucks.tasks.t3.title'),
    description: t('trucks.tasks.t3.description'),
  },
  {
    icon: 'i-lucide-truck',
    title: t('trucks.tasks.t4.title'),
    description: t('trucks.tasks.t4.description'),
  },
  {
    icon: 'i-lucide-shovel',
    title: t('trucks.tasks.t5.title'),
    description: t('trucks.tasks.t5.description'),
  },
  {
    icon: 'i-lucide-container',
    title: t('trucks.tasks.t6.title'),
    description: t('trucks.tasks.t6.description'),
  },
]);

const formatPrice = (value: number) => formatBaht(value);

const equipmentItems = computed(() =>
  getEquipmentByCategory('truck').map(item => {
    const loc = item.i18n[locale.value as 'en' | 'ru' | 'th'] ?? item.i18n.en;

    return {
      title: item.name,
      image: item.image,
      subtitle: loc.type,
      description: loc.summary,
      to: localePath({ name: 'equipment-slug', params: { slug: item.id } }),
      prices: [
        { label: t('trucks.equipment.prices.trip'), value: formatPrice(item.prices.trip!) },
        { label: t('trucks.equipment.prices.day'), value: formatPrice(item.prices.shift) },
      ],
    };
  }),
);

const localeRoute = useLocaleRoute();

const relatedServices = computed(() => [
  {
    icon: 'i-lucide-shovel',
    title: t('trucks.related.excavator.title'),
    description: t('trucks.related.excavator.description'),
    to: localeRoute({ name: 'services-excavator' }),
  },
  {
    icon: 'i-lucide-land-plot',
    title: t('trucks.related.earthworks.title'),
    description: t('trucks.related.earthworks.description'),
    to: localeRoute({ name: 'services-earthworks' }),
  },
]);

const includedItems = computed(() => [
  {
    icon: 'i-heroicons-user',
    title: t('trucks.included.driver.title'),
    description: t('trucks.included.driver.description'),
  },
  {
    icon: 'i-heroicons-map',
    title: t('trucks.included.routing.title'),
    description: t('trucks.included.routing.description'),
  },
  {
    icon: 'i-heroicons-clock',
    title: t('trucks.included.flexible.title'),
    description: t('trucks.included.flexible.description'),
  },
]);

const faqItems = computed(() => [
  { question: t('trucks.faq.q1.question'), answer: t('trucks.faq.q1.answer') },
  { question: t('trucks.faq.q2.question'), answer: t('trucks.faq.q2.answer') },
  { question: t('trucks.faq.q3.question'), answer: t('trucks.faq.q3.answer') },
  { question: t('trucks.faq.q4.question'), answer: t('trucks.faq.q4.answer') },
  { question: t('trucks.faq.q5.question'), answer: t('trucks.faq.q5.answer') },
  { question: t('trucks.faq.q6.question'), answer: t('trucks.faq.q6.answer') },
  { question: t('trucks.faq.q7.question'), answer: t('trucks.faq.q7.answer') },
]);

const photos = computed(() => {
  const order = [
    'soil-delivery',
    'loading-of-soil',
    'our-vintage-big-truck',
    'transportation-of-excavator',
    'transportation-of-special-equipment',
  ];

  return order.map((key) => ({
    title: t(`trucks.photos.${key}.title`),
    alt: t(`trucks.photos.${key}.alt`),
    src: `/images/services/trucks/photos/${key}.webp`,
  }));
});

const serviceTypes = computed(() => [
  t('trucks.schema.serviceTypes.dumpTruck'),
  t('trucks.schema.serviceTypes.soilRemoval'),
  t('trucks.schema.serviceTypes.wasteRemoval'),
  t('trucks.schema.serviceTypes.materialDelivery'),
  t('trucks.schema.serviceTypes.soilDelivery'),
  t('trucks.schema.serviceTypes.equipmentTransport'),
]);

useServiceSeo({
  t,
  path: '/services/trucks',
  prefix: 'trucks',
  image: {
    url: 'https://supermansamui.com/images/services/trucks/hero.webp',
    width: '960',
    height: '540',
  },
  serviceTypes,
  catalogItems: tasksItems,
  priceRange: {
    low: Math.min(...getEquipmentByCategory('truck').map(e => e.prices.trip ?? e.prices.shift)),
    high: Math.max(...getEquipmentByCategory('truck').map(e => e.prices.shift)),
  },
});
</script>

<i18n lang="json">
{
  "ru": {
    "trucks": {
      "schema": {
        "name": "Самосвалы и грузоперевозки на Самуи",
        "serviceTypes": {
          "dumpTruck": "Аренда самосвала",
          "soilRemoval": "Вывоз грунта",
          "wasteRemoval": "Вывоз строительного мусора",
          "materialDelivery": "Доставка строительных материалов",
          "soilDelivery": "Доставка грунта",
          "equipmentTransport": "Перевозка техники"
        }
      },
      "seo": {
        "title": "Самосвалы и грузоперевозки на Самуи",
        "description": "Вывоз грунта и строительного мусора, доставка песка, щебня и грунта, перевозка техники на Самуи. Подберём грузовик и согласуем цену за рейс, смену или весь объём.",
        "keywords": "самосвал самуи, грузоперевозки самуи, вывоз грунта самуи, вывоз строительного мусора самуи, доставка песка самуи, доставка щебня самуи, доставка грунта самуи, перевозка техники самуи"
      },
      "hero": {
        "title": "Самосвалы и грузоперевозки на Самуи",
        "description": "Грузовики и самосвалы от 2 до 10 тонн, грузовик с краном и платформа для техники. Вывозим грунт и мусор, привозим песок, щебень и стройматериалы.",
        "price": "от {price}/рейс",
        "priceNote": "Смена от {shift}. Водитель включён."
      },
      "intro": "Перевозка на Самуи упирается не в расстояние, а в дорогу: крутой подъём, узкий сой, низкие провода. Поэтому сначала спрашиваем, куда ехать, и только потом, что везти. Если большой самосвал не пройдёт, возим малым и говорим заранее, сколько рейсов это добавит.",
      "tasks": {
        "title": "Что возим",
        "t1": {
          "title": "Грунт после копки",
          "description": "Землю, глину и камни из котлованов и траншей. Считаем рейсы по объёму: Hino 300 берёт пять тонн, Isuzu Elf - три."
        },
        "t2": {
          "title": "Строительный мусор",
          "description": "Битый бетон, доски, кровлю и остатки после ремонта или сноса везём на полигон. Тяжёлое грузим экскаватором."
        },
        "t3": {
          "title": "Песок, щебень, грунт",
          "description": "Привозим сыпучие материалы от одной машины до десятков рейсов на отсыпку участка."
        },
        "t4": {
          "title": "Металл и длинномер",
          "description": "Арматура, балки, фермы, готовые металлоконструкции. Для стройки можем возить по графику, чтобы металл приезжал к нужному этапу."
        },
        "t5": {
          "title": "Грузы с разгрузкой краном",
          "description": "Восьмитонный Hino с краном сам снимает трубы, блоки, генераторы и оборудование там, где нет погрузчика."
        },
        "t6": {
          "title": "Техника и нестандартные грузы",
          "description": "Экскаваторы и оборудование на платформе между объектами. Берём и нестандартные перевозки: обсудим груз, маршрут и разрешения."
        }
      },
      "equipment": {
        "title": "Грузовики и цены",
        "note": "Сравните вместимость, грузоподъёмность и тарифы. Итоговую стоимость рассчитаем по грузу, маршруту и условиям погрузки и выгрузки.",
        "prices": {
          "thb": "{price} бат",
          "trip": "За рейс",
          "day": "За смену"
        }
      },
      "packages": {
        "title": "Нужна техника для погрузки?",
        "text": "Для грунта, камней и тяжёлого мусора можем добавить экскаватор с оператором. Согласуем его работу с подачей самосвалов и учтём погрузку в расчёте — вам не придётся координировать две команды."
      },
      "related": {
        "title": "Другие услуги для вашего объекта",
        "excavator": {
          "title": "Экскаватор с оператором",
          "description": "Для копки, демонтажа и погрузки перед вывозом. Выбор машины, оснащение и условия аренды."
        },
        "earthworks": {
          "title": "Земляные работы",
          "description": "Если нужно не только перевезти материал, но и выполнить работы на участке: выемку грунта, отсыпку, планировку или дренаж."
        }
      },
      "included": {
        "title": "Как считаем перевозку",
        "driver": {
          "title": "Рейс или смена",
          "description": "Рейс малого грузовика стоит от 700 ฿, смена от 3 000 ฿. Если рейсов много, смена обычно выгоднее."
        },
        "routing": {
          "title": "Рейсы по объёму",
          "description": "Пришлите фото кучи или размеры котлована, и мы назовём число рейсов и подходящую машину до выезда."
        },
        "flexible": {
          "title": "Погрузка",
          "description": "Сыпучее грузим своим экскаватором, штучное - краном на грузовике. Ручную погрузку обсуждаем отдельно."
        }
      },
      "faq": {
        "title": "Частые вопросы",
        "q1": {
          "question": "От чего зависит стоимость перевозки?",
          "answer": "От типа и количества груза, расстояния, выбранной машины и условий погрузки и выгрузки. Обычно считаем за рейс, для длительной работы — за смену или весь объём. Заранее уточним, входят ли в расчёт погрузка, материалы и плата за приём отходов."
        },
        "q2": {
          "question": "Что отправить для расчёта?",
          "answer": "Локации погрузки и выгрузки, если они известны, фото груза и подъезда, примерный объём или массу, желаемую дату. Если объём неизвестен или вы не знаете, куда вывезти материал, напишите — поможем определить условия перевозки."
        },
        "q3": {
          "question": "Можно заказать самосвал вместе с погрузкой?",
          "answer": "Да. Можем организовать экскаватор с оператором для погрузки грунта, камней или строительного мусора. Погрузку и перевозку согласуем в одном заказе, а их стоимость укажем в расчёте."
        },
        "q4": {
          "question": "Вы доставляете песок, щебень и грунт?",
          "answer": "Да. Уточним вид материала, количество и место выгрузки. Перед заказом согласуем стоимость материала и доставки. Если после выгрузки нужно распределить материал по участку, эту работу обсудим отдельно."
        },
        "q5": {
          "question": "Сможет ли грузовик проехать по узкой или крутой дороге?",
          "answer": "Это зависит от ширины, уклона, покрытия и места для манёвра. Пришлите фото или видео подъезда — оценим возможность проезда и подберём подходящую машину. Учитываем также место для разгрузки."
        },
        "q6": {
          "question": "Можно заказать машину на сегодня?",
          "answer": "Если есть свободная подходящая машина и время на выполнение рейса. Напишите локацию и задачу — проверим возможность подачи. Для нескольких рейсов или работы на смену лучше договориться заранее."
        },
        "q7": {
          "question": "Как заказать перевозку экскаватора или оборудования?",
          "answer": "Пришлите модель, массу, габариты, фото и точки погрузки и доставки. Сообщите, может ли техника заехать на платформу своим ходом. Подберём транспорт и при необходимости согласуем кран для погрузки."
        }
      },
      "photos": {
        "title": "Примеры работ грузовиков",
        "soil-delivery": {
          "title": "Доставка грунта",
          "alt": "Самосвал доставляет грунт и сыпучие материалы на строительный участок на Самуи"
        },
        "loading-of-soil": {
          "title": "Погрузка грунта",
          "alt": "Экскаватор загружает грунт в самосвал для вывоза с участка"
        },
        "our-vintage-big-truck": {
          "title": "Большой грузовик для стройки",
          "alt": "Большой грузовик для перевозки строительных материалов и тяжёлых грузов на Самуи"
        },
        "transportation-of-excavator": {
          "title": "Перевозка экскаватора",
          "alt": "Перевозка экскаватора на трале между строительными объектами на Самуи"
        },
        "transportation-of-special-equipment": {
          "title": "Перевозка спецтехники",
          "alt": "Перевозка строительной техники и тяжёлого оборудования грузовиком на Самуи"
        }
      }
    }
  },
  "en": {
    "trucks": {
      "schema": {
        "name": "Dump Truck & Hauling Services on Koh Samui",
        "serviceTypes": {
          "dumpTruck": "Dump truck rental",
          "soilRemoval": "Soil removal",
          "wasteRemoval": "Construction waste removal",
          "materialDelivery": "Construction material delivery",
          "soilDelivery": "Soil delivery",
          "equipmentTransport": "Equipment transport"
        }
      },
      "seo": {
        "title": "Dump Truck & Hauling Services on Koh Samui",
        "description": "Soil and construction waste removal, sand, gravel and fill delivery, and equipment transport on Koh Samui. Truck selection and pricing by trip, day or full job.",
        "keywords": "dump truck koh samui, dump truck rental samui, hauling services samui, soil removal samui, construction waste removal samui, sand delivery samui, gravel delivery samui, equipment transport samui"
      },
      "hero": {
        "title": "Dump Truck & Hauling Services on Koh Samui",
        "description": "Trucks and dump trucks from 2 to 10 tonnes, a crane truck and a flatbed for machinery. We haul away soil and rubble and deliver sand, gravel and building materials.",
        "price": "from {price}/trip",
        "priceNote": "Full shift from {shift}. Driver included."
      },
      "intro": "Haulage on Koh Samui is limited by the road, not the distance: a steep climb, a narrow soi, low cables. So we ask where the load is going before we ask what it is. If a big dump truck cannot get through, we use a small one and tell you up front how many extra trips that means.",
      "tasks": {
        "title": "What we haul",
        "t1": {
          "title": "Spoil from excavations",
          "description": "Soil, clay and rock from pits and trenches. We count trips from the volume: the Hino 300 carries five tonnes, the Isuzu Elf three."
        },
        "t2": {
          "title": "Construction waste",
          "description": "Broken concrete, timber, roofing and waste from renovation or demolition goes to the landfill. Heavy material is loaded by excavator."
        },
        "t3": {
          "title": "Sand, gravel and fill",
          "description": "We deliver bulk materials from a single load up to dozens of trips for filling a plot."
        },
        "t4": {
          "title": "Steel and long loads",
          "description": "Rebar, beams, trusses and fabricated steelwork. For a building site we can deliver to a schedule so the steel arrives for the right stage."
        },
        "t5": {
          "title": "Loads unloaded by crane",
          "description": "The eight-tonne Hino with a crane lifts off pipes, blocks, generators and equipment where there is no forklift."
        },
        "t6": {
          "title": "Machinery and unusual cargo",
          "description": "Excavators and plant on a flatbed between sites. We also take on unusual loads: we will talk through the cargo, the route and any permits."
        }
      },
      "equipment": {
        "title": "Trucks & Rates",
        "note": "Compare load volumes, payloads and rates. Your final quote will account for the load, route and loading and unloading conditions.",
        "prices": {
          "thb": "{price} THB",
          "trip": "Per trip",
          "day": "Per day"
        }
      },
      "packages": {
        "title": "Need Equipment for Loading?",
        "text": "For soil, rocks and heavy debris, we can add an excavator with an operator. We coordinate it with truck arrivals and include loading in the estimate, so you don’t have to manage two separate teams."
      },
      "related": {
        "title": "Other Services for Your Site",
        "excavator": {
          "title": "Excavator With Operator",
          "description": "For digging, demolition and loading before removal. Explore machines, attachments and rental terms."
        },
        "earthworks": {
          "title": "Earthworks",
          "description": "For work on the land as well as transport: excavation, backfilling, grading or drainage."
        }
      },
      "included": {
        "title": "How we price haulage",
        "driver": {
          "title": "Per trip or per shift",
          "description": "A trip in a small truck starts at 700 ฿, a shift at 3,000 ฿. With many trips, a shift usually works out cheaper."
        },
        "routing": {
          "title": "Trips worked out from volume",
          "description": "Send a photo of the heap or the dimensions of the excavation and we will give you a trip count and the right truck before we set off."
        },
        "flexible": {
          "title": "Loading",
          "description": "Bulk material is loaded by our excavator, single items by the truck's own crane. Hand loading is agreed separately."
        }
      },
      "faq": {
        "title": "Frequently Asked Questions",
        "q1": {
          "question": "What determines the transport price?",
          "answer": "Load type and quantity, distance, truck choice, and loading and unloading conditions. We usually charge per trip; longer jobs can be priced per day or for the full volume. We clarify whether loading, materials and waste disposal fees are included before starting."
        },
        "q2": {
          "question": "What should I send for a quote?",
          "answer": "Loading and unloading locations if known, photos of the load and access, approximate volume or weight, and your preferred date. If you don’t know the volume or where the material can go, tell us and we’ll help work out the hauling arrangements."
        },
        "q3": {
          "question": "Can I book a dump truck with loading?",
          "answer": "Yes. We can arrange an excavator with an operator to load soil, rocks or construction debris. Loading and hauling can be booked together, with the costs set out in your estimate."
        },
        "q4": {
          "question": "Do you deliver sand, gravel and fill soil?",
          "answer": "Yes. We confirm the material type, quantity and unloading point, then agree on material and delivery costs. If the material needs spreading after delivery, we discuss that work separately."
        },
        "q5": {
          "question": "Can a truck use a narrow or steep access road?",
          "answer": "It depends on road width, gradient, surface and turning space. Send photos or a video of the access so we can assess feasibility and choose a suitable truck. We also check the unloading area."
        },
        "q6": {
          "question": "Can I book a truck for today?",
          "answer": "If a suitable truck is available and there is time to complete the trip. Send your location and job details so we can check availability. For several trips or a full day, booking ahead is best."
        },
        "q7": {
          "question": "How do I book excavator or equipment transport?",
          "answer": "Send the model, weight, dimensions, photos, and pickup and delivery locations. Tell us whether the machine can drive onto a platform under its own power. We’ll select the transport and arrange crane loading if needed."
        }
      },
      "photos": {
        "title": "Truck work examples",
        "soil-delivery": {
          "title": "Soil delivery",
          "alt": "Dump truck delivering soil and bulk materials to a construction site on Koh Samui"
        },
        "loading-of-soil": {
          "title": "Soil loading",
          "alt": "Excavator loading soil into a dump truck for removal from site"
        },
        "our-vintage-big-truck": {
          "title": "Large construction truck",
          "alt": "Large truck for transporting construction materials and heavy loads on Koh Samui"
        },
        "transportation-of-excavator": {
          "title": "Excavator transport",
          "alt": "Transporting an excavator by lowbed trailer between construction sites on Koh Samui"
        },
        "transportation-of-special-equipment": {
          "title": "Equipment transport",
          "alt": "Transporting construction machinery and heavy equipment by truck on Koh Samui"
        }
      }
    }
  },
  "th": {
    "trucks": {
      "schema": {
        "name": "บริการรถดั๊มและขนส่งบนเกาะสมุย",
        "serviceTypes": {
          "dumpTruck": "บริการรถดั๊มพ์",
          "soilRemoval": "ขนดินออก",
          "wasteRemoval": "ขนเศษวัสดุก่อสร้างออก",
          "materialDelivery": "ส่งวัสดุก่อสร้าง",
          "soilDelivery": "ส่งดินถม",
          "equipmentTransport": "ขนย้ายเครื่องจักร"
        }
      },
      "seo": {
        "title": "รถดั๊มและบริการขนส่งบนเกาะสมุย",
        "description": "ขนดินและเศษวัสดุก่อสร้างออก ส่งทราย หิน ดินถม และขนย้ายเครื่องจักรบนเกาะสมุย ช่วยเลือกรถและตกลงราคาต่อเที่ยว รายวัน หรือเหมางานก่อนเริ่ม",
        "keywords": "รถดั๊ม สมุย, รถบรรทุก สมุย, ขนดินออก สมุย, ขนขยะก่อสร้าง สมุย, ส่งทราย สมุย, ส่งหิน สมุย, ส่งดินถม สมุย, ขนย้ายเครื่องจักร สมุย"
      },
      "hero": {
        "title": "รถดั๊มและบริการขนส่งบนเกาะสมุย",
        "description": "รถบรรทุกและรถดั๊มขนาด 2 ถึง 10 ตัน รถบรรทุกติดเครน และรถพื้นเรียบสำหรับขนเครื่องจักร รับขนดินและเศษวัสดุออก ส่งทราย หิน และวัสดุก่อสร้าง",
        "price": "เริ่ม {price}/เที่ยว",
        "priceNote": "เหมาวันเริ่ม {shift} รวมคนขับ"
      },
      "intro": "การขนส่งบนเกาะสมุยติดที่สภาพถนน ไม่ใช่ระยะทาง ทั้งทางชัน ซอยแคบ และสายไฟต่ำ เราจึงถามก่อนว่าจะไปส่งที่ไหน แล้วค่อยถามว่าขนอะไร ถ้ารถดั๊มคันใหญ่เข้าไม่ได้ เราใช้คันเล็กและแจ้งล่วงหน้าว่าจะเพิ่มกี่เที่ยว",
      "tasks": {
        "title": "งานขนส่งที่เรารับ",
        "t1": {
          "title": "ดินจากงานขุด",
          "description": "ดิน ดินเหนียว และหินจากบ่อและร่องขุด คิดจำนวนเที่ยวจากปริมาตร Hino 300 บรรทุกได้ห้าตัน Isuzu Elf สามตัน"
        },
        "t2": {
          "title": "เศษวัสดุก่อสร้าง",
          "description": "เศษคอนกรีต ไม้ หลังคา และขยะจากงานปรับปรุงหรืองานรื้อถอนขนไปทิ้งที่บ่อขยะ ของหนักตักด้วยรถขุด"
        },
        "t3": {
          "title": "ทราย หิน และดินถม",
          "description": "ส่งวัสดุมวลรวมตั้งแต่หนึ่งคันรถไปจนถึงหลายสิบเที่ยวสำหรับงานถมที่ดิน"
        },
        "t4": {
          "title": "เหล็กและของยาว",
          "description": "เหล็กเส้น คาน โครงถัก และโครงสร้างเหล็กสำเร็จรูป สำหรับไซต์ก่อสร้างเราส่งตามตารางได้ เพื่อให้เหล็กมาถึงตรงกับขั้นตอนงาน"
        },
        "t5": {
          "title": "ของที่ต้องใช้เครนยกลง",
          "description": "Hino แปดตันติดเครนยกท่อ บล็อก เครื่องปั่นไฟ และอุปกรณ์ลงได้เองในที่ที่ไม่มีรถยก"
        },
        "t6": {
          "title": "เครื่องจักรและของพิเศษ",
          "description": "ขนรถขุดและอุปกรณ์ระหว่างไซต์ด้วยรถพื้นเรียบ และรับงานขนส่งพิเศษ โดยคุยเรื่องสินค้า เส้นทาง และใบอนุญาตกันก่อน"
        }
      },
      "equipment": {
        "title": "รถบรรทุกและอัตราค่าบริการ",
        "note": "เปรียบเทียบความจุ น้ำหนักบรรทุก และราคา ราคาสำหรับงานของคุณจะคำนวณตามของที่ขน เส้นทาง และเงื่อนไขขึ้นลงของ",
        "prices": {
          "thb": "{price} บาท",
          "trip": "ต่อเที่ยว",
          "day": "ต่อวัน"
        }
      },
      "packages": {
        "title": "ต้องการเครื่องจักรช่วยตักขึ้นรถไหม?",
        "text": "สำหรับดิน หิน และเศษวัสดุหนัก เราจัดรถขุดพร้อมคนขับให้ได้ โดยประสานงานกับเวลาที่รถดั๊มเข้ารับ และรวมงานตักไว้ในรายการประเมิน คุณจึงไม่ต้องจัดคิวให้สองทีมเอง"
      },
      "related": {
        "title": "บริการอื่นสำหรับหน้างานของคุณ",
        "excavator": {
          "title": "รถขุดพร้อมคนขับ",
          "description": "สำหรับขุด รื้อถอน และตักวัสดุก่อนขนออก ดูรุ่นรถ อุปกรณ์ และเงื่อนไขการเช่า"
        },
        "earthworks": {
          "title": "งานดิน",
          "description": "สำหรับงานในพื้นที่นอกเหนือจากขนส่ง เช่น ขุดดิน ถมดิน ปรับระดับ หรือทำระบบระบายน้ำ"
        }
      },
      "included": {
        "title": "เราคิดค่าขนส่งอย่างไร",
        "driver": {
          "title": "รายเที่ยวหรือเหมาวัน",
          "description": "รถบรรทุกเล็กเริ่มเที่ยวละ 700 ฿ เหมาวันเริ่ม 3,000 ฿ ถ้าต้องวิ่งหลายเที่ยว เหมาวันมักคุ้มกว่า"
        },
        "routing": {
          "title": "จำนวนเที่ยวตามปริมาตร",
          "description": "ส่งรูปกองวัสดุหรือขนาดบ่อขุดมา เราจะแจ้งจำนวนเที่ยวและรถที่เหมาะสมก่อนออกรถ"
        },
        "flexible": {
          "title": "การตักขึ้นรถ",
          "description": "วัสดุมวลรวมตักด้วยรถขุดของเรา ของเป็นชิ้นยกด้วยเครนบนรถ ส่วนการยกด้วยแรงคนตกลงกันแยกต่างหาก"
        }
      },
      "faq": {
        "title": "คำถามที่พบบ่อย",
        "q1": {
          "question": "ค่าขนส่งขึ้นอยู่กับอะไรบ้าง?",
          "answer": "ประเภทและปริมาณของ ระยะทาง รถที่ใช้ และเงื่อนไขขึ้นลงของ ส่วนใหญ่คิดต่อเที่ยว งานต่อเนื่องอาจคิดรายวันหรือเหมาทั้งหมด โดยแจ้งล่วงหน้าว่ารวมค่าตัก วัสดุ และค่ารับทิ้งเศษวัสดุหรือไม่"
        },
        "q2": {
          "question": "ต้องส่งอะไรเพื่อขอราคา?",
          "answer": "โลเคชันรับและส่งหากทราบ รูปของและทางเข้า ปริมาตรหรือน้ำหนักโดยประมาณ และวันที่ต้องการ หากไม่ทราบปริมาณหรือจุดนำวัสดุไปทิ้ง แจ้งเราได้ เราจะช่วยพิจารณารูปแบบการขนส่ง"
        },
        "q3": {
          "question": "จองรถดั๊มพร้อมบริการตักขึ้นรถได้ไหม?",
          "answer": "ได้ เราจัดรถขุดพร้อมคนขับสำหรับตักดิน หิน หรือเศษวัสดุก่อสร้างได้ สามารถตกลงงานตักและขนส่งในคำสั่งงานเดียว โดยระบุค่าใช้จ่ายไว้ในรายการประเมิน"
        },
        "q4": {
          "question": "ส่งทราย หิน และดินถมได้ไหม?",
          "answer": "ได้ เราจะยืนยันประเภทวัสดุ ปริมาณ และจุดลงของ พร้อมตกลงค่าวัสดุและค่าขนส่งก่อนสั่ง หากต้องเกลี่ยวัสดุหลังลงของ จะคุยเรื่องงานนี้แยกต่างหาก"
        },
        "q5": {
          "question": "รถเข้าได้ไหมถ้าถนนแคบหรือชัน?",
          "answer": "ขึ้นอยู่กับความกว้าง ความชัน ผิวถนน และพื้นที่เลี้ยว ส่งรูปหรือวิดีโอทางเข้าให้เราประเมินและเลือกรถที่เหมาะสม โดยจะดูพื้นที่ลงของด้วย"
        },
        "q6": {
          "question": "จองรถให้มาวันนี้ได้ไหม?",
          "answer": "ได้หากมีรถที่เหมาะสมว่างและมีเวลาพอสำหรับเที่ยวงาน ส่งโลเคชันและรายละเอียดมาให้เราตรวจสอบ หากต้องการหลายเที่ยวหรือใช้งานทั้งวัน ควรจองล่วงหน้า"
        },
        "q7": {
          "question": "จองขนย้ายรถขุดหรืออุปกรณ์อย่างไร?",
          "answer": "ส่งรุ่น น้ำหนัก ขนาด รูปถ่าย และจุดรับส่ง พร้อมแจ้งว่าเครื่องจักรขับขึ้นรถบรรทุกได้เองหรือไม่ เราจะเลือกรถและตกลงการใช้เครนช่วยขึ้นของหากจำเป็น"
        }
      },
      "photos": {
        "title": "ตัวอย่างงานรถบรรทุก",
        "soil-delivery": {
          "title": "ส่งดินถม",
          "alt": "รถดั๊มพ์ส่งดินและวัสดุเทกองไปยังไซต์ก่อสร้างบนเกาะสมุย"
        },
        "loading-of-soil": {
          "title": "ตักดินขึ้นรถ",
          "alt": "รถขุดตักดินขึ้นรถดั๊มพ์เพื่อขนออกจากหน้างาน"
        },
        "our-vintage-big-truck": {
          "title": "รถบรรทุกขนาดใหญ่สำหรับงานก่อสร้าง",
          "alt": "รถบรรทุกขนาดใหญ่สำหรับขนวัสดุก่อสร้างและของหนักบนเกาะสมุย"
        },
        "transportation-of-excavator": {
          "title": "ขนย้ายรถขุด",
          "alt": "ขนย้ายรถขุดด้วยรถเทรลเลอร์ระหว่างไซต์งานบนเกาะสมุย"
        },
        "transportation-of-special-equipment": {
          "title": "ขนย้ายเครื่องจักร",
          "alt": "ขนย้ายเครื่องจักรก่อสร้างและอุปกรณ์หนักด้วยรถบรรทุกบนเกาะสมุย"
        }
      }
    }
  }
}
</i18n>

<template>
  <UPage>
    <ServiceHero
      :title="heroTitle"
      :description="heroDescription"
      imageSrc="/images/services/trucks/hero.webp"
      page="services/truck"
      :price="heroPrice.price"
      :priceNote="heroPrice.note"
    />

    <ServiceProof service="truck" />

    <ServiceIntro :text="t('trucks.intro')" />

    <ServiceEquipment
      :title="t('trucks.equipment.title')"
      :note="t('trucks.equipment.note')"
      :items="equipmentItems"
    />

    <ServiceNote
      :title="t('trucks.packages.title')"
      :description="t('trucks.packages.text')"
      icon="i-lucide-shovel"
    />

    <ServiceIncluded
      :title="t('trucks.tasks.title')"
      :items="tasksItems"
    />

    <ServiceCase slug="bang-rak-waste-removal-and-fill" />

    <ServiceIncluded
      :title="t('trucks.included.title')"
      tone="muted"
      :items="includedItems"
    />

    <CoreContacts
      compact
      page="services/truck"
      location="content"
      :name="t('trucks.seo.title')"
    />

    <ServiceProjects
      equipmentCategory="truck"
      :slugs="['chong-mon-steel-delivery', 'chaweng-steel-arch-delivery', 'crocodile-transport-phuket']"
    />

    <ProjectGallery
      class="py-14"
      :title="t('trucks.photos.title')"
      :items="photos"
    />

    <ServiceReview :index="2" />

    <CoreFAQ
      :title="t('trucks.faq.title')"
      :items="faqItems"
    />

    <ServiceRelated
      :title="t('trucks.related.title')"
      :items="relatedServices"
    />

    <CoreContacts
      page="services/truck"
      location="bottom"
      :name="t('trucks.seo.title')"
    />

    <CoreFloatingContact
      page="services/truck"
      :name="t('trucks.seo.title')"
    />
  </UPage>
</template>
