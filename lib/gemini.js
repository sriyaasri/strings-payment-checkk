// Shared by the two API routes: the Gemini request with retries, and the request limit.
const LIMIT = 12, hits = new Map(), BACKUP_MODEL = 'gemini-3.1-flash-lite';

async function askModel(model, { system, parts, schema, check }, key, ms) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST', signal: AbortSignal.timeout(ms),
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: schema }
    })
  });
  if (!res.ok) throw new Error(res.status === 429 ? 'limit' : `gemini_${res.status}`);
  const data = await res.json();
  const out = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  return check(JSON.parse(out));
}

// Google is sometimes overloaded for a moment. Try the model twice, then a second model, within 25 seconds in total.
// A wrong key or a bad request fails the same way every time, so those are not repeated.
export async function askJson(request, key = process.env.GEMINI_API_KEY) {
  if (!key) throw new Error('no_key');
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite', end = Date.now() + 25000;
  let first;
  for (const [i, m] of [model, model, BACKUP_MODEL].entries()) {
    if (i === 1 && first.message === 'limit') continue; // the limit is per model, so go straight to the second one
    if (i) await new Promise(r => setTimeout(r, 500));
    const left = end - Date.now();
    if (left < 1000) break;
    try { return await askModel(m, request, key, Math.min(left, request.ms || 10000)); }
    catch (e) {
      first ??= e; // report the original problem, not the backup's
      if (/^(no_key|gemini_4\d\d)$/.test(e.message)) break;
    }
  }
  throw first;
}

export function checkLimit(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const now = Date.now(), recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (hits.size > 5000) hits.clear();
  recent.push(now); hits.set(ip, recent);
  if (recent.length > LIMIT) throw new Error('limit');
}

// Log the reason only. Never log the conversation, the pictures or the key.
export function failReason(e) {
  const reason = e.name === 'TimeoutError' ? 'timeout' : e instanceof SyntaxError ? 'bad_reply' : /^(no_key|limit|bad_reply|gemini_\d+)$/.test(e.message) ? e.message : 'network';
  console.error('AI check unavailable:', reason);
  return reason;
}
