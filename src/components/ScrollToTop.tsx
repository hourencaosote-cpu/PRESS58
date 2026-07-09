import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** ルート変更で先頭へ。reduced-motion 時は瞬時。 */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}
