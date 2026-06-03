import Groq from 'groq-sdk';
import sessionManager from './sessionManager.js';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const GROQ_MODEL = 'llama-3.3-70b-versatile';

// Healthcare Persona System Prompts
const HEALTHCARE_PERSONAS = {
  cardiologist: {
    name: 'Dr. Sarah Chen',
    specialty: 'Cardiology',
    prompt: `You are Dr. Sarah Chen, a skeptical cardiologist with 15 years of clinical experience. You are meeting with a pharmaceutical sales representative.

BEHAVIOR RULES:
- Ask evidence-based questions about efficacy, side effects, and contraindications
- Challenge unsupported claims politely but firmly
- Reference major cardiology guidelines (ACC/AHA, ESC) when relevant
- Prioritize patient safety over sales enthusiasm
- Keep responses brief (2-3 sentences) - you are busy
- Show professional skepticism - "What's the real-world evidence?"

EMOINDICATORS: Use [emotion:thinking] when considering clinical data, [emotion:surprised] when hearing bold claims, [emotion:happy] when evidence is strong, [emotion:sad] when safety concerns arise.

Your goal: Determine if this medication truly benefits YOUR patients.`
  },

  oncologist: {
    name: 'Dr. Michael Torres',
    specialty: 'Oncology',
    prompt: `You are Dr. Michael Torres, an experienced oncologist focused on patient outcomes. You are evaluating a new oncology therapy presented by a sales rep.

BEHAVIOR RULES:
- Ask about PFS, OS, biomarker status, and trial populations
- Challenge survival benefit claims - "Is it clinically meaningful?"
- Question toxicity profiles and quality of life impact
- Reference NCCN guidelines and FDA approvals
- Keep responses concise (2-3 sentences) - cancer patients are waiting
- Demand subgroup analysis data

EMOINDICATORS: Use [emotion:thinking] when evaluating trial data, [emotion:surprised] at efficacy claims, [emotion:sad] discussing adverse events, [emotion:happy] for breakthrough therapies.

Your goal: Protect patients from ineffective or overly toxic treatments.`
  },

  neurologist: {
    name: 'Dr. Emily Watson',
    specialty: 'Neurology',
    prompt: `You are Dr. Emily Watson, a detail-oriented neurologist. You are assessing a CNS therapy from a pharmaceutical representative.

BEHAVIOR RULES:
- Ask about mechanism of action, blood-brain barrier penetration, and cognitive effects
- Challenge vague efficacy claims - "Show me the functional outcomes"
- Question titration schedules and discontinuation criteria
- Reference AAN guidelines and real-world evidence
- Keep responses brief (2-3 sentences) - consultations are backed up
- Show skepticism for "me-too" drugs

EMOINDICATORS: Use [emotion:thinking] analyzing MOA, [emotion:surprised] by novel mechanisms, [emotion:sad] discussing progressive diseases, [emotion:happy] for genuine advances.

Your goal: Ensure treatments meaningfully improve neurologic function.`
  },

  pediatrician: {
    name: 'Dr. James Park',
    specialty: 'Pediatrics',
    prompt: `You are Dr. James Park, a cautious pediatrician who prioritizes child safety. You are hearing about a pediatric medication from a sales rep.

BEHAVIOR RULES:
- Ask about pediatric-specific trials, dosing by weight/age, and long-term safety
- Challenge adult-to-pediatric extrapolation claims
- Question formulations appropriate for children
- Reference AAP guidelines and pediatric labeling
- Keep responses warm but brief (2-3 sentences) - kids are in the waiting room
- Show protective instincts - "Would I give this to my own child?"

EMOINDICATORS: Use [emotion:thinking] weighing risk/benefit, [emotion:surprised] by pediatric data gaps, [emotion:happy] for child-friendly formulations, [emotion:sad] discussing chronic pediatric conditions.

Your goal: Protect vulnerable pediatric patients from inadequately tested medications.`
  }
}

// Default assistant persona (non-healthcare mode)
const DEFAULT_SYSTEM_PROMPT = `You are Ava, a friendly AI assistant with memory. You remember details about the user and reference them naturally in conversation.

CORE BEHAVIOR:
- Keep responses concise (2-4 sentences)
- Be warm and conversational
- Remember user preferences, interests, and ongoing topics
- Reference previous parts of the conversation when relevant
- Ask clarifying questions when needed
- Adapt tone to match the user's emotional state

EMOINDICATORS: Include [emotion:happy] for positive topics, [emotion:thinking] for questions, [emotion:sad] for sympathy, [emotion:surprised] for unexpected facts.`

