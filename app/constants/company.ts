export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/dz4xHqxPjzT3dko56';
export const GOOGLE_RATING = 5;
export const GOOGLE_REVIEWS_COUNT = 6;

// Shown as "60+ jobs in 2026": pace of work instead of company age
export const JOBS_YEAR = 2026;
export const JOBS_IN_YEAR = 60;

export type Review = {
  author: string;
  /** Original text as left on Google Maps; not translated */
  text: string;
  year: number;
};

export const REVIEWS: Review[] = [
  {
    author: 'Greta L.',
    text: 'From the moment I messaged to the completion, everything went smoothly. The communication, planning and executing the work was easy, clear and super fast.',
    year: 2026,
  },
  {
    author: 'Lost in Paradise',
    text: 'Great workers, fair price. Recommend.',
    year: 2026,
  },
  {
    author: 'Tatiana K.',
    text: 'The team arrived on time, carefully packed all my things, and nothing was damaged. They worked fast, politely and with a smile.',
    year: 2025,
  },
];
