import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const repoRoot = fileURLToPath(new URL('../..', import.meta.url))
const vueRendererEntry = resolve(repoRoot, 'packages/vue-renderer/src/index.ts')

const SITE_BASE = '/a2ui-vue'
const LOCALES = ['', 'en']
const SITE_URL = 'https://shawnwang15.github.io/a2ui-vue'
const DESCRIPTION_ZH =
  'a2ui-vue 是面向 Vue 3 的 A2UI 1.0 社区渲染器。Agent 用 JSON 描述界面，你的应用负责展示、交互，并把操作返回给 Agent。'
const DESCRIPTION_EN =
  'a2ui-vue is a community Vue 3 renderer for A2UI 1.0. Agents describe UI as JSON; your app renders it, handles interaction, and returns actions to the agent.'

/** Where an old address leads now. Paths are relative to a locale. */
const REDIRECTS: ReadonlyArray<readonly [from: string, to: string]> = [
  ['guide/introduction', 'v1/guide/getting-started'],
  ['guide/getting-started', 'v1/guide/getting-started'],
  ['guide/node-a2ui', 'v1/guide/getting-started'],
  ['guide/vue-renderer', 'v1/guide/interactions'],
  ['guide/components', 'v1/guide/customization'],
  ['guide/custom-components', 'v1/guide/customization'],
  ['guide/custom-components/action-button', 'v1/guide/customization'],
  ['guide/custom-components/text-field', 'v1/guide/customization'],
  ['guide/custom-theme', 'v1/guide/customization'],
  ['guide/custom-theme/surface-theme', 'v1/guide/customization'],
  ['guide/adapters', 'v1/guide/customization'],
  ['guide/theming', 'v1/guide/customization'],
  ['playground/', 'v1/guide/getting-started'],
  ['samples/overview', 'v1/examples/'],
  ['samples/component-gallery', 'v1/examples/'],
  ['samples/component-list', 'v1/examples/'],
  ['samples/contact-lookup', 'v1/examples/'],
  ['samples/contact-form', 'v1/examples/'],
  ['samples/restaurant-finder', 'v1/guide/connecting-agents'],
  ['v1/guide/messages', 'v1/guide/interactions'],
  ['v1/guide/components', 'v1/guide/customization'],
  ['v1/guide/adapters', 'v1/guide/customization'],
  ['v1/guide/theming', 'v1/guide/customization'],
  ['v1/samples/gallery', 'v1/examples/'],
  ['v1/samples/restaurant-finder', 'v1/guide/connecting-agents'],
  ['v1/samples/', 'v1/examples/'],
  ...['v0.8', 'v0.9'].flatMap((version) =>
    (
      [
        ['guide/introduction', 'v1/guide/getting-started'],
        ['guide/getting-started', 'v1/guide/getting-started'],
        ['guide/components', 'v1/guide/customization'],
        ['guide/vue-renderer', 'v1/guide/interactions'],
        ['guide/custom-components', 'v1/guide/customization'],
        ['guide/custom-theme', 'v1/guide/customization'],
        ['samples/overview', 'v1/examples/'],
        ['samples/component-gallery', 'v1/examples/'],
        ['samples/restaurant-finder', 'v1/guide/connecting-agents'],
      ] as const
    ).map(([from, to]) => [`${version}/${from}`, to] as const),
  ),
]

function htmlTarget(path: string): string {
  return path.endsWith('/') ? `${path}index.html` : `${path}.html`
}

function redirectTargets(locale: string): readonly { readonly from: string; readonly to: string }[] {
  const prefix = locale ? `${locale}/` : ''
  return REDIRECTS.map(([from, to]) => ({
    from: `${SITE_BASE}/${prefix}${from.replace(/\/$/, '')}`,
    to: `${SITE_BASE}/${prefix}${to}`,
  }))
}

function versionRedirectPlugin() {
  return {
    name: 'a2ui-version-redirect',
    configureServer(server: {
      middlewares: {
        use: (
          fn: (req: { url?: string }, res: { writeHead: Function; end: Function }, next: () => void) => void,
        ) => void
      }
    }) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url?.split('?')[0] ?? '').replace(/\.html$/, '').replace(/\/$/, '')
        for (const locale of LOCALES) {
          const target = redirectTargets(locale).find(({ from }) => url === from)
          if (target) {
            res.writeHead(302, { Location: htmlTarget(target.to) })
            res.end()
            return
          }
        }
        next()
      })
    },
  }
}

const zhGuide = [
  {
    text: '指南',
    items: [
      { text: '快速上手', link: '/v1/guide/getting-started' },
      { text: '数据与交互', link: '/v1/guide/interactions' },
      { text: '连接 Agent', link: '/v1/guide/connecting-agents' },
      { text: '定制组件与主题', link: '/v1/guide/customization' },
    ],
  },
]

