// Draws the link preview cards (1200x630) for every page of the built site.
// Run after `npm run generate`: titles and photos are read from .output/public.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const SITE_URL = 'https://supermansamui.com';
const BUILD_DIR = '.output/public';
const CARDS_DIR = 'public/og';
const PREFIXED_LOCALES = ['ru', 'th'];
const TITLE_FONT_SIZES = { max: 78, min: 38, step: 2 };

const EYEBROWS = {
  home: {
    en: 'Koh Samui · Earthworks',
    ru: 'Самуи · Земляные работы',
    th: 'เกาะสมุย · งานดิน',
  },
  service: {
    en: 'Service · Koh Samui',
    ru: 'Услуга · Самуи',
    th: 'บริการ · เกาะสมุย',
  },
  fleet: {
    en: 'Equipment and rates',
    ru: 'Техника и цены',
    th: 'เครื่องจักรและราคา',
  },
  machine: {
    en: 'Our fleet · Koh Samui',
    ru: 'Наша техника · Самуи',
    th: 'เครื่องจักรของเรา · สมุย',
  },
  portfolio: {
    en: 'Portfolio · Koh Samui',
    ru: 'Портфолио · Самуи',
    th: 'ผลงาน · เกาะสมุย',
  },
  project: {
    en: 'Completed project',
    ru: 'Выполненный объект',
    th: 'ผลงานของเรา',
  },
};

const decodeEntities = text => text
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#x27;|&#39;/g, '\'')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ');

const readMeta = (html, key) => {
  const match = html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`));

  return match ? decodeEntities(match[1]) : '';
};

const readHeading = (html) => {
  const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);

  return match ? decodeEntities(match[1].replace(/<!--[\s\S]*?-->|<[^>]+>/g, '')).trim() : '';
};

const sectionOf = (segments) => {
  const [section, slug] = segments;

  if (!section) {
    return 'home';
  }

  if (section === 'services') {
    return 'service';
  }

  if (section === 'equipment') {
    return slug ? 'machine' : 'fleet';
  }

  if (section === 'projects') {
    return slug ? 'project' : 'portfolio';
  }

  return 'home';
};

const listPagePaths = () => {
  const sitemapDir = join(BUILD_DIR, '__sitemap__');
  const paths = new Set();

  for (const file of readdirSync(sitemapDir)) {
    const xml = readFileSync(join(sitemapDir, file), 'utf8');

    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      paths.add(match[1].replace(SITE_URL, '').replace(/\/$/, ''));
    }
  }

  return [...paths].sort();
};

const describePage = (pagePath) => {
  const html = readFileSync(join(BUILD_DIR, pagePath ? `${pagePath}.html` : 'index.html'), 'utf8');
  const segments = pagePath.split('/').filter(Boolean);
  const locale = PREFIXED_LOCALES.includes(segments[0]) ? segments.shift() : 'en';
  const section = sectionOf(segments);
  const photo = readMeta(html, 'thumbnail').replace(SITE_URL, '');
  const seoTitle = readMeta(html, 'og:title');

  return {
    pagePath: pagePath || '/',
    locale,
    file: join(locale, `${segments.join('/') || 'index'}.jpg`),
    eyebrow: EYEBROWS[section][locale],
    title: readHeading(html) || seoTitle,
    // A machine page is titled "Model - type": the type explains the model name
    subtitle: section === 'machine' ? seoTitle.split(' - ').slice(1).join(' - ') : '',
    photo: photo ? pathToFileURL(resolve('public', `.${photo}`)).href : '',
  };
};

const fillCard = async ({ card, fontSizes }) => {
  document.documentElement.lang = card.locale;
  document.querySelector('.eyebrow').textContent = card.eyebrow;
  document.querySelector('.subtitle').textContent = card.subtitle;

  const title = document.querySelector('.title');
  const textBox = document.querySelector('.text');

  title.textContent = card.title;
  // Fonts load only once the text needs them; fitting before that measures the fallback font
  await document.fonts.ready;

  let fontSize = fontSizes.max;

  title.style.fontSize = `${fontSize}px`;

  while (fontSize > fontSizes.min && (textBox.scrollHeight > textBox.clientHeight || title.scrollWidth > title.clientWidth)) {
    fontSize -= fontSizes.step;
    title.style.fontSize = `${fontSize}px`;
  }

  const photo = document.querySelector('.photo');

  photo.src = card.photo;
  await photo.decode();

  return textBox.scrollHeight <= textBox.clientHeight && title.scrollWidth <= title.clientWidth;
};

if (!existsSync(join(BUILD_DIR, '__sitemap__'))) {
  console.error(`✗ ${BUILD_DIR} not found - run \`npm run generate\` first`);
  process.exit(1);
}

const filter = process.argv[2] ?? '';
const cards = listPagePaths().map(describePage).filter(card => card.pagePath.includes(filter));
const skipped = cards.filter(card => !card.photo || !card.title);

for (const card of skipped) {
  console.warn(`! no photo or title, skipped: ${card.pagePath}`);
}

if (!filter) {
  rmSync(CARDS_DIR, { recursive: true, force: true });
}

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const template = pathToFileURL(resolve('scripts/og/card.html')).href;

for (const card of cards.filter(item => !skipped.includes(item))) {
  const target = join(CARDS_DIR, card.file);

  mkdirSync(dirname(target), { recursive: true });
  await page.goto(template);
  const isFitted = await page.evaluate(fillCard, { card, fontSizes: TITLE_FONT_SIZES });

  if (!isFitted) {
    console.warn(`! title does not fit, shorten the heading: ${card.pagePath}`);
  }

  await page.screenshot({ path: target, type: 'jpeg', quality: 86 });
}

await browser.close();

// The current build gets the cards too, so it can be deployed as is
cpSync(CARDS_DIR, join(BUILD_DIR, 'og'), { recursive: true });

console.log(`✓ ${cards.length - skipped.length} preview cards in ${CARDS_DIR}`);

if (skipped.length) {
  process.exit(1);
}
