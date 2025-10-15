'use client'

import { useEffect, useRef } from 'react'

interface NexusFaceProps {
  isThinking: boolean
  isChatActive: boolean
  statusText: string
}

export default function NexusFace({ isThinking, isChatActive, statusText }: NexusFaceProps) {
  const nexusFaceRef = useRef<SVGSVGElement>(null)
  const pupilGroupRef = useRef<SVGGElement>(null)
  const rafRef = useRef<number | null>(null)
  const latestMouseRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!nexusFaceRef.current || !pupilGroupRef.current) return
      // store latest coords, process in RAF for smoothness
      latestMouseRef.current = { x: e.clientX, y: e.clientY }
      if (rafRef.current == null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null
          const coords = latestMouseRef.current
          if (!coords) return
          const rect = nexusFaceRef.current!.getBoundingClientRect()
          const anchorX = rect.left + rect.width / 2
          const anchorY = rect.top + rect.height / 2
          const angle = Math.atan2(coords.y - anchorY, coords.x - anchorX)
          const moveX = Math.cos(angle) * 5
          const moveY = Math.sin(angle) * 5
          if (pupilGroupRef.current) pupilGroupRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`
        })
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (nexusFaceRef.current) {
      if (isThinking) {
        nexusFaceRef.current.classList.add('thinking')
      } else {
        nexusFaceRef.current.classList.remove('thinking')
      }
    }
  }, [isThinking])

  return (
    <div className={`nexus-face-container ${isChatActive ? 'chat-active' : ''}`} id="nexus-face-container">
      <svg id="nexus-face-svg" ref={nexusFaceRef} viewBox="0 0 200 200">
        <defs>
          <filter id="glow-filter">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-filter)">
          <path className="face-line" d="M 100, 30 C 60, 30, 30, 60, 30, 100 C 30, 140, 60, 170, 100, 170 C 140, 170, 170, 140, 170, 100 C 170, 60, 140, 30, 100, 30 Z" />
          <g id="pupil-group" ref={pupilGroupRef}>
            <path className="face-line eyelid" style={{ transformOrigin: '75px 80px' }} d="M 60 80 A 15 15 0 0 1 90 80" />
            <path className="face-line eyelid" style={{ transformOrigin: '125px 80px' }} d="M 110 80 A 15 15 0 0 1 140 80" />
            <circle id="left-pupil" cx="75" cy="80" r="4" fill="var(--accent-color)" />
            <circle id="right-pupil" cx="125" cy="80" r="4" fill="var(--accent-color)" />
          </g>
          <g id="mouth-group" style={{ transformOrigin: '100px 135px' }}>
            <path id="top-lip" className="face-line" d="M 80 130 Q 100 135 120 130" />
            <path id="bottom-lip" className="face-line" d="M 80 130 Q 100 145 120 130" />
          </g>
        </g>
      </svg>
      <h2 id="nexus-status">{statusText}</h2>
    </div>
  )
}
