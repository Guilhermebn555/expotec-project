'use client'

interface ConversationItem {
  user: string
  ai: string
}

interface RecentModalProps {
  isOpen: boolean
  onClose: () => void
  conversationHistory: ConversationItem[]
  chats?: {
    id: string
    createdAt: number
    messages: { sender: 'Usuário' | 'Nexus'; text: string }[]
  }[]
  onOpenChat?: (id: string) => void
}

export default function RecentModal({ isOpen, onClose, conversationHistory, chats, onOpenChat }: RecentModalProps) {
  return (
    <div 
      className={`modal-overlay ${isOpen ? 'visible' : ''}`} 
      id="recent-modal-overlay" 
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Conversas Recentes</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" id="recent-modal-body">
          {/* {Array.isArray(chats) && chats.length > 0 ? (
            chats.slice().reverse().map((chat) => (
              <div key={chat.id} className="history-item">
                <p style={{fontSize: 22}}><b>Chat:</b> {new Date(chat.createdAt).toLocaleString()}</p>
                <p><b>Últimas mensagens:</b></p>
                <p><b>{chat.messages[0].sender}:</b> {chat.messages[0].text}</p>
                <p><b>{chat.messages[1].sender}:</b> {chat.messages[1].text}</p>
                <p><b>Mensagens:</b> {chat.messages.length}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => onOpenChat && onOpenChat(chat.id) && onClose()}>Abrir chat</button>
                </div>
              </div>
            ))
          ) : (
            <p>Nenhuma conversa recente.</p>
          )} */}
          {Array.isArray(chats) && chats.length > 0 ? (
                  chats.slice().reverse().map((chat) => (
                      <div key={chat.id} className="history-card"> 
                          <p className="chat-timestamp">
                              <b>Chat:</b> {new Date(chat.createdAt).toLocaleString()}
                          </p>
                          <div className="messages-section">
                              <p className="section-title">Últimas mensagens:</p>
                              <p className="message-line">
                                  <span className="sender-label">{chat.messages[chat.messages.length - 2].sender}:</span>
                                  <span className="message-text">{chat.messages[chat.messages.length - 2].text}</span>
                              </p>
                              <p className="message-line">
                                  <span className="sender-label">{chat.messages[chat.messages.length - 1].sender}:</span> 
                                  <span className="message-text">{chat.messages[chat.messages.length - 1].text}</span>
                              </p>
                          </div>
                          <div className="card-footer">
                              <p className="message-count">
                                  <b>Mensagens:</b> {chat.messages.length}
                              </p>
                              <button 
                                  className="open-chat-button" 
                                  onClick={() => onOpenChat && onOpenChat(chat.id)}
                              >
                                  Abrir chat
                              </button>
                          </div>

                      </div>
                  ))
              ) : (
                  <p className="no-recent-chats">Nenhuma conversa recente.</p>
              )}
        </div>
      </div>
    </div>
  )
}
