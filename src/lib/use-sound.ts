// React hooks for sound effects

'use client'

import { useCallback, useEffect, useRef } from 'react'
import { SoundFX } from './sound'

// Single shared sound instance
let globalSoundFX: SoundFX | null = null

function getSoundFX(): SoundFX {
  if (!globalSoundFX) {
    globalSoundFX = new SoundFX(0.3)
  }
  return globalSoundFX
}

export function useSoundFX() {
  const sound = getSoundFX()

  const play = useCallback(
    (type: 'click' | 'hover' | 'add' | 'delete' | 'complete' | 'open' | 'close') => {
      switch (type) {
        case 'click':
          sound.click()
          break
        case 'hover':
          sound.hover()
          break
        case 'add':
          sound.add()
          break
        case 'delete':
          sound.delete()
          break
        case 'complete':
          sound.complete()
          break
        case 'open':
          sound.open()
          break
        case 'close':
          sound.close()
          break
      }
    },
    [sound]
  )

  return { play, sound }
}

// Auto-initialize on first interaction
export function useAudioInit() {
  const initialized = useRef(false)

  useEffect(() => {
    const initOnce = () => {
      if (!initialized.current) {
        initialized.current = true
        // Touch or click initializes AudioContext
        getSoundFX()
      }
    }

    document.addEventListener('click', initOnce, { once: true })
    document.addEventListener('touchstart', initOnce, { once: true })

    return () => {
      document.removeEventListener('click', initOnce)
      document.removeEventListener('touchstart', initOnce)
    }
  }, [])
}
