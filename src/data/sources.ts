import type { Source } from './types.ts'

const checkedAt = '2026-12-30'
const s = (id: string, title: string, url: string): Source => ({ id, title, url, checkedAt })
const npm = (id: string, pkg: string) => [
  s(`${id}-npm`, `npm: ${pkg} の最新版`, `https://registry.npmjs.org/${pkg}/latest`),
  s(`${id}-downloads`, `npm: ${pkg} の週間ダウンロード数`, `https://api.npmjs.org/downloads/point/2026-12-22:2026-12-28/${pkg}`),
]
const stars = (id: string, repo: string) => s(`${id}-github`, `GitHub: ${repo}`, `https://github.com/${repo}`)

export const sources: Source[] = [
  // Next.js
  ...npm('nextjs', 'next'), stars('nextjs', 'vercel/next.js'),
  s('next-docs', 'Next.js 公式文書', 'https://nextjs.org/docs'),
  s('next-install', 'Next.js 公式文書: Installation', 'https://nextjs.org/docs/app/getting-started/installation'),
  // Nuxt
  ...npm('nuxt', 'nuxt'), stars('nuxt', 'nuxt/nuxt'),
  s('nuxt-docs', 'Nuxt 公式リポジトリの README', 'https://github.com/nuxt/nuxt/blob/main/README.md'),
  // SvelteKit / Svelte
  ...npm('sveltekit', '@sveltejs/kit'), stars('sveltekit', 'sveltejs/kit'),
  ...npm('svelte', 'svelte'), stars('svelte', 'sveltejs/svelte'),
  s('kit-docs', 'SvelteKit 公式文書: Introduction', 'https://svelte.dev/docs/kit/introduction'),
  s('kit-ja', 'SvelteKit 日本語版', 'https://svelte.jp/docs/kit/introduction'),
  s('svelte-ja', 'Svelte 日本語版', 'https://svelte.jp/docs/svelte/overview'),
  // Astro
  ...npm('astro', 'astro'), stars('astro', 'withastro/astro'),
  s('astro-ja', 'Astro 公式文書(日本語)', 'https://docs.astro.build/ja/getting-started/'),
  s('astro-frameworks', 'Astro 公式文書: フロントエンドフレームワーク', 'https://docs.astro.build/ja/guides/framework-components/'),
  // React
  ...npm('react', 'react'), stars('react', 'react/react'),
  s('react-ja', 'React 公式サイト(日本語)', 'https://ja.react.dev/'),
  s('react-translations', 'React 公式サイト: 翻訳の一覧', 'https://react.dev/community/translations'),
  // Vue
  ...npm('vue', 'vue'), stars('vue', 'vuejs/core'),
  s('vue-ja', 'Vue 公式サイト(日本語)', 'https://ja.vuejs.org/'),
  s('vue-translations', 'Vue 公式サイト: 翻訳の一覧', 'https://vuejs.org/translations/'),
  // Angular
  ...npm('angular', '@angular/core'), stars('angular', 'angular/angular'),
  s('angular-ja', 'Angular 日本語版', 'https://angular.jp/'),
  s('angular-overview', 'Angular 公式文書: Overview', 'https://angular.dev/overview'),
  // shadcn/ui
  ...npm('shadcn', 'shadcn'), stars('shadcn', 'shadcn-ui/ui'),
  s('shadcn-install', 'shadcn/ui 公式文書: Vite での導入', 'https://ui.shadcn.com/docs/installation/vite'),
  // MUI
  ...npm('mui', '@mui/material'), stars('mui', 'mui/material-ui'),
  s('mui-install', 'MUI 公式文書: Installation', 'https://mui.com/material-ui/getting-started/installation/'),
  // Tailwind CSS
  ...npm('tailwind', 'tailwindcss'), stars('tailwind', 'tailwindlabs/tailwindcss'),
  // Bootstrap
  ...npm('bootstrap', 'bootstrap'), stars('bootstrap', 'twbs/bootstrap'),
  s('bootstrap-ja', 'Bootstrap 5.3 日本語リファレンス', 'https://getbootstrap.jp/docs/5.3/getting-started/introduction/'),
  s('bootstrap-translations', 'Bootstrap 公式文書: 翻訳の一覧', 'https://getbootstrap.com/docs/5.3/about/translations/'),
  s('bootstrap-js', 'Bootstrap 公式文書: JavaScript', 'https://getbootstrap.com/docs/5.3/getting-started/javascript/'),
  // Spring Boot
  s('spring-release', 'GitHub: Spring Boot の最新リリース', 'https://github.com/spring-projects/spring-boot/releases/latest'),
  stars('spring-boot', 'spring-projects/spring-boot'),
  s('spring-requirements', 'Spring Boot 公式文書: System Requirements', 'https://docs.spring.io/spring-boot/system-requirements.html'),
  s('spring-ja', 'Spring Boot 日本語訳(公式サイトとは別のサイト)', 'https://spring.pleiades.io/projects/spring-boot/'),
  // Laravel
  s('laravel-release', 'GitHub: Laravel の最新リリース', 'https://github.com/laravel/framework/releases/latest'),
  s('laravel-packagist', 'Packagist: laravel/framework の統計', 'https://packagist.org/packages/laravel/framework/stats'),
  stars('laravel', 'laravel/framework'),
  s('laravel-deployment', 'Laravel 13 公式文書: Deployment', 'https://laravel.com/docs/13.x/deployment'),
  s('laravel-frontend', 'Laravel 13 公式文書: Frontend', 'https://laravel.com/docs/13.x/frontend'),
  // Django
  s('django-download', 'Django 公式サイト: Download', 'https://www.djangoproject.com/download/'),
  s('django-pypistats', 'PyPI Stats: Django', 'https://pypistats.org/packages/django'),
  stars('django', 'django/django'),
  s('django-ja', 'Django 6.1 公式文書(日本語)', 'https://docs.djangoproject.com/ja/6.1/'),
  s('django-faq', 'Django 6.1 公式文書: 対応する Python の版', 'https://docs.djangoproject.com/ja/6.1/faq/install/'),
  // Express
  ...npm('express', 'express'), stars('express', 'expressjs/express'),
  s('express-ja', 'Express 公式サイト(日本語)', 'https://expressjs.com/ja/'),
  s('express-install', 'Express 公式文書: インストール', 'https://expressjs.com/ja/starter/installing/'),
  // 共通
  s('stackoverflow', 'Stack Overflow: タグの一覧', 'https://stackoverflow.com/tags'),
]
