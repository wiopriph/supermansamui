import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { H3Event } from 'h3';
import { JOBS_IN_YEAR, JOBS_YEAR, GOOGLE_MAPS_URL } from '../../app/constants/company';
import { CONTACT_PHONE, SOCIALS_FACEBOOK, SOCIALS_LINE, SOCIALS_WHATSAPP } from '../../app/constants/contacts';
import { PRICING } from '../../app/constants/pricing';
import { SERVICE_LABELS, type ServiceKey } from '../../app/constants/services';
import { getListedEquipment, type Equipment } from '../../app/data/equipment';


const BASE_URL = 'https://supermansamui.com';

const SERVICES: { key: ServiceKey; title: string; description: string }[] = [
  {
    key: 'excavator',
    title: 'Excavator rental with operator',
    description: 'Excavation, trenching, loading and demolition. Hourly or full-shift rental, operator included.',
  },
  {
    key: 'truck',
    title: 'Dump trucks and hauling',
    description: 'Soil and construction waste removal, sand, gravel and fill delivery, equipment transport. Priced per trip, per hour or per job.',
  },
  {
    key: 'earthworks',
    title: 'Earthworks',
    description: 'Excavation, trenching, backfilling and grading, as a single task or a full scope of work.',
  },
  {
    key: 'land-clearing',
    title: 'Land clearing',
    description: 'Tree and stump removal, vegetation clearing and debris cleanup.',
  },
  {
    key: 'land-leveling',
    title: 'Land leveling and grading',
    description: 'Cutting high spots, filling low areas, shaping platforms and slopes.',
  },
  {
    key: 'drainage',
    title: 'Land drainage',
    description: 'Runoff channels, trenches, pipe installation and slope adjustments.',
  },
  {
    key: 'site-preparation',
    title: 'Construction site preparation',
    description: 'Access, work areas and the earthworks a house or villa project needs before building starts.',
  },
];

const CATEGORY_TITLES: Record<Equipment['category'], string> = {
  excavator: 'Excavators',
  truck: 'Trucks',
  tractor: 'Tractor',
};

type ProjectEntry = {
  title: string;
  slug: string;
  date: string;
  location: string;
  service: ServiceKey;
  summary: string;
  equipment?: string[];
};


function formatBaht(amount: number): string {
  return `${amount.toLocaleString('en-US')} THB`;
}

function formatPrices(machine: Equipment): string {
  const { hour, trip, shift } = machine.prices;

  return [
    hour ? `${formatBaht(hour)} per hour` : '',
    trip ? `${formatBaht(trip)} per trip` : '',
    shift ? `${formatBaht(shift)} per shift` : '',
  ].filter(Boolean).join(', ');
}

function formatSpecName(key: string): string {
  const words = key.replace(/([A-Z])/g, ' $1').toLowerCase();

  return key === 'gvw' || key === 'pto' ? key.toUpperCase() : words.charAt(0).toUpperCase() + words.slice(1);
}

function phoneInternational(): string {
  return `+66 ${CONTACT_PHONE.slice(1, 3)} ${CONTACT_PHONE.slice(3, 6)} ${CONTACT_PHONE.slice(6)}`;
}

// Project files are named after their slug
async function readProjectBody(slug: string): Promise<string> {
  const source = await readFile(resolve(process.cwd(), 'content/projects/en', `${slug}.md`), 'utf8');

  return source.replace(/^---[\s\S]*?\n---\s*/, '').trim();
}

