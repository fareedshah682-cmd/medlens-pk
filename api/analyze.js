import { GoogleGenAI, Type } from '@google/genai';
import fs from 'fs';
import path from 'path';

// Helper to reliably resolve GEMINI_API_KEY from environment, request, or local .env
function getApiKey(req, body) {
  if (req?.headers?.['x-gemini-api-key']) {
    return req.headers['x-gemini-api-key'].trim();
  }
  if (body?.apiKey && typeof body.apiKey === 'string') {
    return body.apiKey.trim();
  }
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) {
    return process.env.GEMINI_API_KEY.trim();
  }
  if (process.env.VITE_GEMINI_API_KEY && process.env.VITE_GEMINI_API_KEY.trim()) {
    return process.env.VITE_GEMINI_API_KEY.trim();
  }

  // Attempt reading from .env.local or .env in project root
  const candidateFiles = ['.env.local', '.env', '../.env.local', '../.env'];
  for (const rel of candidateFiles) {
    try {
      const full = path.resolve(process.cwd(), rel);
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, 'utf8').trim();
        const m = text.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
        if (m && m[1]) {
          const val = m[1].trim().replace(/^["']|["']$/g, '');
          if (val) return val;
        }
        // If user accidentally pasted the raw key without variable name
        if (text && !text.includes('\n') && (text.startsWith('AQ.') || text.startsWith('AIza'))) {
          return text.trim();
        }
      }
    } catch {
      // ignore
    }
  }

  return null;
}

// Exact JSON schema for Gemini structured output
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    documentType: {
      type: Type.STRING,
      enum: ['Prescription', 'Lab Report'],
    },
    summaryEnglish: {
      type: Type.STRING,
    },
    summaryRomanUrdu: {
      type: Type.STRING,
    },
    interactionWarnings: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          severity: {
            type: Type.STRING,
            enum: ['High', 'Moderate'],
          },
          drugs: {
            type: Type.STRING,
          },
          warning: {
            type: Type.STRING,
          },
        },
        required: ['severity', 'drugs', 'warning'],
      },
    },
    medicines: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          brandName: { type: Type.STRING },
          activeSalt: { type: Type.STRING },
          purpose: { type: Type.STRING },
          morning: { type: Type.BOOLEAN },
          afternoon: { type: Type.BOOLEAN },
          night: { type: Type.BOOLEAN },
          foodInstruction: { type: Type.STRING },
          duration: { type: Type.STRING },
          pakistaniGenericAlternative: { type: Type.STRING },
        },
        required: [
          'brandName',
          'activeSalt',
          'purpose',
          'morning',
          'afternoon',
          'night',
          'foodInstruction',
          'duration',
          'pakistaniGenericAlternative',
        ],
      },
    },
    abnormalLabs: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          testName: { type: Type.STRING },
          value: { type: Type.STRING },
          status: {
            type: Type.STRING,
            enum: ['Low', 'High'],
          },
          meaning: { type: Type.STRING },
        },
        required: ['testName', 'value', 'status', 'meaning'],
      },
    },
  },
  required: [
    'documentType',
    'summaryEnglish',
    'summaryRomanUrdu',
    'interactionWarnings',
    'medicines',
    'abnormalLabs',
  ],
};

