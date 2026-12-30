import { createRoot } from 'react-dom/client'
import type { Kit } from './kits/types'
import { BlogPage } from './pages/BlogPage'
import { ShopPage } from './pages/ShopPage'
import { SitePage } from './pages/SitePage'

const pages = { site: SitePage, ec: ShopPage, blog: BlogPage }

/** HTML の <body data-page="..."> で指定されたページを、渡された部品セットで表示する */
export function mount(kit: Kit) {
  const Page = pages[document.body.dataset.page as keyof typeof pages]
  createRoot(document.getElementById('root')!).render(<Page kit={kit} />)
}
