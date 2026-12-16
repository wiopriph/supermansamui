import type { MaybeRefOrGetter } from 'vue';


const SITE_URL = 'https://supermansamui.com';
const PREFIXED_LOCALES = ['ru', 'th'];

/**
 * Meta tags of the link preview card. The card itself is drawn by
 * `npm run og` from the built page: it reads the photo from the `thumbnail` tag.
 */
export const useSharePreview = (photo: MaybeRefOrGetter<string>) => {
  const route = useRoute();

  return computed(() => {
    const segments = route.path.split('/').filter(Boolean);
    const locale = PREFIXED_LOCALES.includes(segments[0] ?? '') ? segments.shift() : 'en';
    const cardUrl = `${SITE_URL}/og/${locale}/${segments.join('/') || 'index'}.jpg`;
    const photoPath = toValue(photo);

    return [
      { property: 'og:image', content: cardUrl },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: cardUrl },
      { name: 'thumbnail', content: photoPath.startsWith('http') ? photoPath : `${SITE_URL}${photoPath}` },
    ];
  });
};
