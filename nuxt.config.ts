export default defineNuxtConfig({
  // Tắt Nuxt DevTools
  devtools: {
    enabled: false,
  },

  // Khai báo module
  modules: ['@pinia/nuxt'],

  // Cấu hình Pinia
  pinia: {
    autoImports: [
      'defineStore',
      ['defineStore', 'definePiniaStore'],
    ],
  },

  // Cấu hình thẻ <head>
  app: {
    head: {
      title: 'Sandbox Clone',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap',
        },
        // Bootstrap CSS
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css',
        },
        // Font Awesome
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        },
        // Swiper CSS
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
        },
      ],
      script: [
        // Bootstrap JS Bundle (có cả Popper)
        {
          src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js',
          body: true,
          defer: true,
        },
        // Swiper JS
        {
          src: 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
          body: true,
          defer: true,
        },
      ],
    },
  },

  // Cấu hình plugin Supabase
  plugins: [
    '~/plugins/supabase.client.ts',
  ],
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL || '',
      supabaseKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || '',
    },
  },
});