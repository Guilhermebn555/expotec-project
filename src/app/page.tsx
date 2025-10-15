'use client'

import { useState, useEffect, useRef } from 'react'
import TopNavigation from '@/components/TopNavigation'
import NexusFace from '@/components/NexusFace'
import ChatHistory from '@/components/ChatHistory'
import ChatInput from '@/components/ChatInput'
import AboutModal from '@/components/modals/AboutModal'
import RecentModal from '@/components/modals/RecentModal'
import TeamModal from '@/components/modals/TeamModal'
import MemberDetailModal from '@/components/modals/MemberDetailModal'
import SettingsModal from '@/components/modals/SettingsModal'
import { TeamMember } from '@/components/modals/TeamModal'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { teamMembers } from '@/data/teamMembers'
import css from 'styled-jsx/css'

interface Message {
  sender: 'user' | 'ai'
  text: string
}

interface ConversationItem {
  user: string
  ai: string
}

export default function Home() {
  // Estados do chat
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [statusText, setStatusText] = useState("Olá! Fale comigo ou escreva abaixo.")
  const [isChatActive, setIsChatActive] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)

  // Estados dos modais
  const [showAbout, setShowAbout] = useState(false)
  const [showRecent, setShowRecent] = useState(false)
  const [showTeam, setShowTeam] = useState(false)
  const [showMemberDetail, setShowMemberDetail] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [temperature, setTemperature] = useState(50)

  // Histórico de conversas
  // conversationHistory (legacy simple list) kept for backward compat; we'll store full chats separately
  const [conversationHistory, setConversationHistory] = useState<ConversationItem[]>([])

  interface ChatRecord {
    id: string
    createdAt: number
    messages: Message[]
  }

  const [chats, setChats] = useState<ChatRecord[]>([])
  const [currentChatId, setCurrentChatId] = useState<string | null>(null)

  const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`

  const nexusFaceRef = useRef<SVGSVGElement>(null)
  const faceContainerRef = useRef<HTMLDivElement>(null)
  const pupilGroupRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem('nexusTheme')
    if (savedTheme === 'light') {
      setIsDarkMode(false)
      document.documentElement.setAttribute('data-theme', 'light')
    }
  }, [])

  useEffect(() => {
    const safeAreaBottom = window.getComputedStyle(document.documentElement).getPropertyValue('padding-bottom');
    console.log('Safe area bottom padding:', safeAreaBottom);
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!nexusFaceRef.current || !pupilGroupRef.current) return

      const rect = nexusFaceRef.current.getBoundingClientRect()
      const anchorX = rect.left + rect.width / 2
      const anchorY = rect.top + rect.height / 2
      const angle = Math.atan2(e.clientY - anchorY, e.clientX - anchorX)
      const moveX = Math.cos(angle) * 5
      const moveY = Math.sin(angle) * 5
      pupilGroupRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    if (newTheme) {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem('nexusTheme', 'dark')
    } else {
      document.documentElement.setAttribute('data-theme', 'light')
      localStorage.setItem('nexusTheme', 'light')
    }
  }

  const { speak, cancel: cancelSpeech, isSpeaking } = useSpeechSynthesis(
    () => {
      if (nexusFaceRef.current) nexusFaceRef.current.classList.add('talking')
    },
    () => {
      if (nexusFaceRef.current) nexusFaceRef.current.classList.remove('talking')
      setStatusText("Pode perguntar outra coisa.")
    }
  )

  const { isListening, startListening } = useSpeechRecognition(
    (transcript) => handleSendMessage(transcript),
    (status) => setStatusText(status)
  )

  useEffect(() => {
    const saved = localStorage.getItem('nexusHistory')
    if (saved) {
      setConversationHistory(JSON.parse(saved))
    }
    const savedChats = localStorage.getItem('nexusChats')
    if (savedChats) {
      try {
        setChats(JSON.parse(savedChats))
      } catch (e) {
        setChats([])
      }
    }
  }, [])

  // // visualViewport handling: set CSS var so footer can move above keyboard on mobile
  // useEffect(() => {
  //   const setVhOffset = () => {
  //     const vv = (window as any).visualViewport
  //     if (vv) {
  //       const offset = window.innerHeight - vv.height - (vv.offsetTop || 0)
  //       document.documentElement.style.setProperty('--vh-offset', `${offset}px`)
  //     } else {
  //       document.documentElement.style.setProperty('--vh-offset', `0px`)
  //     }
  //   }

  //   setVhOffset()
  //   if ((window as any).visualViewport) {
  //     ;(window as any).visualViewport.addEventListener('resize', setVhOffset)
  //     ;(window as any).visualViewport.addEventListener('scroll', setVhOffset)
  //   }
  //   window.addEventListener('resize', setVhOffset)

  //   return () => {
  //     if ((window as any).visualViewport) {
  //       ;(window as any).visualViewport.removeEventListener('resize', setVhOffset)
  //       ;(window as any).visualViewport.removeEventListener('scroll', setVhOffset)
  //     }
  //     window.removeEventListener('resize', setVhOffset)
  //   }
  // }, [])

  const handleSendMessage = async (text?: string) => {
    const userText = text || inputValue.trim()
    if (!userText) return
    // Adiciona mensagem do usuário
    const newUserMsg = { sender: 'user' as const, text: userText }
    setMessages(prev => [...prev, newUserMsg])
    setInputValue('')
    setIsChatActive(true)
    setIsThinking(true)
    setStatusText("A pensar...")

    if (faceContainerRef.current) faceContainerRef.current.classList.add('chat-active')
    if (nexusFaceRef.current) nexusFaceRef.current.classList.add('thinking')

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history: messages.slice(-10), config: { temperature } })
      })
      const data = await response.json()
      const aiText = data.response

      const newAiMsg = { sender: 'ai' as const, text: aiText }
      setMessages(prev => [...prev, newAiMsg])

      setConversationHistory(prev => {
        const newHistory = [...prev, { user: userText, ai: aiText }]
        localStorage.setItem('nexusHistory', JSON.stringify(newHistory))
        return newHistory
      })

      setChats(prevChats => {
        let updated: ChatRecord[] = [...prevChats]
        if (!currentChatId) {
          const id = makeId()
          const chat: ChatRecord = { id, createdAt: Date.now(), messages: [newUserMsg, newAiMsg] }
          updated.push(chat)
          setCurrentChatId(id)
        } else {
          updated = updated.map(c => c.id === currentChatId ? { ...c, messages: [...c.messages, newUserMsg, newAiMsg] } : c)
        }
        localStorage.setItem('nexusChats', JSON.stringify(updated))
        return updated
      })

      if (nexusFaceRef.current) nexusFaceRef.current.classList.remove('thinking')

      speak(aiText)
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: "Estou com um problema de conexão. Tente de novo." 
      }])
      if (nexusFaceRef.current) nexusFaceRef.current.classList.remove('thinking')
      setStatusText("Erro de conexão.")
    } finally {
      setIsThinking(false)
    }
  }

  const handleNewChat = () => {
    cancelSpeech()
    setMessages([])
    setCurrentChatId(null)
  }

  const openChatById = (id: string) => {
    const found = chats.find(c => c.id === id)
    if (found) {
      setMessages(found.messages)
      setCurrentChatId(found.id)
      setIsChatActive(true)
    }
  }

  const handleMemberClick = (member: TeamMember) => {
    setSelectedMember(member)
    setShowMemberDetail(true)
  }

  return (
    <main className="main-container">
      <TopNavigation
        onNewChat={handleNewChat}
        onOpenRecent={() => setShowRecent(true)}
        onOpenAbout={() => setShowAbout(true)}
        onOpenTeam={() => setShowTeam(true)}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setShowSettings(true)}
        isDarkMode={isDarkMode}
      />

      <NexusFace
        isThinking={isThinking}
        isChatActive={isChatActive}
        statusText={statusText}
      />
 
      <ChatHistory
        messages={messages}
        onStopSpeech={cancelSpeech}
        isSpeaking={isSpeaking}
      />


      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSendMessage}
        onMicClick={startListening}
        isListening={isListening}
      />

      <AboutModal
        isOpen={showAbout}
        onClose={() => setShowAbout(false)}
      />

      <RecentModal
        isOpen={showRecent}
        onClose={() => setShowRecent(false)}
        conversationHistory={conversationHistory}
        chats={chats.map(chat => ({
          ...chat,
          messages: chat.messages.map(msg => ({
            sender: msg.sender === 'user' ? 'Usuário' : 'Nexus',
            text: msg.text
          }))
        }))}
        onOpenChat={openChatById}
      />

      <TeamModal
        isOpen={showTeam}
        onClose={() => setShowTeam(false)}
        teamMembers={teamMembers}
        onMemberClick={handleMemberClick}
      />

      <MemberDetailModal
        isOpen={showMemberDetail}
        onClose={() => setShowMemberDetail(false)}
        member={selectedMember}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        temperature={temperature}
        setTemperature={setTemperature}
      />
    </main>
  )
}
