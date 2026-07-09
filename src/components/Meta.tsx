import { useEffect } from 'react'

const SUFFIX = 'PRESS 58｜沖縄・那覇のスマッシュバーガー'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** ページ単位で title / description / OG を設定する。 */
export default function Meta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    const full = title ? `${title}｜${SUFFIX}` : SUFFIX
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
  }, [title, description])
  return null
}
