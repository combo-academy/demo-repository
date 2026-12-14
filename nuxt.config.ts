export default defineNuxtConfig({
  ssr: false,
  nitro: {
    preset: 'static',
    compressPublicAssets: true,
    static: {
      routeRules: {
        '/**': {
          isr: false,
          ssr: false
        }
      }
    }
  },
  vite: {
    css: ['~/src/input.css'],
    build: {
      minify: 'esbuild',
      target: 'es2022'
    }
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
        { href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap', rel: 'stylesheet' }
      ]
    }
  }
})