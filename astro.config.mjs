// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightQuiz from 'starlight-quiz';


const NETLIFY_PREVIEW_SITE = 'https://stics.netlify.app/';
const site = NETLIFY_PREVIEW_SITE;

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    starlight({
      title: 'stics',
      favicon: '/images/favicon.svg',
      expressiveCode: {
        // Primo tema = dark mode, secondo tema = light mode
        themes: ['github-dark', 'github-light'],
      },
      customCss: [
        './src/styles/custom.css', // Percorso del tuo file CSS globale
      ],
      plugins: [starlightQuiz(
        {
          quizDefaults: {
            confetti: false, // no confetti anywhere
          },
        }
      )],
      logo: {
        light: './src/assets/light-logo.svg',
        dark: './src/assets/dark-logo.svg',
        replacesTitle: true,
      },
      defaultLocale: 'root',
      locales: {
        // Italian docs in `src/content/docs/`
        root: {
          label: 'Italiano',
          lang: 'it',
        },
        // English docs in `src/content/docs/en/`
        en: {
          label: 'English',
          lang: 'en',
        },
      },
      social: [
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/carloscocco/' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/CaScoEdu/stics' },
      ],
      sidebar: [
        {
          slug: 'iniziamo',
          label: '🚀 Iniziamo',
          translations: {
            'en': '🚀 Get Started',
          },
        },
        {
          label: 'Appunti',
          collapsed: true,
          translations: {
            'en': '📝 Notes',
          },
          items: [
            {
              label: '🟠 Evoluzione Sistemi Informativi e Informatici',
              collapsed: true,
              translations: {
                en: '🟠 Information & Computing Systems Evolution',
              },
              items: [{ autogenerate: { directory: 'appunti/evoluzione-sistemi-informativi-informatici' } }],
            },
            {
              label: '🌐 Evoluzione Sistemi Distribuiti',
              collapsed: true,
              translations: {
                en: '🌐 Distributed Systems Evolution',
              },
              items: [{ autogenerate: { directory: 'appunti/evoluzione-sistemi-distribuiti' } }],
            },
            {
              label: '📊 UML',
              collapsed: true,
              items: [{ autogenerate: { directory: 'appunti/uml' } }],
            },
            {
              label: '🔀 Programmazione Concorrente',
              collapsed: true,
              translations: {
                en: '🔀 Concurrent Programming',
              },
              items: [{ autogenerate: { directory: 'appunti/programmazione-concorrente' } }],
            }
          ]
        },
        {
          label: 'Esercitazioni',
          collapsed: true,
          translations: {
            'en': 'Practical Labs',
          },
          items: [
            {
              label: '📊 Lab UML',
              translations: {
                'en': '📊 UML Lab',
              },
              collapsed: true,
              items: [{ autogenerate: { directory: 'esercitazioni/uml-lab' } }],
            },
            {
              label: '🟢 Lab Software Engineering',
              translations: {
                'en': '🟢 Software Engineering Lab',
              },
              collapsed: true,
              items: [{ autogenerate: { directory: 'esercitazioni/software-engineering' } }]
            },
            {
              label: '🔀 Lab Programmazione Concorrente',
              translations: {
                'en': '🔀 Concurrent Programming Lab',
              },
              collapsed: true,
              items: [
                {
                  slug: 'esercitazioni/programmazione-concorrente-lab/00-apertura',
                  label: '🔀 Apertura',
                  translations: {
                    'en': '🔀 Opening',
                  },
                },
                {
                  label: 'Prerequisiti di Java',
                  translations: {
                    'en': 'Java prerequistes',
                  },
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'esercitazioni/programmazione-concorrente-lab/00-java-base' } }]
                },
                {
                  label: 'Basi sui Thread',
                  translations: {
                    'en': 'Thread Basics',
                  },
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'esercitazioni/programmazione-concorrente-lab/01-thread-base' } }]
                },
                {
                  label: 'Competizione',
                  translations: {
                    'en': 'Contention',
                  },
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'esercitazioni/programmazione-concorrente-lab/02-competizione' } }]
                },


              ]
            },
            {
              label: '🌐 Lab Web',
              translations: {
                'en': '🌐 Web Lab',
              },
              collapsed: true,
              items: [
                {
                  label: 'Web base',
                  translations: {
                    'en': 'Web basics',
                  },
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'esercitazioni/web-lab-base' } }],
                },
                {
                  label: 'Web avanzato',
                  translations: {
                    'en': 'Advanced Web',
                  },
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'esercitazioni/web-lab' } }],
                },

              ],
            },

          ]
        },
        {
          label: 'Progetti',
          collapsed: true,
          translations: {
            'en': 'Practical Projects',
          },
          items: [
            {
              label: '📍Mappa Interattiva',
              collapsed: true,
              translations: {
                en: '📍Interactive Map',
              },
              items: [{ autogenerate: { directory: 'progetti/mappa-interattiva' } }],
            }
          ]
        },
      ],
      // Registra il componente personalizzato per il footer
      components: {
        ThemeSelect: './src/components/CustomThemeSelect.astro',
        Footer: './src/components/CustomFooter.astro'
      },
      credits: true,

    }),
  ],
});
