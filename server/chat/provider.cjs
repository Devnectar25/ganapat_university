// LLM Fallback Manager with Automatic Failover, Circuit-Breaker & Key Rotation
// Supports OpenRouter (primary & free fallbacks) and Google Gemini REST API


// In-memory circuit-breaker state: Map<candidateId, { failures, cooldownUntil, cooldownSec, lastStatus, lastError }>
const circuitState = new Map();

// Helper to mask sensitive keys in logs (e.g. sk-or-v1-...3db6)

// ── 1. API KEY DISCOVERY & ROTATION ──────────────────────────────────────────

function getOpenRouterKeys() {
  const keys = [];
  if (process.env.OPENROUTER_API_KEY) keys.push(process.env.OPENROUTER_API_KEY.trim());
  if (process.env.OPENROUTER_API_KEYS) {
    process.env.OPENROUTER_API_KEYS.split(',').forEach(k => k.trim() && keys.push(k.trim()));
  }
  for (const [k, v] of Object.entries(process.env)) {
    if (/^OPENROUTER_API_KEY_\w+$/i.test(k) && typeof v === 'string' && v.trim()) {
      keys.push(v.trim());
    }
  }
  return Array.from(new Set(keys.filter(Boolean)));
}

function getGeminiKeys() {
  const keys = [];
  if (process.env.GEMINI_API_KEY) keys.push(process.env.GEMINI_API_KEY.trim());
  if (process.env.GOOGLE_API_KEY) keys.push(process.env.GOOGLE_API_KEY.trim());
  if (process.env.GEMINI_API_KEYS) {
    process.env.GEMINI_API_KEYS.split(',').forEach(k => k.trim() && keys.push(k.trim()));
  }
  if (process.env.GOOGLE_API_KEYS) {
    process.env.GOOGLE_API_KEYS.split(',').forEach(k => k.trim() && keys.push(k.trim()));
  }
  for (const [k, v] of Object.entries(process.env)) {
    if (/^(GEMINI|GOOGLE)_API_KEY_\w+$/i.test(k) && typeof v === 'string' && v.trim()) {
      keys.push(v.trim());
    }
  }
  return Array.from(new Set(keys.filter(Boolean)));
}

// ── 2. MODEL CONFIGURATION ───────────────────────────────────────────────────

function getOpenRouterModels() {
  if (process.env.OPENROUTER_MODELS) {
    const list = process.env.OPENROUTER_MODELS.split(',').map(m => m.trim()).filter(Boolean);
    if (list.length) return list;
  }
  const primary = process.env.LLM_MODEL?.trim() || 'google/gemini-2.5-flash';
  const freeFallbacks = [
    'openrouter/free',
    'google/gemma-4-26b-a4b-it:free',
    'meta-llama/llama-3.3-70b-instruct:free',
    'mistralai/mistral-7b-instruct:free',
    'qwen/qwen-2.5-72b-instruct:free'
  ];
  return Array.from(new Set([primary, ...freeFallbacks]));
}

function getGeminiModels() {
  if (process.env.GEMINI_MODELS) {
    const list = process.env.GEMINI_MODELS.split(',').map(m => m.trim()).filter(Boolean);
    if (list.length) return list;
  }
  const primary = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  const fallbacks = ['gemini-2.5-flash-lite', 'gemini-2.5-pro', 'gemini-2.5-flash'];
  return Array.from(new Set([primary, ...fallbacks]));
}

// ── 3. CANDIDATE CHAIN BUILDER ───────────────────────────────────────────────

function buildCandidateList() {
  const providers = [
    { name: 'openrouter', keys: getOpenRouterKeys(), models: getOpenRouterModels() },
    { name: 'gemini', keys: getGeminiKeys(), models: getGeminiModels() }
  ].filter(({ keys }) => keys.length);
  const candidates = [];
  const modelCount = Math.max(0, ...providers.map(({ models }) => models.length));
  const keyCount = Math.max(0, ...providers.map(({ keys }) => keys.length));

  // Try distinct models and providers before spending another attempt on the same model.
  for (let keyIndex = 0; keyIndex < keyCount; keyIndex++) {
    for (let modelIndex = 0; modelIndex < modelCount; modelIndex++) {
      for (const { name, keys, models } of providers) {
        const apiKey = keys[keyIndex];
        const model = models[modelIndex];
        if (apiKey && model) {
          candidates.push({ id: [name, model, keyIndex].join(':'), provider: name, model, apiKey });
        }
      }
    }
  }

  return candidates;
}

// ── 4. CIRCUIT-BREAKER & COOLDOWN LOGIC ───────────────────────────────────────

function isCandidateAvailable(candidateId) {
  const state = circuitState.get(candidateId);
  if (!state) return true; // Healthy / closed
  if (Date.now() >= state.cooldownUntil) {
    // Cooldown expired: move to half-open state for a trial
    return true;
  }
  return false; // In open state: cooling down
}

function recordSuccess(candidateId) {
  circuitState.delete(candidateId);
}

