export default defineAppConfig({
  ui: {
    colors: {
      primary: 'red',
      secondary: 'neutral',
      neutral: 'zinc',
    },

    button: {
      compoundVariants: [
        // Nuxt UI puts inverted (dark) text on solid buttons; on brand red it must stay white
        { color: 'primary', variant: 'solid', class: 'text-white' },
      ],
    },
  },
});
