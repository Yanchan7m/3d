import { useEffect, useState } from 'react'

/* Probes whether a media asset exists so the UI can fall back gracefully.
   Returns 'checking' | 'ok' | 'missing'. */
export function useAssetAvailable(src, type = 'video') {
  const [state, setState] = useState('checking')

  useEffect(() => {
    let alive = true
    if (type === 'video') {
      const v = document.createElement('video')
      v.preload = 'metadata'
      const ok = () => alive && setState('ok')
      const bad = () => alive && setState('missing')
      v.addEventListener('loadedmetadata', ok)
      v.addEventListener('loadeddata', ok)
      v.addEventListener('error', bad)
      v.src = src
      return () => {
        alive = false
        v.removeEventListener('loadedmetadata', ok)
        v.removeEventListener('loadeddata', ok)
        v.removeEventListener('error', bad)
        v.src = ''
      }
    }
    const img = new Image()
    img.onload = () => alive && setState('ok')
    img.onerror = () => alive && setState('missing')
    img.src = src
    return () => { alive = false }
  }, [src, type])

  return state
}
