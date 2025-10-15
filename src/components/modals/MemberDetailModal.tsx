'use client'

import { TeamMember } from './TeamModal'

interface MemberDetailModalProps {
  isOpen: boolean
  onClose: () => void
  member: TeamMember | null
}

export default function MemberDetailModal({ isOpen, onClose, member }: MemberDetailModalProps) {
  if (!member) return null

  return (
    <div 
      className={`modal-overlay ${isOpen ? 'visible' : ''}`} 
      id="member-detail-modal" 
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Perfil do Integrante</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div className="member-detail-content">
            <img 
              id="detail-img" 
              src={member.img} 
              alt={`Foto de ${member.name}`} 
            />
            <h3 id="detail-name">{member.name}</h3>
            <p id="detail-role">{member.role}</p>
            <div className="member-contribution" id="detail-contribution">
              {member.contribution}
            </div>
            <a 
              href={member.instagram} 
              id="detail-instagram" 
              className="instagram-btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
