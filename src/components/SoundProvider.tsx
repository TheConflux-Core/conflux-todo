// SoundFX provider and hook for React components

'use client'

import { useCallback, useEffect, useState } from 'react'
import { soundFX } from '@/lib/sound'

let soundInitialized = false

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Initialize sounds on first user interaction
    const init = () => {
      if (!soundInitialized) {
        soundInitialized = true
        setReady(true)
      }
      document.removeEventListener('click', init)
      document.removeEventListener('touchstart', init)
    }

    document.addEventListener('click', init, { once: true })
    document.addEventListener('touchstart', init, { once: true })

    return () => {
      document.removeEventListener('click', init)
      document.removeEventListener('touchstart', init)
    }
  }, [])

  // We don't actually need to render anything - just initialize
  return <>{children}</>
}

// Hook for easy sound triggering
export function useSound() {
  const initialized = soundInitialized

  const play = useCallback(
    (type: 'click' | 'hover' | 'add' | 'delete' | 'complete' | 'open' | 'close') => {
      if (initialized) {
        switch (type) {
          case 'click':
            soundFX.click()
            break
          case 'hover':
            soundFX.hover()
            break
          case 'add':
            soundFX.add()
            break
          case 'delete':
            soundFX.delete()
            break
          case 'complete':
            soundFX.complete()
            break
          case 'open':
            soundFX.open()
            break
          case 'close':
            soundFX.close()
            break
        }
      }
    },
    [initialized]
  )

  return { play, initialized }
}

// Mouse/touch event wrappers for interactive elements
export function useHoverSound() {
  const { play } = useSound()

  const onMouseEnter = useCallback(() => play('hover'), [play])
  const onClick = useCallback(() => play('click'), [play])
  const onAdd = useCallback(() => play('add'), [play])
  const onDelete = useCallback(() => play('delete'), [play])
  const onComplete = useCallback(() => play('complete'), [play])

  return { onMouseEnter, onClick, onAdd, onDelete, onComplete }
}