const enGuide = [
  {
    text: 'Guide',
    items: [
      { text: 'Getting started', link: '/en/v1/guide/getting-started' },
      { text: 'Data and actions', link: '/en/v1/guide/interactions' },
      { text: 'Connecting an agent', link: '/en/v1/guide/connecting-agents' },
      { text: 'Customizing the UI', link: '/en/v1/guide/customization' },
    ],
  },
]

export default defineConfig({
  title: 'a2ui-vue',
  base: `${SITE_BASE}/`,
  description: DESCRIPTION_ZH,
  lastUpdated: false,
  appearance: true,
  cleanUrls: false,
  srcExclude: ['v0.8/**', 'v0.9/**', 'playground/**', 'en/v0.8/**', 'en/v0.9/**', 'en/playground/**'],
  sitemap: {
    hostname: 'https://shawnwang15.github.io',
    transformItems(items) {
      return items.map((item) => {
        const withBase = (url: string) => {
          const path = url.replace(/^https?:\/\/[^/]+/, '')
          if (path.startsWith('/a2ui-vue')) {
            return `https://shawnwang15.github.io${path}`
          }
          return `https://shawnwang15.github.io/a2ui-vue${path.startsWith('/') ? path : `/${path}`}`
        }
        return {
          ...item,
          url: withBase(item.url),
          links: item.links?.map((link) => ({ ...link, url: withBase(link.url) })),
        }
      })
    },
  },
  vite: {
    plugins: [versionRedirectPlugin()],
    resolve: {
      alias: {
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
  } as never,
  transformPageData(pageData) {
    const relative = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html')
    const canonical = `${SITE_URL}/${relative}`
    const isEn = pageData.relativePath.startsWith('en/')
    const zhRelative = isEn ? pageData.relativePath.slice(3) : pageData.relativePath
    const enRelative = isEn ? pageData.relativePath : `en/${pageData.relativePath}`
    const zhHref = `${SITE_URL}/${zhRelative.replace(/index\.md$/, '').replace(/\.md$/, '.html')}`
    const enHref = `${SITE_URL}/${enRelative.replace(/index\.md$/, '').replace(/\.md$/, '.html')}`
    const title = pageData.title
      ? `${pageData.title} | a2ui-vue`
      : isEn
        ? 'a2ui-vue: Vue 3 renderer for A2UI 1.0'
        : 'a2ui-vue：A2UI 1.0 的 Vue 3 渲染器'
    const description =
      (pageData.frontmatter.description as string | undefined) ||
      pageData.description ||
      (isEn ? DESCRIPTION_EN : DESCRIPTION_ZH)

    pageData.frontmatter.head ??= []
    ;(pageData.frontmatter.head as unknown[]).push(
      ['link', { rel: 'canonical', href: canonical }],
      ['link', { rel: 'alternate', hreflang: 'zh-CN', href: zhHref }],
      ['link', { rel: 'alternate', hreflang: 'en-US', href: enHref }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: zhHref }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:locale', content: isEn ? 'en_US' : 'zh_CN' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    )
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${SITE_BASE}/logo.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'a2ui-vue' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'theme-color', content: '#08745C' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
  ],
  locales: {
    root: {
      label: '中文',
      lang: 'zh-CN',
      description: DESCRIPTION_ZH,
      themeConfig: {
        nav: [
          { text: '指南', link: '/v1/guide/getting-started', activeMatch: '/v1/guide/' },
          { text: '示例', link: '/v1/examples/', activeMatch: '/v1/examples/' },
          { text: 'API', link: '/v1/api/', activeMatch: '/v1/api/' },
        ],
        sidebar: {
          '/v1/guide/': zhGuide,
          '/v1/api/': zhGuide,
        },
        editLink: {
          pattern: 'https://github.com/shawnwang15/a2ui-vue/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页',
        },
        docFooter: { prev: '上一页', next: '下一页' },
        outline: { label: '本页目录' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '外观',
        langMenuLabel: '语言',
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: DESCRIPTION_EN,
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/en/v1/guide/getting-started', activeMatch: '/en/v1/guide/' },
          { text: 'Examples', link: '/en/v1/examples/', activeMatch: '/en/v1/examples/' },
          { text: 'API', link: '/en/v1/api/', activeMatch: '/en/v1/api/' },
        ],
        sidebar: {
          '/en/v1/guide/': enGuide,
          '/en/v1/api/': enGuide,
        },
        editLink: {
          pattern: 'https://github.com/shawnwang15/a2ui-vue/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        docFooter: { prev: 'Previous', next: 'Next' },
        outline: { label: 'On this page' },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        langMenuLabel: 'Language',
      },
    },
  },
  themeConfig: {
    logo: { src: '/logo.svg', width: 28, height: 28 },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详情',
                resetButtonTitle: '清空搜索',
                backButtonTitle: '返回',
                noResultsText: '没有匹配的内容',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/shawnwang15/a2ui-vue' }],
  },
  buildEnd(siteConfig) {
    for (const locale of LOCALES) {
      for (const { from, to } of redirectTargets(locale)) {
        const target = htmlTarget(to)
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
