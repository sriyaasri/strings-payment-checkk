// npm run eval            phrase matching only
// npm run eval -- --ai    Gemini, using your key. Add --wait=8 if you hit the free limit, --set=held-out to run half.
import { readFileSync, writeFileSync } from 'node:fs';
import { decide, phraseMatch } from '../public/engine.js';
try { process.loadEnvFile(); } catch {}
const ai = process.argv.includes('--ai'), arg = k => process.argv.find(a => a.startsWith(`--${k}=`))?.split('=')[1];
const { askGemini } = await import('../api/analyze.js');
const cases = JSON.parse(readFileSync('data/cases.json')).filter(c => !arg('set') || c.set === arg('set'));
// Every case gets the same ordinary payment, so only the conversation can change the result.
const payment = { payee: 'Test', amount: 1000, usual: 5000, newPayee: true }, answers = { contacted: true, secret: false, call: false };
const wait = ms => new Promise(r => setTimeout(r, ms)), rows = [];
for (const [i, c] of cases.entries()) {
  let a;
  if (ai) { if (i) await wait(1000 * (arg('wait') || 4)); try { a = await askGemini(c.text); } catch (e) { console.log(`#${c.id} not checked: ${e.message}`); if (e.message === 'no_key') process.exit(1); continue; } }
  else a = phraseMatch(c.text);
  const level = decide({ payment, answers, analysis: a }).level;
  rows.push({ ...c, level, found: a.type });
  if ((c.label === 'scam') === (level === 'allow')) console.log(`#${c.id} ${c.set} ${c.label} ${c.type} got ${level}`);
}
const report = { method: ai ? 'gemini' : 'phrases', checked: rows.length, of: cases.length };
for (const set of ['tune', 'held-out']) {
  const s = rows.filter(r => r.set === set && r.label === 'scam'), g = rows.filter(r => r.set === set && r.label === 'genuine');
  report[set] = { scamsCaught: `${s.filter(r => r.level !== 'allow').length}/${s.length}`, scamsPaused: `${s.filter(r => r.level === 'pause').length}/${s.length}`, falseAlarms: `${g.filter(r => r.level !== 'allow').length}/${g.length}` };
}
console.log(report);
if (process.argv.includes('--save')) writeFileSync(`data/results-${report.method}.json`, JSON.stringify(report, null, 1) + '\n');
