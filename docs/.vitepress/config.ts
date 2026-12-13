import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { demoblockPlugin, demoblockVitePlugin } from 'vitepress-theme-demoblock'

const repoRoot = fileURLToPath(new URL('../..', import.meta.url))
const vueRendererEntry = resolve(repoRoot, 'packages/vue-renderer/src/index.ts')

const SITE_BASE = '/a2ui-vue'
const LOCALES = ['', 'en']

/** Where a page of the 0.8 and 0.9 docs leads now. Paths are relative to a locale. */
const MOVED: ReadonlyArray<readonly [from: string, to: string]> = [
  ['guide/introduction', 'v1/guide/getting-started'],
  ['guide/getting-started', 'v1/guide/getting-started'],
  ['guide/node-a2ui', 'v1/guide/getting-started'],
  ['guide/vue-renderer', 'v1/guide/messages'],
  ['guide/components', 'v1/guide/components'],
  ['guide/custom-components', 'v1/guide/components'],
  ['guide/custom-components/action-button', 'v1/guide/components'],
  ['guide/custom-components/text-field', 'v1/guide/components'],
  ['guide/custom-theme', 'v1/guide/components'],
  ['guide/custom-theme/surface-theme', 'v1/guide/components'],
  ['playground/', 'v1/guide/getting-started'],
  ['samples/overview', 'v1/samples/restaurant-finder'],
  ['samples/component-gallery', 'v1/samples/gallery'],
  ['samples/component-list', 'v1/samples/gallery'],
  ['samples/contact-lookup', 'v1/samples/restaurant-finder'],
  ['samples/contact-form', 'v1/samples/restaurant-finder'],
  ['samples/restaurant-finder', 'v1/samples/restaurant-finder'],
]

const VERSIONED = ['v0.8', 'v0.9'].flatMap((version) =>
  (
    [
      ['guide/introduction', 'v1/guide/getting-started'],
      ['guide/getting-started', 'v1/guide/getting-started'],
      ['guide/components', 'v1/guide/components'],
      ['guide/vue-renderer', 'v1/guide/messages'],
      ['guide/custom-components', 'v1/guide/components'],
      ['guide/custom-theme', 'v1/guide/components'],
      ['samples/overview', 'v1/samples/restaurant-finder'],
      ['samples/component-gallery', 'v1/samples/gallery'],
      ['samples/restaurant-finder', 'v1/samples/restaurant-finder'],
    ] as const
  ).map(([from, to]) => [`${version}/${from}`, to] as const),
)

const REDIRECTS = [...MOVED, ...VERSIONED]

/** Every address a redirect covers, under one locale. */
function redirectTargets(locale: string): readonly { readonly from: string; readonly to: string }[] {
  const prefix = locale ? `${locale}/` : ''
  return REDIRECTS.map(([from, to]) => ({
    from: `${SITE_BASE}/${prefix}${from.replace(/\/$/, '')}`,
    to: `${SITE_BASE}/${prefix}${to}`,
  }))
}

// Leads the old addresses to their pages, in the dev server and in the static build.
function versionRedirectPlugin() {
  return {
    name: 'a2ui-version-redirect',
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        const url = (req.url?.split('?')[0] ?? '').replace(/\.html$/, '').replace(/\/$/, '')
        for (const locale of LOCALES) {
          const target = redirectTargets(locale).find(({ from }) => url === from)
          if (target) {
            res.writeHead(302, { Location: `${target.to}.html` })
            res.end()
            return
          }
        }
        next()
      })
    },
  }
}

const viteConfig = {
  plugins: [demoblockVitePlugin(), versionRedirectPlugin()],
  resolve: {
    alias: {
      // The docs run the renderer from source, so embedded demos match the library.
      'a2ui-vue': vueRendererEntry,
    },
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag: string) => tag.startsWith('a2ui-'),
      },
    },
  },
}

const SITE_HOSTNAME = 'https://github.com/shawnwang15'
const SITE_URL = `${SITE_HOSTNAME}${SITE_BASE}`
const OG_IMAGE = `${SITE_URL}/og-image.png`
const DESCRIPTION =
  'A Vue 3 renderer for the A2UI 1.0 (Agent-to-UI) protocol, built on the official @a2ui/web_core. Agents describe a UI as JSON; a2ui-vue renders it inside a Vue application.'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: 'a2ui-vue',
      url: SITE_URL,
      description: DESCRIPTION,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      programmingLanguage: ['JavaScript', 'TypeScript', 'Vue'],
      license: 'https://opensource.org/licenses/MIT',
      codeRepository: 'https://github.com/shawnwang15/a2ui-vue',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      keywords: [
        'a2ui',
        'agent-to-ui',
        'vue3',
        'vue renderer',
        'AI agent',
        'AI UI',
        'A2UI protocol',
        'generative UI',
        'agentic UI',
        'vue component',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'a2ui-vue',
      inLanguage: ['zh-CN', 'en-US'],
      about: { '@id': `${SITE_URL}/#software` },
    },
  ],
}

const zhGuide = [
  {
    text: '开始',
    items: [{ text: '快速上手', link: '/v1/guide/getting-started' }],
  },
  {
    text: '渲染器',
    items: [
      { text: '消息与 Surface', link: '/v1/guide/messages' },
      { text: '组件、Catalog 与主题', link: '/v1/guide/components' },
      { text: '从 0.9 迁移', link: '/v1/guide/migration' },
    ],
  },
]

