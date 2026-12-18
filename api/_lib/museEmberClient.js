// Shared Meta Model API Client for Muse Ember (muse-ember-1.1)
// Endpoint: https://api.meta.ai/v1/chat/completions (OpenAI-compatible JSON + Vision)
// Server-side ONLY — uses process.env.MUSE_EMBER_API_KEY (never bundled into client/APK).

export const META_MUSE_ENDPOINT = 'https://api.meta.ai/v1/chat/completions';
export const PRIMARY_MUSE_MODEL = 'muse-ember-1.1';

function escapeControlCharsInJsonStrings(input) {
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inString) {
      if (escaped) {
        out += ch;
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        out += ch;
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inString = false;
        out += ch;
        continue;
      }
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        out += '\\r';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      out += ch;
    } else {
      if (ch === '"') inString = true;
      out += ch;
    }
  }
  return out;
}

export function safeParseJsonText(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned);
  } catch {
    let repaired = cleaned
      .replace(/,\s*([}\]])/g, '$1')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    try {
      return JSON.parse(repaired);
    } catch {
      repaired = escapeControlCharsInJsonStrings(repaired);
      try {
        return JSON.parse(repaired);
      } catch {
        return null;
      }
    }
  }
}

/**
 * Normalizes token usage telemetry returned by Meta's OpenAI-compatible Chat Completions API,
 * including prompt prefix cache hits (`cached_tokens`) when present.
 */
function extractUsageTelemetry(data) {
  const raw = data?.usage || {};
  const inputTokens = Number(raw.prompt_tokens ?? raw.input_tokens ?? 0) || 0;
  const cachedTokens =
    Number(
      raw.prompt_tokens_details?.cached_tokens ??
        raw.input_tokens_details?.cached_tokens ??
        raw.cached_tokens ??
        0
    ) || 0;
  const outputTokens = Number(raw.completion_tokens ?? raw.output_tokens ?? 0) || 0;
  const reasoningTokens =
    Number(
      raw.completion_tokens_details?.reasoning_tokens ??
        raw.output_tokens_details?.reasoning_tokens ??
        0
    ) || 0;
  const totalTokens = Number(raw.total_tokens ?? inputTokens + outputTokens) || 0;
  return { inputTokens, cachedTokens, outputTokens, reasoningTokens, totalTokens };
}

/**
 * Calls Meta's Muse Ember (muse-ember-1.1) and returns parsed JSON + usage telemetry.
 * Supports text prompts, optional systemPrompt, multimodal base64 imagePart, top_p,
 * and reasoning_effort ('minimal' | 'low' | 'medium' | 'high' | 'xhigh').
 */
export async function callMuseEmberJson({
  apiKey,
  model = PRIMARY_MUSE_MODEL,
  systemPrompt = '',
  userPrompt,
  temperature = 0.1,
  topP = undefined,
  maxTokens = 4096,
  reasoningEffort = 'low',
  timeoutMs = 22000,
  imagePart = null,
}) {
  const key = String(apiKey || '').trim();
  if (!key) {
    return { ok: false, status: 503, details: 'MUSE_EMBER_API_KEY not configured' };
  }

  const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
  const messages = [];
  if (systemPrompt && systemPrompt.trim()) {
    messages.push({ role: 'system', content: systemPrompt.trim() });
  }

  if (imagePart?.data && imagePart?.mimeType && ALLOWED_MIMES.has(String(imagePart.mimeType))) {
    const cleanData = String(imagePart.data).replace(/^data:image\/[^;]+;base64,/i, '');
    messages.push({
      role: 'user',
      content: [
        { type: 'text', text: String(userPrompt || '') },
        {
          type: 'image_url',
          image_url: { url: `data:${imagePart.mimeType};base64,${cleanData}` },
        },
      ],
    });
  } else {
    messages.push({ role: 'user', content: String(userPrompt || '') });
  }

  const body = {
    model,
    temperature,
    max_tokens: maxTokens,
    response_format: { type: 'json_object' },
    messages,
  };
  if (typeof topP === 'number' && Number.isFinite(topP)) {
    body.top_p = topP;
  }
  if (reasoningEffort) {
    body.reasoning_effort = reasoningEffort;
  }

  const controller = new AbortController();
  let timeoutId;
  try {
    timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(META_MUSE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      signal: controller.signal,
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return { ok: false, status: res.status, details: errBody };
    }

    const data = await res.json();
    const usage = extractUsageTelemetry(data);
    const content = data?.choices?.[0]?.message?.content;
    const rawText =
      typeof content === 'string'
        ? content
        : Array.isArray(content)
          ? content.map((c) => (typeof c?.text === 'string' ? c.text : '')).join('')
          : '';

    if (!rawText.trim()) {
      return {
        ok: false,
        status: 502,
        usage,
        details: `Empty Muse Ember content (finish_reason=${data?.choices?.[0]?.finish_reason || 'unknown'})`,
      };
    }

    const parsed = safeParseJsonText(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 502, usage, details: 'Malformed JSON from Muse Ember' };
    }

    return { ok: true, modelUsed: model, parsed, usage };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 504, details: `Muse Ember timed out after ${timeoutMs}ms` };
    }
    return {
      ok: false,
      status: 502,
      details: err instanceof Error ? err.message : 'Muse Ember fetch error',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Calls Meta's Muse Ember (muse-ember-1.1) for clean plain-text responses (no JSON schema).
 * Used strictly by the CONVERSATIONAL early-return branch so casual chat stays natural and fast.
 */
export async function callMuseEmberText({
  apiKey,
  model = PRIMARY_MUSE_MODEL,
  systemPrompt = '',
  userPrompt,
  temperature = 0.6,
  maxTokens = 220,
  reasoningEffort = 'minimal',
  timeoutMs = 8000,
}) {
  const key = String(apiKey || '').trim();
  if (!key) {
    return { ok: false, status: 503, details: 'MUSE_EMBER_API_KEY not configured' };
  }

  const messages = [];
  if (systemPrompt && systemPrompt.trim()) {
    messages.push({ role: 'system', content: systemPrompt.trim() });
  }
  messages.push({ role: 'user', content: String(userPrompt || '') });

  const body = {
    model,
    temperature,
    max_tokens: maxTokens,
    messages,
  };
  if (reasoningEffort) {
    body.reasoning_effort = reasoningEffort;
  }

  const controller = new AbortController();
  let timeoutId;
  try {
    timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(META_MUSE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      signal: controller.signal,
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return { ok: false, status: res.status, details: errBody };
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    const rawText =
      typeof content === 'string'
        ? content
        : Array.isArray(content)
          ? content.map((c) => (typeof c?.text === 'string' ? c.text : '')).join('')
          : '';

    const cleaned = rawText.replace(/^["'«»\s]+|["'«»\s]+$/g, '').trim();
    if (!cleaned) {
      return {
        ok: false,
        status: 502,
        details: `Empty Muse Ember text (finish_reason=${data?.choices?.[0]?.finish_reason || 'unknown'})`,
      };
    }

    return { ok: true, modelUsed: model, text: cleaned };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 504, details: `Muse Ember text timed out after ${timeoutMs}ms` };
    }
    return {
      ok: false,
      status: 502,
      details: err instanceof Error ? err.message : 'Muse Ember text fetch error',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