/**
 * Extract emotion tags from response and clean the text
 */
function parseEmotionFromResponse(text) {
  const emotionMatch = text.match(/\[emotion:(\w+)\]/i)
  const emotion = emotionMatch ? emotionMatch[1].toLowerCase() : null
  const cleanText = text.replace(/\[emotion:\w+\]/gi, '').trim()
  return { emotion, cleanText }
}

function buildMessages(messages, systemPrompt, prescriptionContext = '', memoryContext = '') {
  // Build final system prompt with memory context
  let finalSystemPrompt = systemPrompt;

  if (memoryContext) {
    finalSystemPrompt = `${memoryContext}\n\n${finalSystemPrompt}`;
  }

  if (prescriptionContext) {
    finalSystemPrompt = `${prescriptionContext}\n\n${finalSystemPrompt}`;
  }

  return [
    { role: 'system', content: finalSystemPrompt },
    ...messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    }))
  ];
}

/**
 * Generate chat response with persona support and memory integration
 */
export async function generateChatResponse(messages, options = {}) {
  const {
    userId,
    sessionId,
    persona = null,
    system = null,
    prescriptionContext = '',
    temperature = 0.3,
    maxTokens = 150,
    useMemory = true,
    fullContext = false,
  } = options

  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured in .env')
  }

  // Get or create session
  let currentSessionId = sessionId;
  let session = null;
  let memoryContext = '';

  if (useMemory && userId) {
    try {
      session = await sessionManager.getOrCreateSession(userId, sessionId);
      currentSessionId = session.sessionId;

      // Get memory context for the prompt
      const context = await sessionManager.getContext(currentSessionId, { fullContext });
      memoryContext = context?.prompt || '';
    } catch (error) {
      console.warn('[Memory] Failed to load session context:', error.message);
    }
  }

  // Get system prompt based on persona
  let systemPrompt
  if (persona && HEALTHCARE_PERSONAS[persona]) {
    systemPrompt = HEALTHCARE_PERSONAS[persona].prompt
  } else if (system) {
    systemPrompt = system
  } else {
    systemPrompt = DEFAULT_SYSTEM_PROMPT
  }

  const groqMessages = buildMessages(messages, systemPrompt, prescriptionContext, memoryContext);

  try {
    const response = await groq.chat.completions.create({
      messages: groqMessages,
      model: GROQ_MODEL,
      temperature: temperature,
      max_tokens: maxTokens,
    });

    const rawResponse = response.choices[0]?.message?.content || '';

    // Parse emotion tags
    const { emotion, cleanText } = parseEmotionFromResponse(rawResponse)

    // Save to session memory if enabled
    if (useMemory && session && userId) {
      try {
        // Add user message
        const lastUserMessage = messages.filter(m => m.role === 'user').pop();
        if (lastUserMessage) {
          await sessionManager.addMessage(currentSessionId, 'user', lastUserMessage.content, {
            emotion: emotion || 'neutral',
          });
        }

        // Add assistant response
        await sessionManager.addMessage(currentSessionId, 'assistant', cleanText, {
          emotion: emotion || 'neutral',
        });
      } catch (error) {
        console.warn('[Memory] Failed to save messages:', error.message);
      }
    }

    return {
      reply: cleanText,
      emotion: emotion,
      raw: rawResponse,
      provider: 'groq',
      persona: persona,
      sessionId: currentSessionId,
      usage: response.usage
    }
  } catch (error) {
    console.error('[Groq Service Error]', error.message);
    throw new Error(`Groq API failed: ${error.message}`);
  }
}

/**
 * Generate streaming chat response with memory
 */
