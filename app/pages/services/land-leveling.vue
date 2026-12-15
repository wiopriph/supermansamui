<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

const heroTitle = computed(() => t('landLeveling.hero.title'));
const heroDescription = computed(() => t('landLeveling.hero.description'));

const tasksItems = computed(() => [
  {
    icon: 'i-lucide-ruler',
    title: t('landLeveling.tasks.t1.title'),
    description: t('landLeveling.tasks.t1.description'),
  },
  {
    icon: 'i-lucide-mountain',
    title: t('landLeveling.tasks.t2.title'),
    description: t('landLeveling.tasks.t2.description'),
  },
  {
    icon: 'i-lucide-arrow-down-up',
    title: t('landLeveling.tasks.t3.title'),
    description: t('landLeveling.tasks.t3.description'),
  },
  {
    icon: 'i-lucide-home',
    title: t('landLeveling.tasks.t4.title'),
    description: t('landLeveling.tasks.t4.description'),
  },
  {
    icon: 'i-lucide-route',
    title: t('landLeveling.tasks.t5.title'),
    description: t('landLeveling.tasks.t5.description'),
  },
  {
    icon: 'i-lucide-shovel',
    title: t('landLeveling.tasks.t6.title'),
    description: t('landLeveling.tasks.t6.description'),
  },
]);

const includedItems = computed(() => [
  {
    icon: 'i-heroicons-adjustments-horizontal',
    title: t('landLeveling.included.levels.title'),
    description: t('landLeveling.included.levels.description'),
  },
  {
    icon: 'i-heroicons-arrow-trending-down',
    title: t('landLeveling.included.slope.title'),
    description: t('landLeveling.included.slope.description'),
  },
  {
    icon: 'i-heroicons-truck',
    title: t('landLeveling.included.material.title'),
    description: t('landLeveling.included.material.description'),
  },
]);

const processItems = computed(() => [
  {
    icon: 'i-lucide-map-pin',
    title: t('landLeveling.process.p1.title'),
    description: t('landLeveling.process.p1.description'),
  },
  {
    icon: 'i-lucide-ruler',
    title: t('landLeveling.process.p2.title'),
    description: t('landLeveling.process.p2.description'),
  },
  {
    icon: 'i-lucide-shovel',
    title: t('landLeveling.process.p3.title'),
    description: t('landLeveling.process.p3.description'),
  },
  {
    icon: 'i-lucide-check-circle',
    title: t('landLeveling.process.p4.title'),
    description: t('landLeveling.process.p4.description'),
  },
]);

const relatedServices = computed(() => [
  {
    icon: 'i-lucide-land-plot',
    title: t('landLeveling.related.earthworks.title'),
    description: t('landLeveling.related.earthworks.description'),
    to: localePath({ name: 'services-earthworks' }),
  },
  {
    icon: 'i-lucide-droplets',
    title: t('landLeveling.related.drainage.title'),
    description: t('landLeveling.related.drainage.description'),
    to: localePath({ name: 'services-drainage' }),
  },
  {
    icon: 'i-lucide-truck',
    title: t('landLeveling.related.truck.title'),
    description: t('landLeveling.related.truck.description'),
    to: localePath({ name: 'services-truck' }),
  },
]);

const faqItems = computed(() => [
  { question: t('landLeveling.faq.q1.question'), answer: t('landLeveling.faq.q1.answer') },
  { question: t('landLeveling.faq.q2.question'), answer: t('landLeveling.faq.q2.answer') },
  { question: t('landLeveling.faq.q3.question'), answer: t('landLeveling.faq.q3.answer') },
  { question: t('landLeveling.faq.q4.question'), answer: t('landLeveling.faq.q4.answer') },
  { question: t('landLeveling.faq.q5.question'), answer: t('landLeveling.faq.q5.answer') },
  { question: t('landLeveling.faq.q6.question'), answer: t('landLeveling.faq.q6.answer') },
]);

const photos = computed(() => {
  const order = [
    'slope-shaping',
    'level-plot-ready-for-house',
    'land-leveling-before-construction',
    'leveling-construction-site',
    'bulldozer-work',
    'access-road-leveling',

  ];

  return order.map((key) => ({
    title: t(`landLeveling.photos.${key}.title`),
    alt: t(`landLeveling.photos.${key}.alt`),
    src: `/images/services/land-leveling/photos/${key}.webp`,
  }));
});

const seoBlock = computed(() => ({
  title: t('landLeveling.seoBlock.title'),
  paragraphs: [
    t('landLeveling.seoBlock.p1'),
    t('landLeveling.seoBlock.p2'),
    t('landLeveling.seoBlock.p3'),
  ],
}));

