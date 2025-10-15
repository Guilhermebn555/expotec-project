'use client'

import { useState, useCallback } from 'react'

declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export function useSpeechRecognition(onResult: (transcript: string) => void, onStatusChange: (status: string) => void) {
  const [isListening, setIsListening] = useState(false)

  const startListening = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      console.warn('Speech Recognition não suportado neste navegador')
      onStatusChange("Reconhecimento de voz não suportado neste navegador")
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'pt-BR'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setIsListening(true)
      onStatusChange("Estou a ouvir...")
    }

    recognition.onend = () => {
      setIsListening(false)
      if (onStatusChange && typeof onStatusChange === 'function') {
        setTimeout(() => {
          onStatusChange("Olá! Fale comigo ou escreva abaixo.")
        }, 1000)
      }
    }

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      onResult(transcript)
    }

    recognition.onerror = (event: any) => {
      console.error("Erro no reconhecimento de voz:", event.error)
      setIsListening(false)
      if (event.error === 'not-allowed') {
        onStatusChange("Preciso de permissão para usar o microfone.")
      } else if (event.error === 'no-speech') {
        onStatusChange("Não ouvi nada. Tente de novo.")
      } else {
        onStatusChange("Ocorreu um erro com o microfone.")
      }
    }

    // Cancela qualquer fala em andamento antes de começar a ouvir
    if ('speechSynthesis' in window && speechSynthesis.speaking) {
      speechSynthesis.cancel()
    }

    try {
      recognition.start()
    } catch (error) {
      console.error("Erro ao iniciar reconhecimento:", error)
      onStatusChange("Erro ao iniciar reconhecimento de voz")
    }
  }, [onResult, onStatusChange])

  return { isListening, startListening }
}