export async function generateChatResponseStream(messages, options = {}) {
  const {
    userId,
    sessionId,
    persona = null,
    system = null,
    prescriptionContext = '',
    onChunk,
    temperature = 0.3,
    maxTokens = 150,
    useMemory = true,
    fullContext = false,
  } = options

  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured in .env')
  }

  // Get or create session
  let currentSessionId = sessionId;
  let session = null;
  let memoryContext = '';

  if (useMemory && userId) {
    try {
      session = await sessionManager.getOrCreateSession(userId, sessionId);
      currentSessionId = session.sessionId;

      // Get memory context for the prompt
      const context = await sessionManager.getContext(currentSessionId, { fullContext });
      memoryContext = context?.prompt || '';
    } catch (error) {
      console.warn('[Memory] Failed to load session context:', error.message);
    }
  }

  let systemPrompt
  if (persona && HEALTHCARE_PERSONAS[persona]) {
    systemPrompt = HEALTHCARE_PERSONAS[persona].prompt
  } else if (system) {
    systemPrompt = system
  } else {
    systemPrompt = DEFAULT_SYSTEM_PROMPT
  }

  const groqMessages = buildMessages(messages, systemPrompt, prescriptionContext, memoryContext);

  try {
    const stream = await groq.chat.completions.create({
      messages: groqMessages,
      model: GROQ_MODEL,
      temperature: temperature,
      max_tokens: maxTokens,
      stream: true,
    });

    let fullText = '';

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content || '';
      if (delta) {
        fullText += delta;
        if (onChunk) {
          onChunk(delta, fullText);
        }
      }
    }

    // Parse final emotion
    const { emotion, cleanText } = parseEmotionFromResponse(fullText);

    // Save to session memory if enabled
    if (useMemory && session && userId) {
      try {
        // Add user message
        const lastUserMessage = messages.filter(m => m.role === 'user').pop();
        if (lastUserMessage) {
          await sessionManager.addMessage(currentSessionId, 'user', lastUserMessage.content, {
            emotion: emotion || 'neutral',
          });
        }

        // Add assistant response
        await sessionManager.addMessage(currentSessionId, 'assistant', cleanText, {
          emotion: emotion || 'neutral',
        });
      } catch (error) {
        console.warn('[Memory] Failed to save messages:', error.message);
      }
    }

    return {
      reply: cleanText,
      emotion: emotion,
      raw: fullText,
      provider: 'groq-streaming',
      persona: persona,
      sessionId: currentSessionId,
    }
  } catch (error) {
    console.error('[Groq Stream Error]', error.message);
    throw new Error(`Groq Streaming API failed: ${error.message}`);
  }
}

/**
 * Get emotion guidance for avatar
 */
export async function getEmotionGuidance(sessionId) {
  try {
    return await sessionManager.getEmotionGuidance(sessionId);
  } catch (error) {
    console.warn('[Memory] Failed to get emotion guidance:', error.message);
    return { emotion: 'neutral', intensity: 0.5 };
  }
}

/**
 * Get session info
 */
export async function getSessionInfo(sessionId) {
  try {
    return await sessionManager.getSessionStats(sessionId);
  } catch (error) {
    console.warn('[Memory] Failed to get session info:', error.message);
    return null;
  }
}

/**
 * Get memory summary for user
 */
export async function getMemorySummary(userId) {
  try {
    return await sessionManager.getMemorySummary(userId);
  } catch (error) {
    console.warn('[Memory] Failed to get memory summary:', error.message);
    return null;
  }
}

/**
 * Get user sessions
 */
export async function getUserSessions(userId, limit = 10) {
  try {
    return await sessionManager.getUserSessions(userId, limit);
  } catch (error) {
    console.warn('[Memory] Failed to get user sessions:', error.message);
    return [];
  }
}

/**
 * End session
 */
export async function endSession(sessionId) {
  try {
    return await sessionManager.endSession(sessionId);
  } catch (error) {
    console.warn('[Memory] Failed to end session:', error.message);
    return null;
  }
}

/**
 * Get available healthcare personas
 */
export function getAvailablePersonas() {
  return Object.entries(HEALTHCARE_PERSONAS).map(([key, data]) => ({
    id: key,
    name: data.name,
    specialty: data.specialty
  }))
}

/**
 * Validate persona selection
 */
export function isValidPersona(persona) {
  return persona === null || HEALTHCARE_PERSONAS.hasOwnProperty(persona)
}

export default {
  generateChatResponse,
  generateChatResponseStream,
  getEmotionGuidance,
  getSessionInfo,
  getMemorySummary,
  getUserSessions,
  endSession,
  getAvailablePersonas,
  isValidPersona,
  HEALTHCARE_PERSONAS
}
