<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useDocsLocale } from '../composables/locale'
import MessageFlow from './MessageFlow.vue'
import '../home.css'

const HomeExperience = defineAsyncComponent(() => import('./HomeExperience.vue'))
const { copy, href, locale } = useDocsLocale()
const zh = computed(() => locale.value === 'zh')
const links = computed(() => [
  [copy.value.homeStart, copy.value.homeStartLead, '/v1/guide/getting-started', 'east'],
  [copy.value.homeExamples, copy.value.homeExamplesLead, '/v1/examples/', 'east'],
  [copy.value.homeCustomize, copy.value.homeCustomizeLead, '/v1/guide/customization', 'east'],
])
</script>

<template>
  <main class="docs-home">
    <section class="hero">
      <svg class="contours" viewBox="0 0 1440 650" preserveAspectRatio="none" aria-hidden="true">
        <g v-for="side in [0, 1]" :key="side" :transform="side ? 'translate(1440 70) scale(-1 1)' : ''">
          <path
            v-for="n in 21"
            :key="n"
            :d="`M-5 ${95 + n * 14} C145 ${80 + n * 16} 153 ${320 + n * 2} 312 ${302 + n * 6} S520 550 630 570`"
          />
        </g>
      </svg>
      <div class="hero-copy">
        <div class="eyebrow">
          A2UI 1.0
          <span>/</span>
          VUE 3.5+
        </div>
        <h1 v-if="zh">
          把 Agent 的界面意图
          <em>交给 Vue 原生渲染</em>
        </h1>
        <h1 v-else>
          Render agent UI intent
          <em>natively in Vue</em>
        </h1>
        <p>
          {{
            zh
              ? '在纯文本问答之外，让 Agent 用受控的组件响应多步操作；a2ui-vue 在你的应用内完成原生渲染，并把用户的每次交互交还给 Agent。'
              : 'Go beyond plain-text chat with approved components for multi-step flows. a2ui-vue renders them natively in your app and returns every interaction to the agent.'
          }}
        </p>
        <div class="hero-actions">
          <a class="docs-btn" :href="href('/v1/guide/getting-started')">
            {{ zh ? '快速上手' : 'Get started' }}
            <span class="material-icons">east</span>
          </a>
          <a class="docs-btn docs-btn--ghost" :href="href('/v1/examples/')">
            <span class="material-icons">grid_view</span>
            {{ copy.homeExamples }}
          </a>
        </div>
      </div>
      <div class="hero-demo">
        <span class="demo-loading" role="status">{{ copy.loading }}</span>
        <ClientOnly><HomeExperience :key="locale" /></ClientOnly>
      </div>
    </section>
    <section class="learn">
      <h2>{{ zh ? '消息如何在 Agent 与 Vue 间流转' : 'How messages flow between agent and Vue' }}</h2>
      <p class="flow-intro" v-if="zh">
        <a href="https://a2ui.org/">A2UI</a>
        将“展示什么”与“怎么渲染”解耦：Agent 只从应用许可的组件目录（Catalog）中选用组件并填入数据，实际外观和组件实现由你的 Vue 应用掌控。官方
        <code>@a2ui/web_core</code>
        负责协议校验与状态管理，a2ui-vue 将它桥接为响应式 Vue 视图。
      </p>
      <p class="flow-intro" v-else>
        <a href="https://a2ui.org/">A2UI</a>
        separates what to show from how to render it. The agent picks components and data from the catalog your app approves, while your Vue app owns their implementation and look. Google's
        <code>@a2ui/web_core</code>
        handles validation and state, and a2ui-vue bridges it to reactive Vue views.
      </p>
      <MessageFlow />
    </section>
    <section class="learn integrate">
      <div>
        <h2>{{ copy.homeIntegrate }}</h2>
        <p>
          {{
            zh
              ? '用本地消息就能开始。创建 client，把消息交给它，再按 ID 显示对应的界面。'
              : 'Start with local data. Create a client, pass in a message and mount the surface by ID.'
          }}
        </p>
        <a class="text-link" :href="href('/v1/guide/getting-started#first-surface')">
          {{ zh ? '查看完整的 App.vue' : 'See the full App.vue' }}
          <span class="material-icons">east</span>
        </a>
      </div>
      <pre class="snippet" tabindex="0"><code><span>// {{ zh ? '接收消息' : 'Receive a message' }}</span>
const client = <b>createA2uiClient</b>({
  onOutbound: event =&gt; console.log(event),
})
client.<b>processMessages</b>(message)

<span>&lt;!-- {{ zh ? '在模板中渲染' : 'Render in the template' }} --&gt;</span>
&lt;<b>A2uiSurface</b> :client="client" surface-id="dinner" /&gt;</code></pre>
    </section>
    <nav class="paths" :aria-label="copy.homeNext">
      <a v-for="[title, lead, path, icon] in links" :key="path" :href="href(path)">
        <strong>
          {{ title }}
          <span class="material-icons">{{ icon }}</span>
        </strong>
        {{ lead }}
      </a>
    </nav>
    <footer class="home-footer">
      <strong>a2ui-vue</strong>
      <a href="https://github.com/shawnwang15/a2ui-vue">GitHub</a>
      <a href="https://www.npmjs.com/package/a2ui-vue">npm</a>
      <a href="https://a2ui.org/">{{ copy.footerA2ui }}</a>
      <a href="https://github.com/shawnwang15/a2ui-vue/blob/main/LICENSE">MIT</a>
    </footer>
  </main>
</template>
