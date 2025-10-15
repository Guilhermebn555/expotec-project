# Nexus - Assistente Virtual

Uma aplicação de chat baseada em Next.js que utiliza a API do Gemini para fornecer respostas inteligentes, simulando um assistente virtual similar ao ChatGPT.

## 🎯 Funcionalidades

- Interface de chat intuitiva com design moderno
- Integração com a API do Gemini 2.5 Flash
- Reconhecimento de voz (suportado em navegadores compatíveis)
- Síntese de voz para respostas
- Histórico de conversas armazenado localmente
- Animações faciais interativas
- Modal de integrantes da equipe
- **🌓 Dark Mode / Light Mode** (botão na navegação superior)
- Design responsivo para dispositivos móveis

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React para aplicações web
- **TypeScript** - Tipagem estática
- **CSS Variables** - Para temas dinâmicos
- **API do Gemini** - Inteligência artificial para respostas

## 📦 Instalação

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd nexus-chat
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure a chave da API do Gemini:
   - Obtenha uma chave da API em [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Edite o arquivo `.env.local` na raiz do projeto
   - Substitua pela sua chave:
     ```
     GEMINI_API_KEY=sua_chave_aqui
     ```

4. **Configure as imagens dos integrantes** (veja guia abaixo)

5. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

6. Abra [http://localhost:3000](http://localhost:3000) no navegador

## 📸 Configuração das Imagens dos Integrantes

**IMPORTANTE**: Para que as imagens apareçam no modal "Integrantes", siga estes passos:

### Passo 1: Preparar as imagens
Você precisa de 4 imagens com estes nomes EXATOS:
- `rafaelsuxinda.png.jpg`
- `arias2.png.jpg`
- `derickimage.png.jpg`
- `britto3.png`

### Passo 2: Criar pasta public
Na raiz do projeto `nexus-chat/`, crie uma pasta chamada `public`

### Passo 3: Colocar as imagens
Copie os 4 arquivos de imagem para dentro de `nexus-chat/public/`

### Passo 4: Estrutura final
```
nexus-chat/
├── public/
│   ├── rafaelsuxinda.png.jpg
│   ├── arias2.png.jpg
│   ├── derickimage.png.jpg
│   └── britto3.png
├── src/
└── ...
```

### Passo 5: Testar
Execute `npm run dev` e clique no botão "Integrantes" para ver as imagens.

**📖 Para instruções detalhadas, consulte o arquivo `GUIA_CONFIGURACAO_IMAGENS.md`**

## 🎨 Dark Mode / Light Mode

O Nexus agora suporta alternância entre temas claro e escuro!

- **Botão na navegação superior**: Ícone de sol/lua
- **Persistência**: O tema escolhido é salvo no localStorage
- **Transições suaves**: Mudança gradual entre os temas

## 📁 Estrutura do Projeto

```
nexus-chat/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts          # API route para Gemini
│   │   ├── globals.css               # Estilos globais com temas
│   │   ├── layout.tsx                # Layout da aplicação
│   │   └── page.tsx                  # Página principal
│   ├── components/
│   │   ├── TopNavigation.tsx         # Navegação superior com tema
│   │   ├── NexusFace.tsx             # Face animada do Nexus
│   │   ├── ChatHistory.tsx           # Histórico de mensagens
│   │   ├── ChatInput.tsx             # Campo de input e microfone
│   │   └── modals/
│   │       ├── AboutModal.tsx        # Modal "Sobre"
│   │       ├── RecentModal.tsx       # Modal de conversas recentes
│   │       ├── TeamModal.tsx         # Modal de integrantes
│   │       └── MemberDetailModal.tsx # Modal de detalhes do membro
│   ├── hooks/
│   │   ├── useSpeechRecognition.ts   # Hook para reconhecimento de voz
│   │   └── useSpeechSynthesis.ts     # Hook para síntese de voz
│   └── data/
│       └── teamMembers.ts            # Dados dos integrantes
├── public/                           # Imagens dos integrantes
├── .env.local                        # Variáveis de ambiente
├── next.config.js                    # Configuração Next.js
├── package.json                      # Dependências
├── tsconfig.json                     # Configuração TypeScript
├── README.md                         # Este arquivo
└── GUIA_CONFIGURACAO_IMAGENS.md      # Guia de imagens
```

## 🎤 Funcionalidades de Voz

### Reconhecimento de Voz (Speech-to-Text)
- Clique no botão do microfone para falar
- Suportado em navegadores modernos (Chrome, Edge, Safari)
- Funciona em português brasileiro
- Conversão automática para texto

### Síntese de Voz (Text-to-Speech)
- Respostas são lidas automaticamente
- Voz em português europeu
- Animação da face durante a fala

## 🔧 Correções Implementadas

### ✅ Microfone Corrigido
- Hook `useSpeechRecognition` melhorado
- Verificação adequada de suporte do navegador
- Tratamento de erros aprimorado
- Status de escuta mais preciso

### ✅ Dark/Light Mode
- Sistema completo de temas
- Botão na navegação superior
- Persistência no localStorage
- Transições suaves entre temas

### ✅ Layout Restaurado
- Voltou ao layout original do HTML fornecido
- Estrutura `main-container` mantida
- Navegação superior `top-nav`
- Container da face `aiva-face-container`
- Histórico de chat e input preservados

## 🚀 Deploy

Para deploy em produção:

1. Configure a variável de ambiente `GEMINI_API_KEY` no seu provedor
2. Execute `npm run build`
3. Execute `npm start` ou use um serviço como Vercel, Netlify, etc.

## 🔒 Segurança

- A chave da API do Gemini é armazenada em variáveis de ambiente
- Não é exposta no código fonte ou no frontend
- Histórico de conversas armazenado localmente no navegador
- API route do Next.js protege a chave no servidor

## 🎨 Personalização

### Modificar Cores/Estilos
Edite as variáveis CSS em `src/app/globals.css`:

```css
:root {
  --accent-color: #4f46e5; /* Cor principal */
  --bg-main: #111827;      /* Fundo principal */
  /* ... outras variáveis */
}

:root[data-theme="light"] {
  --accent-color: #6f42c1; /* Cor para modo claro */
  --bg-main: #ffffff;      /* Fundo para modo claro */
  /* ... */
}
```

### Adicionar/Remover Integrantes
Edite o arquivo `src/data/teamMembers.ts`

### Modificar Comportamento da IA
Edite a instrução do sistema em `src/app/api/chat/route.ts`

## 📝 Licença

Este projeto é open source. Consulte o arquivo de licença para mais detalhes.
