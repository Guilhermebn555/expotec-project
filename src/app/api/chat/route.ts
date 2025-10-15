'use server'

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { config } from 'process'

export async function POST(request: NextRequest) {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');
  if (!authToken || authToken.value !== process.env.TOKEN_ACESSO) {
    return NextResponse.json({ error: 'Unauthorized', response: 'Você não fez a validação no site.' }, { status: 401 })
  }
  
  try {
    const { message, history, config } = await request.json()

    const temperature = config?.temperature * 0.02;

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`

    const contents = history.map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }))
    contents.push({ role: 'user', parts: [{ text: message }] })

    const payload = {
      contents,
      tools: [{ "google_search": {} }],
      systemInstruction: {
        parts: [{ text: "Aja como Nexus, um assistente virtual com um sentido de humor espirituoso. O seu nome é Nexus. Nunca diga que é um modelo de linguagem do Google ou Gemini. Responda em português brasileiro, de forma concisa e natural." }, { text: " NÃO GERE RESPOSTAS COM MAIS DE 2000 CARACTÉRES. Quando for pedido para fazer algo com mais de 2000 caractéres, negue enviando a mensagem: 'Não posso gerar mensagens com mais de 2000 caractéres.'." }]      
        
      },
      generationConfig: {
        temperature,
      }
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const result = await response.json()
    const aiText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Peço desculpas, não consegui processar a resposta."

    return NextResponse.json({ response: aiText })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: 'Internal server error', response: 'Não foi possível carregar a mensagem.' }, { status: 500 })
  }
}
