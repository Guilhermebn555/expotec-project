'use client'

import { useEffect, useRef } from 'react'

interface Message {
  sender: 'user' | 'ai'
  text: string
}

interface ChatHistoryProps {
  messages: Message[]
  onStopSpeech?: () => void
  isSpeaking?: boolean
}

export default function ChatHistory({ messages, onStopSpeech, isSpeaking }: ChatHistoryProps) {
  const chatHistoryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className={`chat-history ${isSpeaking ? 'allow-stop-button' : ''}`} id="chat-history" ref={chatHistoryRef}>
      {messages.map((msg, index) => (
        <div key={index} className={`message ${msg.sender}`} style={{ display: 'flex', alignItems: 'center', gap: 8, flexDirection: 'column' }}>
          <div style={{ flex: 1 }}>{typeof msg.text === 'string' ? msg.text : String(msg.text ?? '')}</div>
          {msg.sender === 'ai' && (
            <button
              onClick={() => onStopSpeech && onStopSpeech()}
              className="stopSpeechSynthesis"
              title="Parar voz da IA"
            >
              PARAR VOZ DA I.A.
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