const serviceTypes = computed(() => [
  t('landLeveling.schema.serviceTypes.landLeveling'),
  t('landLeveling.schema.serviceTypes.grading'),
  t('landLeveling.schema.serviceTypes.slopeShaping'),
  t('landLeveling.schema.serviceTypes.siteGrading'),
  t('landLeveling.schema.serviceTypes.terracing'),
]);

useServiceSeo({
  t,
  path: '/services/land-leveling',
  prefix: 'landLeveling',
  image: {
    url: 'https://supermansamui.com/images/services/land-leveling/hero.webp',
    width: '1200',
    height: '630',
  },
  serviceTypes,
  catalogItems: tasksItems,
});
</script>

<i18n lang="json">
{
  "ru": {
    "landLeveling": {
      "schema": {
        "name": "Выравнивание и планировка участка на Самуи",
        "serviceTypes": {
          "landLeveling": "Выравнивание участка",
          "grading": "Планировка земли",
          "slopeShaping": "Формирование уклонов",
          "siteGrading": "Выравнивание строительной площадки",
          "terracing": "Формирование террас"
        }
      },
      "seo": {
        "title": "Выравнивание участка на Самуи — планировка",
        "description": "Выравнивание участков на Самуи: срезка возвышенностей, подсыпка низин, формирование площадок и уклонов. Оценим объём грунта и согласуем стоимость до начала работ.",
        "keywords": "выравнивание участка самуи, планировка земли самуи, планировка участка самуи, формирование уклонов самуи, выравнивание площадки самуи"
      },
      "hero": {
        "title": "Выравнивание участка на Самуи",
        "description": "Срезаем бугры, засыпаем низины, поднимаем уровень участка и делаем террасы на склоне. Работаем по отметкам вашего проекта или предлагаем свои."
      },
      "intro": "На Самуи почти нет ровных участков, поэтому выравнивание здесь - это решение, сколько площадок сделать и на каких высотах. Главный вопрос в цене - хватит ли своего грунта. Если срезанное с верхней части ложится в нижнюю, платить за завоз не нужно.",
      "tasks": {
        "title": "Что делаем с рельефом",
        "t1": {
          "title": "Срезка бугров и насыпей",
          "description": "Снимаем возвышенности, старые отвалы и кучи песка. Грунт перекладываем в низкие места участка, лишнее вывозим."
        },
        "t2": {
          "title": "Подсыпка низин",
          "description": "Засыпаем ямы и впадины слоями и разравниваем каждый слой, а не сваливаем весь грунт одной кучей в низину."
        },
        "t3": {
          "title": "Подъём уровня участка",
          "description": "Поднимаем весь участок завозным грунтом, если он ниже дороги или соседей и после дождя превращается в лужу."
        },
        "t4": {
          "title": "Террасы на склоне",
          "description": "Делим склон на площадки разной высоты с откосами между ними: под дом, парковку и сад."
        },
        "t5": {
          "title": "Чистовая планировка",
          "description": "Доводим поверхность трактором с отвалом после черновых работ экскаватора. Получается ровная площадка под разметку, газон или отсыпку щебнем."
        },
        "t6": {
          "title": "Уклон поверхности",
          "description": "Площадку делаем не в ноль, а с небольшим наклоном от дома к краю участка, чтобы вода после ливня не стояла на поверхности."
        }
      },
      "included": {
        "title": "Что решаем до начала работ",
        "levels": {
          "title": "Высоты площадок",
          "description": "Привязываем уровни к дороге, въезду и соседним участкам. Если есть проект с отметками, работаем по нему."
        },
        "slope": {
          "title": "Куда пойдёт вода",
          "description": "Новые уровни меняют сток. Проверяем, что вода не уйдёт к дому или соседям; если нужны канавы и трубы, это уже дренаж, считаем его отдельно."
        },
        "material": {
          "title": "Баланс грунта",
          "description": "Считаем, сколько срезать и сколько подсыпать. Число рейсов завозного грунта называем до начала, а не по факту."
        }
      },
      "seoBlock": {
        "title": "Как определить нужные уровни участка",
        "p1": "Начинаем с назначения каждой зоны: дом, въезд, парковка или сад. Определяем её высоту относительно дороги, существующих построек и остальной территории. Если у вас есть план с высотными отметками, используем его при оценке и выполнении работ.",
        "p2": "На участке с перепадом высот можно сделать несколько площадок и переходы между ними. Объём срезки и подсыпки зависит от исходного рельефа и выбранных уровней: одинаковые по площади участки могут требовать разного количества работы.",
        "p3": "Отдельно определяем, куда перемещать вынутый грунт и какой материал нужен для подсыпки. Подъезд и место для работы техники влияют на выбор машин и число рейсов. Порядок планировки и дренажных работ планируем вместе, если нужны обе услуги."
      },
      "process": {
        "title": "Как проходит выравнивание",
        "p1": {
          "title": "Изучаем участок",
          "description": "Смотрим фото, подъезд и план, уточняем перепады высот и желаемый результат. При необходимости договариваемся об осмотре."
        },
        "p2": {
          "title": "Согласуем уровни и стоимость",
          "description": "Определяем зоны срезки и подсыпки, нужные высоты и уклоны. Согласуем объём, материалы, сроки и условия оплаты."
        },
        "p3": {
          "title": "Перемещаем и распределяем грунт",
          "description": "Выполняем срезку, подсыпку и планировку техникой. Организуем завоз или вывоз, если они входят в заказ."
        },
        "p4": {
          "title": "Проверяем результат",
          "description": "Сверяем выполненные площадки, уровни и уклоны с согласованной задачей. Обсуждаем дальнейшие этапы, если они запланированы."
        }
      },
      "pricing": {
        "title": "Сколько стоит выравнивание участка",
        "text": "Цена зависит от площади и перепада высот, объёма перемещаемого грунта, его типа и подъезда. В расчёте учитываем работу машин, материал для подсыпки и перевозки. Тарифы на технику есть на странице каждой машины."
      },
      "cta": {
        "title": "Расскажите, как хотите изменить участок",
        "text": "Пришлите локацию, примерную площадь, фото рельефа и подъезда. Укажите, где нужно поднять или понизить землю. Если есть план с высотами — приложите его. Подготовим предварительный расчёт и уточним, нужен ли осмотр."
      },
      "related": {
        "title": "Другие работы на участке",
        "earthworks": {
          "title": "Земляные работы",
          "description": "Если нужны несколько этапов: расчистка, копка, отсыпка и другие работы под управлением одной команды."
        },
        "drainage": {
          "title": "Дренаж участка",
          "description": "Если для отвода воды нужны канавы, траншеи или трубы. Уровни земли и систему водоотведения планируем совместно."
        },
        "truck": {
          "title": "Самосвалы и доставка грунта",
          "description": "Для завоза материала на подсыпку или вывоза лишнего грунта. Подберём машину и рассчитаем перевозку."
        }
      },
      "faq": {
        "title": "Частые вопросы",
        "q1": {
          "question": "Участок обязательно делать полностью горизонтальным?",
          "answer": "Нет. Для разных зон могут понадобиться свои высоты и уклоны. Подбираем их под назначение участка, подъезд и направление стока воды."
        },
        "q2": {
          "question": "Нужно ли сначала расчистить участок?",
          "answer": "Если в рабочей зоне есть заросли, пни, корни или мусор, убираем их до планировки. Можно заказать расчистку и выравнивание вместе, с отдельным объёмом и стоимостью каждого этапа."
        },
        "q3": {
          "question": "Всегда ли нужно завозить грунт?",
          "answer": "Не всегда. Если имеющийся грунт подходит и его достаточно, можно переместить его из высоких зон в низкие. Необходимость завоза или вывоза определяем по выбранным уровням, объёму и свойствам материала."
        },
        "q4": {
          "question": "Можно сформировать уклон для дождевой воды?",
          "answer": "Да, можем придать поверхности нужный уклон. Заранее определим, куда будет уходить сток и как связать его с существующим водоотведением. Если нужны канавы или трубы, обсудим их как отдельные работы."
        },
        "q5": {
          "question": "Сколько времени занимает выравнивание?",
          "answer": "Участок под один дом обычно выравниваем за день-два. Площадку под несколько вилл в Бо Пут сделали за несколько дней бригадой из экскаватора, самосвала и трактора, хотя клиент планировал арендовать один экскаватор на две недели: связка машин работает быстрее и выходит дешевле."
        },
        "q6": {
          "question": "Можно ли поднять уровень всего участка?",
          "answer": "Да. Завозим грунт самосвалами, раскладываем слоями и разравниваем. Сколько рейсов нужно, считаем по площади и высоте подъёма: например, участок около 500 м² с небольшим подъёмом занимает порядка 20 рейсов."
        }
      },
      "photos": {
        "title": "Примеры выравнивания участков",
        "bulldozer-work": {
          "title": "Планировка участка техникой",
          "alt": "Земляные работы и перемещение грунта на участке на Самуи"
        },
        "leveling-construction-site": {
          "title": "Выравнивание строительной площадки",
          "alt": "Планировка и выравнивание участка перед началом строительства"
        },
        "access-road-leveling": {
          "title": "Выравнивание подъездной дороги",
          "alt": "Планировка и выравнивание подъездной дороги на участке"
        },
        "land-leveling-before-construction": {
          "title": "Выравнивание перед строительством",
          "alt": "Выравнивание участка перед строительством дома на Самуи"
        },
        "slope-shaping": {
          "title": "Формирование уклонов",
          "alt": "Формирование уклонов для отвода воды на участке"
        },
        "level-plot-ready-for-house": {
          "title": "Ровная площадка под дом",
          "alt": "Выровненный участок готов под строительство дома или виллы"
        }
      }
    }
  },
  "en": {
    "landLeveling": {
      "schema": {
        "name": "Land Leveling & Grading on Koh Samui",
        "serviceTypes": {
          "landLeveling": "Land leveling",
          "grading": "Land grading",
          "slopeShaping": "Slope shaping",
          "siteGrading": "Construction site grading",
          "terracing": "Terrace shaping"
        }
      },
      "seo": {
        "title": "Land Leveling & Grading on Koh Samui",
        "description": "Land leveling on Koh Samui: cutting high spots, filling low areas, shaping platforms and slopes. Soil volumes assessed and costs agreed before work begins.",
        "keywords": "land leveling koh samui, land grading koh samui, site grading samui, slope shaping samui, platform grading samui"
      },
      "hero": {
        "title": "Land Leveling & Grading on Koh Samui",
        "description": "We cut down high ground, fill low spots, raise the level of a plot and build terraces on slopes. We work to the levels in your design or propose our own."
      },
      "intro": "Almost no plot on Koh Samui is flat, so leveling here means deciding how many platforms to build and at what heights. The main cost question is whether the plot has enough soil of its own. If what we cut from the top fills the bottom, you do not pay for imported fill.",
      "tasks": {
        "title": "What we do with the ground",
        "t1": {
          "title": "Cutting high ground",
          "description": "We take down mounds, old spoil heaps and piles of sand. The soil goes into the low parts of the plot and the surplus is hauled away."
        },
        "t2": {
          "title": "Filling low spots",
          "description": "We fill holes and hollows in layers and spread each one, rather than tipping all the soil into the low spot in one heap."
        },
        "t3": {
          "title": "Raising the plot level",
          "description": "We raise the whole plot with imported fill when it sits below the road or the neighbours and turns into a pond after rain."
        },
        "t4": {
          "title": "Terraces on a slope",
          "description": "We split a slope into platforms at different heights with batters between them: for the house, the parking and the garden."
        },
        "t5": {
          "title": "Final grading",
          "description": "After the excavator has done the rough work, our tractor with a blade finishes the surface: an even platform ready for setting out, turf or gravel."
        },
        "t6": {
          "title": "Surface fall",
          "description": "A platform is never dead level: we give it a slight fall away from the house towards the edge of the plot so rainwater does not sit on the surface."
        }
      },
      "included": {
        "title": "What we settle before starting",
        "levels": {
          "title": "Platform heights",
          "description": "Levels are tied to the road, the entrance and the neighbouring plots. If you have a design with levels, we follow it."
        },
        "slope": {
          "title": "Where the water will go",
          "description": "New levels change the run-off. We check the water will not head for the house or the neighbours; if ditches and pipes are needed, that is drainage and is priced separately."
        },
        "material": {
          "title": "Cut and fill balance",
          "description": "We work out how much to cut and how much to fill. You get the number of truckloads of imported soil before we start, not afterwards."
        }
      },
      "seoBlock": {
        "title": "How to set the right ground levels",
        "p1": "Start with the purpose of each area: house, entrance, parking or garden. We set its elevation relative to the road, existing buildings and surrounding ground. If you have a plan with levels, we use it when assessing and carrying out the work.",
        "p2": "Sloping land can be shaped into several platforms with transitions between them. Cut and fill volumes depend on the existing terrain and chosen elevations, so plots of the same size can require very different amounts of work.",
        "p3": "We also identify where excavated soil can go and what material is needed for filling. Access and machine working space affect equipment choice and truck trips. When drainage is part of the job, we coordinate its sequence with grading."
      },
      "process": {
        "title": "How land leveling works",
        "p1": {
          "title": "Review the site",
          "description": "We review photos, access and any plans, discussing height differences and your intended result. A site visit is arranged if needed."
        },
        "p2": {
          "title": "Agree on levels and costs",
          "description": "We define cut and fill areas, elevations and slopes, then agree on scope, materials, timing and payment terms."
        },
        "p3": {
          "title": "Move and spread soil",
          "description": "We carry out cutting, filling and grading with machinery, arranging material delivery or removal when included in the order."
        },
        "p4": {
          "title": "Check the result",
          "description": "We check the completed platforms, levels and slopes against the brief and discuss any planned next stages."
        }
      },
      "pricing": {
        "title": "How much does land leveling cost?",
        "text": "Costs depend on area, height differences, soil volume and type, and machine access. The estimate accounts for machine work, fill material and hauling. Machine rates are listed on each equipment page."
      },
      "cta": {
        "title": "Tell us how you want to change your land",
        "text": "Send a map pin, approximate area, and photos of the terrain and access. Tell us where the ground needs raising or lowering, and attach any plan with levels. We’ll prepare an initial estimate and confirm whether a site visit is needed."
      },
      "related": {
        "title": "Other work for your land",
        "earthworks": {
          "title": "Earthworks",
          "description": "For several stages, including clearing, excavation, backfilling and other work coordinated by one team."
        },
        "drainage": {
          "title": "Land drainage",
          "description": "For ditches, trenches or pipes to carry water away. Ground levels and drainage are planned together."
        },
        "truck": {
          "title": "Dump trucks and fill delivery",
          "description": "For bringing in fill or removing surplus soil. We select a suitable truck and estimate transport costs."
        }
      },
      "faq": {
        "title": "Land leveling questions",
        "q1": {
          "question": "Does the whole plot need to be completely flat?",
          "answer": "No. Different areas may need different elevations and slopes. We set these based on intended use, access and water runoff routes."
        },
        "q2": {
          "question": "Does the land need clearing first?",
          "answer": "If vegetation, stumps, roots or debris are in the work area, we remove them before grading. Clearing and leveling can be booked together, with the scope and price of each stage set out separately."
        },
        "q3": {
          "question": "Will I always need to bring in fill soil?",
          "answer": "Not always. If the existing soil is suitable and there is enough, it can be moved from high areas to low ones. Imports or removal depend on the chosen levels, volumes and material properties."
        },
        "q4": {
          "question": "Can you shape a slope for rainwater runoff?",
          "answer": "Yes. We can shape the surface to the required slope. We first establish where runoff will go and how it connects to existing drainage. Ditches or pipes, if needed, are discussed as separate work."
        },
        "q5": {
          "question": "How long does leveling take?",
          "answer": "A plot for a single house usually takes a day or two. A platform for several villas in Bo Put took a few days with an excavator, dump truck and tractor crew, although the client had planned to rent a single excavator for two weeks: a crew works faster and comes out cheaper."
        },
        "q6": {
          "question": "Can you raise the level of the whole plot?",
          "answer": "Yes. We bring fill in by dump truck, spread it in layers and grade it. The number of loads comes from the area and the height: a plot of about 500 m² with a modest lift takes around 20 truckloads, for example."
        }
      },
      "photos": {
        "title": "Land leveling examples",
        "bulldozer-work": {
          "title": "Site grading",
          "alt": "Earthworks and soil movement on Koh Samui"
        },
        "leveling-construction-site": {
          "title": "Land leveling",
          "alt": "Leveling land before construction"
        },
        "access-road-leveling": {
          "title": "Access road leveling",
          "alt": "Grading and leveling an access road on a land plot"
        },
        "land-leveling-before-construction": {
          "title": "Leveling before construction",
          "alt": "Land leveling before house construction on Koh Samui"
        },
        "slope-shaping": {
          "title": "Slope shaping",
          "alt": "Shaping land slopes for water runoff"
        },
        "level-plot-ready-for-house": {
          "title": "Level plot for a house",
          "alt": "Leveled land ready for house or villa construction"
        }
      }
    }
  },
  "th": {
    "landLeveling": {
      "schema": {
        "name": "ปรับระดับและปรับพื้นที่บนเกาะสมุย",
        "serviceTypes": {
          "landLeveling": "ปรับระดับที่ดิน",
          "grading": "ปรับพื้นที่",
          "slopeShaping": "ทำสโลป",
          "siteGrading": "ปรับพื้นที่ก่อสร้าง",
          "terracing": "ทำขั้นพื้นที่"
        }
      },
      "seo": {
        "title": "ปรับระดับที่ดินบนเกาะสมุย — ปรับพื้นที่",
        "description": "ปรับระดับที่ดินบนเกาะสมุย ตัดดินส่วนสูง ถมพื้นที่ต่ำ ทำลานและความลาดเอียง ประเมินปริมาณดินและตกลงค่าใช้จ่ายก่อนเริ่มงาน",
        "keywords": "ปรับระดับที่ดิน สมุย, ปรับพื้นที่ สมุย, ปรับหน้าดิน สมุย, ทำสโลป สมุย, ปรับลาน สมุย"
      },
      "hero": {
        "title": "ปรับระดับที่ดินบนเกาะสมุย",
        "description": "ตัดเนิน ถมที่ต่ำ ยกระดับที่ดิน และทำขั้นบันไดบนพื้นที่ลาดชัน ทำตามระดับในแบบของคุณหรือเสนอระดับที่เหมาะสมให้"
      },
      "intro": "ที่ดินบนเกาะสมุยแทบไม่มีแปลงไหนเรียบ งานปรับระดับจึงเป็นการตัดสินใจว่าจะทำลานกี่ระดับและสูงเท่าไร คำถามหลักเรื่องราคาคือดินในแปลงพอหรือไม่ ถ้าดินที่ตัดจากด้านบนถมด้านล่างได้พอดี ก็ไม่ต้องจ่ายค่าดินถมจากข้างนอก",
      "tasks": {
        "title": "งานปรับระดับที่เราทำ",
        "t1": {
          "title": "ตัดเนินและกองดิน",
          "description": "ตัดเนิน กองดินเก่า และกองทราย นำดินไปถมส่วนที่ต่ำของแปลง ส่วนที่เหลือขนออก"
        },
        "t2": {
          "title": "ถมที่ต่ำ",
          "description": "ถมหลุมและแอ่งเป็นชั้นและเกลี่ยทีละชั้น ไม่ใช่เทดินทั้งหมดลงที่ต่ำเป็นกองเดียว"
        },
        "t3": {
          "title": "ยกระดับที่ดิน",
          "description": "ยกระดับทั้งแปลงด้วยดินถมเมื่อที่ดินต่ำกว่าถนนหรือแปลงข้างเคียงและกลายเป็นแอ่งน้ำหลังฝนตก"
        },
        "t4": {
          "title": "ขั้นบันไดบนเนิน",
          "description": "แบ่งพื้นที่ลาดชันเป็นลานหลายระดับพร้อมลาดคันดินระหว่างชั้น สำหรับตัวบ้าน ที่จอดรถ และสวน"
        },
        "t5": {
          "title": "เกลี่ยปรับหน้าดิน",
          "description": "หลังรถขุดทำงานหยาบเสร็จ เราใช้รถไถติดใบมีดเกลี่ยหน้าดินให้เรียบ พร้อมสำหรับวางผัง ปูหญ้า หรือลงหิน"
        },
        "t6": {
          "title": "ความลาดเอียงของผิวดิน",
          "description": "เราไม่ทำลานให้ราบสนิท แต่ให้ลาดเอียงเล็กน้อยจากตัวบ้านไปทางขอบที่ดิน เพื่อไม่ให้น้ำฝนขังบนผิวดิน"
        }
      },
      "included": {
        "title": "สิ่งที่ตกลงกันก่อนเริ่มงาน",
        "levels": {
          "title": "ระดับของลาน",
          "description": "กำหนดระดับโดยอ้างอิงถนน ทางเข้า และแปลงข้างเคียง หากมีแบบที่ระบุระดับไว้ เราทำตามแบบ"
        },
        "slope": {
          "title": "น้ำจะไหลไปทางไหน",
          "description": "ระดับใหม่ทำให้ทางน้ำเปลี่ยน เราตรวจว่าน้ำจะไม่ไหลเข้าบ้านหรือแปลงข้างเคียง หากต้องมีร่องและท่อ ถือเป็นงานระบายน้ำซึ่งคิดราคาแยก"
        },
        "material": {
          "title": "สมดุลดินตัดและดินถม",
          "description": "เราคำนวณว่าต้องตัดและถมเท่าไร และแจ้งจำนวนเที่ยวรถดินถมก่อนเริ่มงาน ไม่ใช่หลังทำเสร็จ"
        }
      },
      "seoBlock": {
        "title": "กำหนดระดับที่ดินอย่างไรให้เหมาะกับการใช้งาน",
        "p1": "เริ่มจากการใช้งานแต่ละโซน เช่น บ้าน ทางเข้า ที่จอดรถ หรือสวน แล้วกำหนดระดับเทียบกับถนน อาคารเดิม และพื้นที่รอบข้าง หากมีแบบระบุระดับ เราจะใช้ประกอบการประเมินและทำงาน",
        "p2": "พื้นที่ที่มีระดับต่างกันสามารถทำเป็นหลายลานและทางเชื่อมได้ ปริมาณตัดและถมขึ้นอยู่กับสภาพเดิมและระดับที่เลือก ที่ดินขนาดเท่ากันจึงอาจมีปริมาณงานต่างกันมาก",
        "p3": "กำหนดด้วยว่าจะย้ายดินที่ขุดไปไว้ไหนและใช้วัสดุอะไรถม ทางเข้าและพื้นที่ทำงานของเครื่องจักรมีผลต่อประเภทรถและจำนวนเที่ยว หากมีงานระบายน้ำ จะวางลำดับร่วมกับงานปรับระดับ"
      },
      "process": {
        "title": "ขั้นตอนการปรับระดับ",
        "p1": {
          "title": "ศึกษาพื้นที่",
          "description": "ดูรูป ทางเข้า และแบบที่มี พร้อมคุยเรื่องระดับที่ต่างกันและผลลัพธ์ที่ต้องการ หากจำเป็นจะนัดดูหน้างาน"
        },
        "p2": {
          "title": "ตกลงระดับและค่าใช้จ่าย",
          "description": "กำหนดจุดตัด จุดถม ระดับและความลาดเอียง พร้อมตกลงปริมาณงาน วัสดุ ระยะเวลา และเงื่อนไขชำระเงิน"
        },
        "p3": {
          "title": "ย้ายและเกลี่ยดิน",
          "description": "ใช้เครื่องจักรตัด ถม และปรับพื้นที่ พร้อมจัดขนวัสดุเข้าหรือออกหากรวมอยู่ในงาน"
        },
        "p4": {
          "title": "ตรวจสอบผลงาน",
          "description": "ตรวจสอบลาน ระดับ และความลาดเอียงตามงานที่กำหนด พร้อมคุยขั้นตอนถัดไปหากมีแผนทำต่อ"
        }
      },
      "pricing": {
        "title": "ปรับระดับที่ดินราคาเท่าไร",
        "text": "ราคาขึ้นอยู่กับขนาดพื้นที่ ความต่างระดับ ปริมาณและชนิดดินที่ต้องย้าย และทางเข้าเครื่องจักร ใบประเมินรวมค่าเครื่องจักร วัสดุถม และขนส่ง ราคาเครื่องจักรดูได้ในหน้าเครื่องจักรแต่ละคัน"
      },
      "cta": {
        "title": "บอกเราว่าต้องการปรับพื้นที่อย่างไร",
        "text": "ส่งโลเคชัน ขนาดพื้นที่โดยประมาณ รูปลักษณะพื้นที่และทางเข้า ระบุจุดที่ต้องการยกหรือลดระดับ หากมีแบบระบุความสูงให้แนบมาด้วย เราจะประเมินเบื้องต้นและแจ้งว่าต้องดูหน้างานหรือไม่"
      },
      "related": {
        "title": "งานอื่นสำหรับพื้นที่ของคุณ",
        "earthworks": {
          "title": "งานดิน",
          "description": "สำหรับหลายขั้นตอน เช่น เคลียร์พื้นที่ ขุด ถม และงานอื่นที่ต้องการให้ทีมเดียวประสานงาน"
        },
        "drainage": {
          "title": "ระบบระบายน้ำ",
          "description": "หากต้องใช้คู ร่อง หรือท่อเพื่อนำน้ำออก โดยวางแผนระดับดินและระบบระบายน้ำร่วมกัน"
        },
        "truck": {
          "title": "รถดั๊มและส่งดินถม",
          "description": "สำหรับขนวัสดุถมเข้า หรือขนดินส่วนเกินออก เราช่วยเลือกรถและประเมินค่าขนส่ง"
        }
      },
      "faq": {
        "title": "คำถามที่พบบ่อย",
        "q1": {
          "question": "ต้องปรับทั้งแปลงให้เป็นแนวราบทั้งหมดไหม?",
          "answer": "ไม่จำเป็น แต่ละโซนอาจต้องมีระดับและความลาดเอียงต่างกัน เราจะกำหนดตามการใช้งาน ทางเข้า และทิศทางน้ำไหล"
        },
        "q2": {
          "question": "ต้องเคลียร์ที่ดินก่อนหรือไม่?",
          "answer": "หากมีพืชรก ตอไม้ รากไม้ หรือเศษวัสดุในบริเวณทำงาน จะนำออกก่อนปรับพื้นที่ สามารถจองงานเคลียร์และปรับระดับพร้อมกัน โดยระบุขอบเขตและราคาแต่ละขั้นตอน"
        },
        "q3": {
          "question": "ต้องนำดินเข้ามาเพิ่มทุกครั้งไหม?",
          "answer": "ไม่เสมอไป หากดินเดิมเหมาะสมและมีเพียงพอ สามารถย้ายจากจุดสูงไปจุดต่ำได้ การขนเข้าหรือออกขึ้นอยู่กับระดับที่เลือก ปริมาณ และคุณสมบัติของวัสดุ"
        },
        "q4": {
          "question": "ทำสโลปให้น้ำฝนไหลได้ไหม?",
          "answer": "ได้ เราปรับความลาดเอียงของผิวดินได้ โดยกำหนดก่อนว่าน้ำจะไหลไปไหนและเชื่อมกับระบบระบายน้ำเดิมอย่างไร หากต้องขุดคูหรือวางท่อ จะคุยเป็นงานแยก"
        },
        "q5": {
          "question": "งานปรับระดับใช้เวลานานแค่ไหน?",
          "answer": "ที่ดินสำหรับบ้านหนึ่งหลังโดยทั่วไปใช้เวลาหนึ่งถึงสองวัน ลานสำหรับวิลล่าหลายหลังที่บ่อผุดเสร็จในไม่กี่วันด้วยทีมรถขุด รถดั๊ม และแทรกเตอร์ ทั้งที่ลูกค้าวางแผนจะเช่ารถขุดคันเดียวสองสัปดาห์ การใช้ทีมเครื่องจักรเร็วกว่าและค่าใช้จ่ายต่ำกว่า"
        },
        "q6": {
          "question": "ยกระดับที่ดินทั้งแปลงได้ไหม",
          "answer": "ได้ เราขนดินถมด้วยรถดั๊ม ถมเป็นชั้นและเกลี่ยให้เรียบ จำนวนเที่ยวคำนวณจากพื้นที่และความสูงที่ยก เช่น ที่ดินราว 500 ตร.ม. ที่ยกไม่มากใช้ประมาณ 20 เที่ยว"
        }
      },
      "photos": {
        "title": "ตัวอย่างงานปรับระดับ",
        "bulldozer-work": {
          "title": "ปรับพื้นที่",
          "alt": "งานปรับดินบนเกาะสมุย"
        },
        "leveling-construction-site": {
          "title": "ปรับระดับ",
          "alt": "ปรับระดับก่อนก่อสร้าง"
        },
        "access-road-leveling": {
          "title": "ปรับระดับถนนทางเข้า",
          "alt": "ปรับระดับถนนทางเข้าในพื้นที่"
        },
        "land-leveling-before-construction": {
          "title": "ปรับระดับก่อนก่อสร้าง",
          "alt": "ปรับระดับที่ดินก่อนสร้างบ้านบนเกาะสมุย"
        },
        "slope-shaping": {
          "title": "ทำสโลป",
          "alt": "ทำความลาดเอียงเพื่อให้น้ำไหล"
        },
        "level-plot-ready-for-house": {
          "title": "พื้นที่พร้อมสร้างบ้าน",
          "alt": "พื้นที่ที่ปรับระดับแล้วพร้อมสร้างบ้านหรือวิลล่า"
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
      imageSrc="/images/services/land-leveling/hero.webp"
      page="services/land-leveling"
    />

    <ServiceProof service="land-leveling" />

    <ServiceCase slug="bo-put-site-leveling" />

    <ServiceIntro :text="t('landLeveling.intro')" />

    <ServiceIncluded
      :title="t('landLeveling.tasks.title')"
      :items="tasksItems"
    />

    <ServiceIncluded
      :title="t('landLeveling.included.title')"
      tone="muted"
      :items="includedItems"
    />

    <ServiceProcess
      :title="t('landLeveling.process.title')"
      :items="processItems"
    />

    <ServiceMachines />

    <ServiceNote
      :title="t('landLeveling.pricing.title')"
      :description="t('landLeveling.pricing.text')"
      icon="i-lucide-calculator"
    />

    <CoreContacts
      compact
      page="services/land-leveling"
      location="content"
      :name="t('landLeveling.seo.title')"
    />

    <ServiceProjects
      service="land-leveling"
      :slugs="['hua-thanon-villa-site-clearance', 'bang-rak-waste-removal-and-fill', 'lipa-noi-house-demolition']"
    />

    <ProjectGallery
      class="py-14"
      :title="t('landLeveling.photos.title')"
      :items="photos"
    />

    <ServiceReview :index="0" />

    <CoreFAQ
      :title="t('landLeveling.faq.title')"
      :items="faqItems"
    />

    <ServiceSeoBlock
      :title="seoBlock.title"
      :paragraphs="seoBlock.paragraphs"
    />

    <ServiceRelated
      :title="t('landLeveling.related.title')"
      :items="relatedServices"
    />

    <CoreContacts
      page="services/land-leveling"
      location="bottom"
      :title="t('landLeveling.cta.title')"
      :description="t('landLeveling.cta.text')"
      :name="t('landLeveling.seo.title')"
    />

    <CoreFloatingContact
      page="services/land-leveling"
      :name="t('landLeveling.seo.title')"
    />
  </UPage>
</template>
