'use client'

export interface TeamMember {
  name: string
  img: string
  role: string
  contribution: string
  instagram: string
}

interface TeamModalProps {
  isOpen: boolean
  onClose: () => void
  teamMembers: TeamMember[]
  onMemberClick: (member: TeamMember) => void
}

export default function TeamModal({ 
  isOpen, 
  onClose, 
  teamMembers, 
  onMemberClick 
}: TeamModalProps) {
  return (
    <div 
      className={`modal-overlay ${isOpen ? 'visible' : ''}`} 
      id="team-modal-overlay" 
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Integrantes</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" id="team-modal-body">
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="team-member" 
                onClick={() => onMemberClick(member)}
              >
                <img src={member.img} alt={`Foto de ${member.name}`} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
