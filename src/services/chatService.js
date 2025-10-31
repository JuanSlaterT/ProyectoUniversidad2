import { supabase } from '../lib/supabase';

export const chatService = {
  async createSession() {
    const { data, error } = await supabase
      .from('chat_sessions')
      .insert({})
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async saveMessage(sessionId, content, senderType) {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        session_id: sessionId,
        content,
        sender_type: senderType
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async getMessages(sessionId) {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  },

  async getKnowledgeBase() {
    const { data, error } = await supabase
      .from('hr_knowledge_base')
      .select('*');

    if (error) throw error;
    return data;
  },

  findBestMatch(userMessage, knowledgeBase) {
    const normalizedMessage = userMessage.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    let bestMatch = null;
    let highestScore = 0;

    for (const entry of knowledgeBase) {
      let score = 0;

      const normalizedKeywords = entry.keywords.map(k =>
        k.toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
      );

      for (const keyword of normalizedKeywords) {
        if (normalizedMessage.includes(keyword)) {
          score += 2;
        }
      }

      const normalizedQuestion = entry.question.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      const questionWords = normalizedQuestion.split(' ');
      for (const word of questionWords) {
        if (word.length > 3 && normalizedMessage.includes(word)) {
          score += 1;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = entry;
      }
    }

    if (highestScore > 0) {
      return bestMatch.answer;
    }

    // No match found
    return null;
  },

  async getAIResponse(userMessage, sessionContext = []) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    const model = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini';
    const baseUrl = import.meta.env.VITE_OPENAI_BASE_URL || 'https://api.openai.com/v1';

    if (!apiKey) {
      return 'No se encontró respuesta en la base de conocimientos y falta la configuración de la API de OpenAI. Por favor, contacta con RRHH en rrhh@empresa.com o ext. 100.';
    }

    const systemPrompt = 'Eres un asistente virtual de Recursos Humanos. Responde en español de forma clara, correcta y concisa. Si la pregunta requiere políticas específicas de la empresa y no están explícitas en el contexto, ofrece una guía general y sugiere confirmar con RRHH. Intenta no ir más allá de tus capacidades com asistente virtual de RRHH, considera que estás en Ecuador por si la información falta o falla no dudes en investigar en internet para completarla de manera mas rapida y concisa. Estás trabajando en una empresa de consultoria de RRHH por lo que imaginate normativas y procesos que conlleven a la culminación del mismo de una empresa seria con estos ámbitos. Por ejemplo si te piden un procedimiento como obtener un certificado laboral, imaginate o crea un proceso ficticio que ayude a obtener el certificado y ser lo suficientemente eficaz para siempre dar una respuesta. Sé un poco más gentil o buena onda con los empleados tipo intentando ser amigos, pero no dejes de lado la profesionalidad';

    const messages = [
      { role: 'system', content: systemPrompt },
      ...sessionContext.map(m => ({ role: m.sender_type === 'user' ? 'user' : 'assistant', content: m.content })),
      { role: 'user', content: userMessage }
    ];

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages,
          max_completion_tokens: 3800
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI error: ${response.status}`);
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content?.trim();
      return content || 'No pude generar una respuesta en este momento. Intenta de nuevo más tarde.';
    } catch (error) {
      console.error('Error calling OpenAI:', error);
      return 'Ocurrió un problema al consultar el asistente. Por favor, intenta de nuevo o contacta con RRHH en rrhh@empresa.com.';
    }
  }
};