const enGuide = [
  {
    text: 'Getting started',
    items: [{ text: 'Getting started', link: '/en/v1/guide/getting-started' }],
  },
  {
    text: 'Renderer',
    items: [
      { text: 'Messages and surfaces', link: '/en/v1/guide/messages' },
      { text: 'Components, catalogs and theming', link: '/en/v1/guide/components' },
      { text: 'Migrating from 0.9', link: '/en/v1/guide/migration' },
    ],
  },
]

export default defineConfig({
  title: 'a2ui-vue',
  base: `${SITE_BASE}/`,
  description: DESCRIPTION,
  lastUpdated: true,
  appearance: false,
  // The 0.8 and 0.9 pages are kept only until they are removed from the repository.
  srcExclude: [
    'v0.8/**',
    'v0.9/**',
    'playground/**',
    'en/v0.8/**',
    'en/v0.9/**',
    'en/playground/**',
  ],
  markdown: {
    config(md) {
      md.use(demoblockPlugin)
    },
  },
  sitemap: {
    hostname: SITE_URL,
  },

  vite: viteConfig as never,

  transformPageData(pageData) {
    const path = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html')
    const canonical = `${SITE_URL}/${path}`

    const title = pageData.title ? `${pageData.title} | a2ui-vue` : 'a2ui-vue: Vue 3 Renderer for A2UI 1.0'
    const description = (pageData.frontmatter.description as string | undefined) || pageData.description || DESCRIPTION

    pageData.frontmatter.head ??= []
    ;(pageData.frontmatter.head as unknown[]).push(
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    )
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${SITE_BASE}/logo.svg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@100..900&display=swap',
        rel: 'stylesheet',
      },
    ],
    // Open Graph
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'a2ui-vue' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:locale:alternate', content: 'en_US' }],
    // Twitter / X Card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ['meta', { name: 'twitter:site', content: '@a2ui_vue' }],
    // Additional SEO
    ['meta', { name: 'theme-color', content: '#646cff' }],
    ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
    // JSON-LD Structured Data
    ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)],
    ['script', { defer: '', src: 'https://events.vercount.one/js' }],
  ],

  locales: {
    root: {
      label: '中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '指南', link: '/v1/guide/getting-started', activeMatch: '/v1/guide/' },
          { text: '示例', link: '/v1/samples/restaurant-finder', activeMatch: '/v1/samples/' },
          { text: 'GitHub', link: 'https://github.com/shawnwang15/a2ui-vue' },
        ],
        sidebar: {
          '/v1/guide/': zhGuide,
          '/v1/samples/': [
            {
              text: '示例',
              items: [
                { text: '组件画廊', link: '/v1/samples/gallery' },
                { text: '餐厅查找', link: '/v1/samples/restaurant-finder' },
              ],
            },
          ],
        },
        editLink: {
          pattern: 'https://github.com/shawnwang15/a2ui-vue/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页',
        },
        docFooter: {
          prev: '上一页',
          next: '下一页',
        },
        outline: {
          label: '页面导航',
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/en/v1/guide/getting-started', activeMatch: '/en/v1/guide/' },
          { text: 'Samples', link: '/en/v1/samples/restaurant-finder', activeMatch: '/en/v1/samples/' },
          { text: 'GitHub', link: 'https://github.com/shawnwang15/a2ui-vue' },
        ],
        sidebar: {
          '/en/v1/guide/': enGuide,
          '/en/v1/samples/': [
            {
              text: 'Samples',
              items: [
                { text: 'Component gallery', link: '/en/v1/samples/gallery' },
                { text: 'Restaurant finder', link: '/en/v1/samples/restaurant-finder' },
              ],
            },
          ],
        },
        editLink: {
          pattern: 'https://github.com/shawnwang15/a2ui-vue/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next',
        },
        outline: {
          label: 'On this page',
        },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light mode',
        darkModeSwitchTitle: 'Switch to dark mode',
      },
    },
  },

  themeConfig: {
    logo: { src: `${SITE_BASE}/logo.svg`, width: 28, height: 28 },

    socialLinks: [{ icon: 'github', link: 'https://github.com/shawnwang15/a2ui-vue' }],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Community Contributors',
    },
  },

  buildEnd(siteConfig) {
    // The static build has no server to redirect with, so each old address gets a page of its own.
    for (const locale of LOCALES) {
      for (const { from, to } of redirectTargets(locale)) {
        const target = `${to}.html`
        const outFile = resolve(siteConfig.outDir, `${from.slice(SITE_BASE.length + 1)}.html`)
        const directory = resolve(outFile, '..')
        if (!existsSync(directory)) {
          mkdirSync(directory, { recursive: true })
        }
        writeFileSync(
          outFile,
          [
            '<!DOCTYPE html>',
            '<html lang="en">',
            '<head>',
            '  <meta charset="utf-8">',
            `  <meta http-equiv="refresh" content="0;url=${target}">`,
            `  <link rel="canonical" href="${target}">`,
            '</head>',
            '<body>',
            `  <p>Moved to <a href="${target}">${target}</a>.</p>`,
            '</body>',
            '</html>',
          ].join('\n'),
        )
      }
    }
  },
})
