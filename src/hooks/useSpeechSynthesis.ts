'use client'

import { useCallback, useState } from 'react'

export function useSpeechSynthesis(onStart: () => void, onEnd: () => void) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech Synthesis não suportado neste navegador')
      return
    }

    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    utterance.pitch = 0.5
    utterance.rate = 2
    utterance.volume = 1

    utterance.onstart = () => {
      setIsSpeaking(true)
      onStart()
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      onEnd()
    }

    speechSynthesis.speak(utterance)
  }, [onStart, onEnd])

  const cancel = useCallback(() => {
    speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  return { speak, cancel, isSpeaking }
}
