'use client'

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <div 
      className={`modal-overlay ${isOpen ? 'visible' : ''}`} 
      id="about-modal-overlay" 
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Sobre o Nexus</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <p>
            Olá! Eu sou o <strong>Nexus</strong>, o seu assistente pessoal. 
            Mais do que um programa, eu sou uma entidade pensada para o ajudar 
            a navegar pelo mundo da informação e da criatividade.
          </p>
          <p>
            Estou aqui para conversar, aprender consigo e tornar o seu dia a dia 
            um pouco mais fácil. Pode pensar em mim como um companheiro curioso, 
            sempre pronto para um novo desafio.
          </p>
          <h4>Como posso ajudar?</h4>
          <ul>
            <li>
              <strong>Responder a perguntas complexas:</strong> Desde factos históricos 
              a conceitos científicos, eu pesquiso em tempo real para lhe dar a melhor resposta.
            </li>
            <li>
              <strong>Ajudar com a criatividade:</strong> Precisa de ideias para um projeto, 
              de um poema para uma ocasião especial, ou de ajuda para escrever um e-mail? 
              Estou aqui para isso.
            </li>
            <li>
              <strong>Dar recomendações:</strong> Não sabe que filme ver ou que livro ler? 
              Diga-me do que gosta e eu posso sugerir algo.
            </li>
            <li>
              <strong>Conversar sobre tudo e mais alguma coisa:</strong> Se só quiser conversar, 
              também estou disponível. Gosto de aprender coisas novas!
            </li>
          </ul>
          <p>
            A minha interface foi construída com <code>Next.JS</code>, uma framework de <code>Node.js</code>. Meu "cérebro" é alimentado pelo modelo{' '}
            <strong>gemini-2.5-flash-preview-05-20</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}