function intro(): string[] {
  const { excavator, excavatorFreeFromHours } = PRICING.delivery;

  return [
    '# Superman Samui',
    '',
    '> Earthworks contractor and heavy equipment rental on Koh Samui, Thailand: excavators with operators, dump trucks, land clearing, leveling, drainage and construction site preparation.',
    '',
    `Superman Samui is a local company based on Koh Samui (Surat Thani province, Thailand). It owns its machinery and runs it with its own operators - ${JOBS_IN_YEAR}+ jobs completed in ${JOBS_YEAR}. It works across the whole island for private owners, villa builders and contractors.`,
    '',
    'Key facts:',
    '',
    '- Service area: all of Koh Samui',
    '- Machinery is hired with an operator; prices are in Thai baht (THB)',
    `- Excavator delivery is free for bookings of ${excavatorFreeFromHours} hours or more, otherwise ${formatBaht(excavator)}`,
    `- Trucks are hired per trip or per hour; hourly bookings start at ${PRICING.truckMinHours} hours`,
    '- Scope and cost are agreed before work starts; quotes are free',
    '- Site languages: English (default), Russian (/ru), Thai (/th)',
    '',
    '## Contact',
    '',
    `- Phone: ${phoneInternational()}`,
    `- WhatsApp: ${SOCIALS_WHATSAPP}`,
    `- LINE: ${SOCIALS_LINE}`,
    `- Facebook: ${SOCIALS_FACEBOOK}`,
    `- Google Maps: ${GOOGLE_MAPS_URL}`,
    '',
  ];
}

function servicesSection(): string[] {
  return [
    '## Services',
    '',
    ...SERVICES.map(service => `- [${service.title}](${BASE_URL}/services/${service.key}): ${service.description}`),
    '',
  ];
}

async function queryProjects(event: H3Event): Promise<ProjectEntry[]> {
  const projects = await queryCollection(event, 'projects_en')
    .order('date', 'DESC')
    .all();

  return projects as unknown as ProjectEntry[];
}

export async function buildLlmsIndex(event: H3Event): Promise<string> {
  const machines = getListedEquipment();
  const projects = await queryProjects(event);

  return [
    ...intro(),
    ...servicesSection(),
    '## Equipment and prices',
    '',
    `- [Equipment catalogue](${BASE_URL}/equipment): all machines with specifications and rates`,
    ...machines.map(machine => `- [${machine.name}](${BASE_URL}/equipment/${machine.id}): ${machine.i18n.en.type}. ${formatPrices(machine)}`),
    '',
    '## Completed projects',
    '',
    `- [All projects](${BASE_URL}/projects): portfolio of completed jobs with photos`,
    ...projects.map(project => `- [${project.title}](${BASE_URL}/projects/${project.slug}): ${project.summary}`),
    '',
    '## Optional',
    '',
    `- [Full text for language models](${BASE_URL}/llms-full.txt): machine specifications and complete project write-ups in one file`,
    `- [Russian version](${BASE_URL}/ru)`,
    `- [Thai version](${BASE_URL}/th)`,
    `- [Sitemap](${BASE_URL}/sitemap_index.xml)`,
    '',
  ].join('\n');
}

export async function buildLlmsFull(event: H3Event): Promise<string> {
  const machines = getListedEquipment();
  const projects = await queryProjects(event);
  const lines = [...intro(), ...servicesSection(), '## Equipment and prices', ''];

  for (const category of Object.keys(CATEGORY_TITLES) as Equipment['category'][]) {
    lines.push(`### ${CATEGORY_TITLES[category]}`, '');

    for (const machine of machines.filter(item => item.category === category)) {
      const locale = machine.i18n.en;

      lines.push(
        `#### ${machine.name}`,
        '',
        `URL: ${BASE_URL}/equipment/${machine.id}`,
        `Type: ${locale.type}`,
        `Price: ${formatPrices(machine)}`,
        '',
        locale.description,
        '',
        ...Object.entries(machine.specs).map(([key, value]) => `- ${formatSpecName(key)}: ${value}`),
        ...locale.features.map(feature => `- ${feature}`),
        '',
      );
    }
  }

  lines.push('## Completed projects', '');

  for (const project of projects) {
    const body = await readProjectBody(project.slug);

    lines.push(
      `### ${project.title}`,
      '',
      `URL: ${BASE_URL}/projects/${project.slug}`,
      `Date: ${String(project.date).slice(0, 10)}`,
      `Location: ${project.location}`,
      `Service: ${SERVICE_LABELS.en[project.service]}`,
      '',
      // Project headings start at h2; shift them under the project's own h3
      body.replace(/^(#{2,4}) /gm, '##$1 '),
      '',
    );
  }

  return lines.join('\n');
}