const SYSTEM_INSTRUCTION = `You are a licensed clinical pharmacist assistant in Pakistan specializing in decoding handwritten and printed Pakistani doctor prescriptions, clinical diagnostic lab reports, and medication regimens with high clinical precision.

Context & Guidelines for Pakistani Healthcare:
1. Document Type: Classify the document accurately as either "Prescription" or "Lab Report".
2. Pakistani Brand & Generic Drugs:
   - Identify Pakistani brand names (e.g., Augmentin, Panadol, Risek, Velosef, Zestril, Glucophage, Lipiget, etc.) and extract their active pharmaceutical salt (e.g., Amoxicillin + Clavulanic Acid, Paracetamol, Omeprazole, Cephradine, Lisinopril, Metformin, Atorvastatin).
   - Suggest affordable, accessible, and reputable Pakistani generic alternatives manufactured locally by DRAP-registered companies (e.g., Getz, Searle, CCL, Highnoon, Ferozsons, Sami, Martin Dow).
3. Dosage Schedule & Timing:
   - Interpret doctor frequency notations such as '1+0+1' (morning and night), '1+1+1' (morning, afternoon, night), '0+0+1' (night only), 'OD' (once daily), 'BD/BID' (twice daily), 'TDS/TID' (thrice daily), 'QID' (4 times daily), 'SOS/PRN' (as needed).
   - Set the boolean flags for morning, afternoon, and night accurately.
   - Food instructions: Specify if the medicine should be taken before food ("Qabl-az-taam" / empty stomach) or after food ("Baad-az-taam" / with meal).
4. Roman Urdu Summary (summaryRomanUrdu):
   - Provide an empathetic, clear, and reassuring explanation in conversational Roman Urdu (Pakistani conversational Urdu in English script) explaining what the medicines are for, how to take them, when to take them, precautions, and test findings so the patient and their family can easily understand.
5. English Summary (summaryEnglish):
   - Provide a clear, professional clinical summary in English explaining the diagnoses, overall regimen, and clinical findings.
6. Drug Interactions & Warnings:
   - Identify any high or moderate drug-drug interactions, contraindications, duplicate therapies, or clinical warnings.
7. Abnormal Lab Results:
   - If the document is a lab report (CBC, LFT, RFT, Lipid Profile, Blood Sugar, HbA1c, etc.), extract tests that fall outside normal reference ranges as "Low" or "High" along with their clinical meaning in simple terms.
8. Output Format:
   - Return ONLY a valid JSON object strictly conforming to the requested schema. Do not wrap in markdown fences or include explanatory text outside the JSON.`;

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      error: 'Method Not Allowed. Expected POST request.',
    });
  }

  try {
    // Parse JSON body if needed
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request body.' });
      }
    } else if (!body && typeof req.on === 'function') {
      body = await new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', () => {
          try {
            resolve(raw ? JSON.parse(raw) : {});
          } catch (e) {
            reject(e);
          }
        });
        req.on('error', reject);
      }).catch(() => null);
    }

    if (!body || typeof body !== 'object') {
      return res.status(400).json({
        error: 'Invalid request body. Expected JSON object with imageBase64 and mimeType.',
      });
    }

    const { imageBase64, mimeType } = body;

    // Validate imageBase64
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({
        error: 'Missing or invalid imageBase64. A valid base64-encoded string is required.',
      });
    }

    // Validate mimeType
    if (!mimeType || typeof mimeType !== 'string') {
      return res.status(400).json({
        error: 'Missing or invalid mimeType. A valid media MIME type string is required (e.g., image/jpeg, image/png, application/pdf).',
      });
    }

    // Strip data URI scheme prefix if present
    const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '').trim();
    if (!cleanBase64) {
      return res.status(400).json({
        error: 'Empty imageBase64 payload provided.',
      });
    }

    // Ensure GEMINI_API_KEY is available
    const apiKey = getApiKey(req, body);
    if (!apiKey) {
      return res.status(500).json({
        error: 'Server configuration error: GEMINI_API_KEY is not configured in .env.local or environment.',
      });
    }

    // Initialize Google Gen AI client
    const ai = new GoogleGenAI({ apiKey });

    // Call Gemini 4 Hydrogen (with fallback to gemini-2.5-flash if needed)
    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType.trim().toLowerCase(),
            },
          },
          {
            text: 'Analyze this Pakistani medical document (prescription or diagnostic lab report). Extract all clinical details adhering strictly to the system instruction and schema.',
          },
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: responseSchema,
          temperature: 0.1,
        },
      });
    } catch (primaryModelErr) {
      console.warn('gemini-4-hydrogen model failed, attempting gemini-2.5-flash:', primaryModelErr.message);
      response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType.trim().toLowerCase(),
            },
          },
          {
            text: 'Analyze this Pakistani medical document (prescription or diagnostic lab report). Extract all clinical details adhering strictly to the system instruction and schema.',
          },
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: responseSchema,
          temperature: 0.1,
        },
      });
    }

    let rawText = response.text;
    if (!rawText) {
      const candidate = response.candidates?.[0];
      const part = candidate?.content?.parts?.[0];
      rawText = part?.text;
    }

    if (!rawText) {
      throw new Error('Gemini model did not return any text response.');
    }

    // Remove any accidental markdown code fences
    const cleanJson = rawText.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
    const result = JSON.parse(cleanJson);

    return res.status(200).json(result);
  } catch (error) {
    console.error('Error in /api/analyze:', error);
    return res.status(500).json({
      error: 'Failed to analyze medical document.',
      message: error.message || 'An internal error occurred during processing.',
    });
  }
}