function recordFailure(candidateId, status) {
  let cooldownMs = 45000; // default 45s for 5xx or timeout
  if (status === 429) {
    cooldownMs = 60000; // 60s for rate limit
  } else if (status === 402) {
    cooldownMs = 300000; // 5 mins for credit exhaustion
  } else if (status === 400 || status === 404) {
    cooldownMs = 600000; // 10 mins for deprecated/not found model
  }

  const existing = circuitState.get(candidateId) || { failures: 0 };
  circuitState.set(candidateId, {
    failures: existing.failures + 1,
    cooldownUntil: Date.now() + cooldownMs,
    cooldownSec: Math.round(cooldownMs / 1000),
    lastStatus: status
  });
}

// ── 5. PROVIDER API ADAPTERS ─────────────────────────────────────────────────

// Adapter for OpenRouter (OpenAI-compatible)
async function callOpenRouter(candidate, messages, temperature, maxTokens, signal) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    redirect: "error",
    headers: {
      'Authorization': `Bearer ${candidate.apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.SITE_URL || 'http://localhost:3000',
      'X-Title': 'GUNi Goa Assistant'
    },
    body: JSON.stringify({
      model: candidate.model,
      messages,
      temperature,
      // The free router can select a model with mandatory reasoning.
      max_tokens: candidate.model === "openrouter/free" ? Math.max(1400, maxTokens) : maxTokens,
      ...(candidate.model === "openrouter/free" ? {} : { reasoning: { enabled: false } })
    }),
    signal
  });

  if (!res.ok) {
    await res.body?.cancel();
    throw Object.assign(new Error("Provider request failed"), { status: res.status });
  }

  const data = await res.json();
  const content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!content || typeof content !== 'string') {
    throw new Error('OpenRouter returned empty message content');
  }
  return content.trim();
}

// Adapter for Google Gemini REST API (v1beta generateContent)
async function callGoogleGemini(candidate, messages, temperature, maxTokens, signal) {
  // Convert OpenAI-style messages to Gemini REST format
  let systemInstruction = '';
  const contents = [];

  for (const msg of messages || []) {
    if (!msg || typeof msg.content !== 'string') continue;
    if (msg.role === 'system') {
      systemInstruction += (systemInstruction ? '\n\n' : '') + msg.content;
    } else {
      const role = msg.role === 'assistant' ? 'model' : 'user';
      // Merge consecutive identical roles to comply with Gemini requirements
      if (contents.length > 0 && contents[contents.length - 1].role === role) {
        contents[contents.length - 1].parts[0].text += '\n\n' + msg.content;
      } else {
        contents.push({
          role,
          parts: [{ text: msg.content }]
        });
      }
    }
  }

  // Gemini requires at least one user content item
  if (contents.length === 0) {
    contents.push({ role: 'user', parts: [{ text: 'Hello' }] });
  } else if (contents[0].role === 'model') {
    contents.unshift({ role: 'user', parts: [{ text: 'Hello' }] });
  }

  const payload = {
    contents,
    generationConfig: {
      temperature: Number(temperature ?? 0.2),
      maxOutputTokens: Number(maxTokens || 350),
      ...(candidate.model === "gemini-2.5-flash" ? { thinkingConfig: { thinkingBudget: 0 } } : {})
    }
  };

  if (systemInstruction) {
    payload.systemInstruction = {
      parts: [{ text: systemInstruction }]
    };
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate.model)}:generateContent`;

  const res = await fetch(endpoint, {
    method: 'POST',
    redirect: "error",
    headers: {
      "x-goog-api-key": candidate.apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal
  });

  if (!res.ok) {
    await res.body?.cancel();
    throw Object.assign(new Error("Provider request failed"), { status: res.status });
  }

  const data = await res.json();
  const candidateObj = data.candidates && data.candidates[0];

  if (!candidateObj) {
    if (data.promptFeedback && data.promptFeedback.blockReason) {
      throw new Error(`Google Gemini blocked prompt: ${data.promptFeedback.blockReason}`);
    }
    throw new Error('Google Gemini returned no candidates');
  }

  if (candidateObj.finishReason === 'SAFETY' || candidateObj.finishReason === 'RECITATION') {
    throw new Error(`Google Gemini candidate blocked: finishReason = ${candidateObj.finishReason}`);
  }

  const part = candidateObj.content && candidateObj.content.parts && candidateObj.content.parts[0];
  const content = part && part.text;
  if (!content || typeof content !== 'string') {
    throw new Error('Google Gemini returned empty candidate text');
  }
  return content.trim();
}

// ── 6. MAIN FALLBACK EXECUTION ENGINE ─────────────────────────────────────────

async function generateChatCompletion({ messages, temperature = 0.2, maxTokens = 350, signal, decode }) {
  const queue = buildCandidateList().filter(({ id }) => isCandidateAvailable(id)).slice(0, 4);
  for (const candidate of queue) {
    signal.throwIfAborted();
    const attempt = AbortSignal.any([signal, AbortSignal.timeout(9000)]);
    try {
      const complete = candidate.provider === "openrouter" ? callOpenRouter : callGoogleGemini;
      const text = await complete(candidate, messages, temperature, maxTokens, attempt);
      const result = decode(text);
      recordSuccess(candidate.id);
      return result;
    } catch (error) {
      signal.throwIfAborted();
      recordFailure(candidate.id, error.status || (attempt.aborted ? 408 : 500));
    }
  }
  throw new Error("Chat providers are unavailable");
}

module.exports = { generateChatCompletion, getOpenRouterKeys, getGeminiKeys };
