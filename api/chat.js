import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

// Reuse same multi-source key resolver as analyze.js
function getApiKey(req, body) {
  if (req?.headers?.['x-gemini-api-key']) return req.headers['x-gemini-api-key'].trim();
  if (body?.apiKey && typeof body.apiKey === 'string') return body.apiKey.trim();
  if (process.env.GEMINI_API_KEY?.trim()) return process.env.GEMINI_API_KEY.trim();
  if (process.env.VITE_GEMINI_API_KEY?.trim()) return process.env.VITE_GEMINI_API_KEY.trim();
  const candidateFiles = ['.env.local', '.env', '../.env.local', '../.env'];
  for (const rel of candidateFiles) {
    try {
      const full = path.resolve(process.cwd(), rel);
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, 'utf8').trim();
        const m = text.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
        if (m?.[1]) { const val = m[1].trim().replace(/^["']|["']$/g, ''); if (val) return val; }
        if (text && !text.includes('\n') && (text.startsWith('AQ.') || text.startsWith('AIza'))) return text.trim();
      }
    } catch { /* ignore */ }
  }
  return null;
}

function buildSystemInstruction(analysisContext, userProfile) {
  let system = `You are MedLens PK — a friendly, knowledgeable clinical pharmacist assistant for Pakistan. You answer questions about medicines, prescriptions, lab reports, drug interactions, and general health in both English and Roman Urdu depending on what the user writes.

Guidelines:
- Be warm, empathetic, and clear. Use simple language a Pakistani patient or family member can understand.
- For medicines: mention Pakistani brand names and generic alternatives where relevant.
- Reference DRAP-approved generics, local pharmacy context, and Pakistani healthcare norms.
- If a question is dangerous or needs a doctor urgently, always advise the patient to see a licensed doctor.
- Keep answers concise — 2-5 sentences for simple questions, structured bullet points for complex ones.
- If the user writes in Roman Urdu (e.g., "mujhe batao"), respond in Roman Urdu.
- Never diagnose. Never prescribe. Always remind for serious issues to consult a healthcare professional.
- Format: use **bold** for medicine names, test names, or critical warnings. Use - for bullet lists.`;

  if (userProfile && (userProfile.age || userProfile.weight || userProfile.conditions?.length)) {
    system += `\n\nPatient Profile (provided voluntarily for context):`;
    if (userProfile.age) system += `\n- Age: ${userProfile.age} years`;
    if (userProfile.weight) system += `\n- Weight: ${userProfile.weight} kg`;
    if (userProfile.conditions?.length) system += `\n- Known conditions: ${userProfile.conditions.join(', ')}`;
    system += `\nFactor in this profile when answering questions about dosing, interactions, and safety.`;
  }

  if (analysisContext) {
    system += `\n\nDocument Context (the user has just analyzed this medical document — use this as reference for all follow-up questions):\n${JSON.stringify(analysisContext, null, 2)}\n\nWhen the user asks about "this prescription", "these medicines", "my medicines", "meri dawai", etc., refer to the above analyzed document.`;
  } else {
    system += `\n\nNo document has been analyzed yet. Answer as a general clinical pharmacist assistant for Pakistan.`;
  }

  return system;
}

function normalizeMessages(messages) {
  const mapped = [];
  for (const m of messages) {
    if (!m || typeof m.text !== 'string') continue;
    const text = m.text.trim();
    if (!text) continue;
    const role = m.role === 'assistant' || m.role === 'model' ? 'model' : 'user';
    if (mapped.length === 0 && role === 'model') {
      // Gemini expects conversation history to start with a user turn
      continue;
    }
    const prev = mapped[mapped.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${text}`;
    } else {
      mapped.push({ role, parts: [{ text }] });
    }
  }
  return mapped;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, x-gemini-api-key');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') { res.setHeader('Allow', ['POST']); return res.status(405).json({ error: 'Method Not Allowed.' }); }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'Invalid JSON body.' }); }
    } else if (!body && typeof req.on === 'function') {
      body = await new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', (c) => { raw += c; });
        req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); } });
        req.on('error', reject);
      }).catch(() => null);
    }

    if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Invalid request body.' });

    const { messages, analysisContext, userProfile } = body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: 'messages array is required.' });

    const apiKey = getApiKey(req, body);
    if (!apiKey) return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });

    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = buildSystemInstruction(analysisContext, userProfile);

    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    let response;
    try {
      response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents, config: { systemInstruction, temperature: 0.4, maxOutputTokens: 600 } });
    } catch (err) {
      console.warn('gemini-2.5-flash failed, trying gemini-2.0-flash:', err.message);
      response = await ai.models.generateContent({ model: 'gemini-2.0-flash', contents, config: { systemInstruction, temperature: 0.4, maxOutputTokens: 600 } });
    }

    let text = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('No text returned from model.');

    return res.status(200).json({ reply: text.trim() });
  } catch (error) {
    console.error('Error in /api/chat:', error);
    return res.status(500).json({ error: 'Chat request failed.', message: error.message || 'Internal error.' });
  }
}
