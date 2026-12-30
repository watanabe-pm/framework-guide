import type { Relation } from './types.ts'

// フレームワーク同士の関係。出典のあるものだけを載せる。
export const relations: Relation[] = [
  { kind: 'includes', frameworkIds: ['nextjs', 'react'], text: 'Next.jsはReactの骨組み。画面はReactで作る。', sourceIds: ['next-docs'] },
  { kind: 'includes', frameworkIds: ['nuxt', 'vue'], text: 'NuxtはVueの骨組み。画面はVueで作る。', sourceIds: ['nuxt-docs'] },
  { kind: 'includes', frameworkIds: ['sveltekit', 'svelte'], text: 'SvelteKitはSvelteの骨組み。画面はSvelteで作る。', sourceIds: ['kit-docs'] },
  { kind: 'optional', frameworkIds: ['astro', 'react', 'vue', 'svelte'], text: 'Astroは画面の土台がなくても使える。必要ならReact、Vue、Svelteなどを足せる。', sourceIds: ['astro-frameworks'] },
  { kind: 'standalone', frameworkIds: ['angular'], text: 'Angularはページの切り替えなども備えており、別の骨組みを足さずに使える。', sourceIds: ['angular-overview'] },
  { kind: 'requires', frameworkIds: ['shadcn', 'react', 'tailwind'], text: 'shadcn/uiの公式の導入手順は、ReactとTailwind CSSを使う前提になっている。', sourceIds: ['shadcn-install'] },
  { kind: 'requires', frameworkIds: ['mui', 'react'], text: 'MUIはReact用の部品集。先にReactが必要。', sourceIds: ['mui-install'] },
  { kind: 'caution', frameworkIds: ['bootstrap', 'react', 'vue', 'angular'], text: 'BootstrapのCSSはどれとも使えるが、動きを付けるJavaScriptはReact、Vue、Angularと完全には両立しない。', sourceIds: ['bootstrap-js'] },
  { kind: 'optional', frameworkIds: ['laravel', 'react', 'vue', 'svelte'], text: 'LaravelはPHPだけで画面を作ることも、React、Vue、Svelteと組み合わせることもできる。', sourceIds: ['laravel-frontend'] },
]
