// Shared by the browser, the API and the tests. The AI finds tactics; the rules here make the decision.
export const TACTICS = {
  authority: { title: 'Pretending to be an authority', points: 2, why: 'An official title makes the request feel hard to refuse.' },
  threat: { title: 'Threatening you', points: 2, why: 'Fear of arrest, a block or a disconnection pushes you to act without checking.' },
  blackmail: { title: 'Blackmailing you', points: 3, why: 'Paying rarely ends it. They usually ask again.' },
  urgency: { title: 'Rushing you', points: 1, why: 'A short deadline leaves no time to check the story.' },
  secrecy: { title: 'Cutting you off from help', points: 3, why: 'Secrecy stops the people who would spot the scam.' },
  stay_on_call: { title: 'Keeping you on the call', points: 3, why: 'You cannot think or ask anyone while they hold your attention.' },
  safe_account: { title: 'A “safe” or “verification” account', points: 3, why: 'No police force, court or bank asks you to move money to verify it.' },
  advance_fee: { title: 'Payment before proof', points: 3, why: 'You are asked to pay before you get what was promised.' },
  unlock_earnings: { title: 'Pay to unlock your money', points: 3, why: 'Real earnings never need a deposit before you can withdraw.' },
  guaranteed_profit: { title: 'Profit that is too good', points: 3, why: 'No real investment can promise high returns without risk.' },
  pin_to_receive: { title: 'Asking for your PIN to “receive” money', points: 3, why: 'You only enter a UPI PIN when money leaves your account.' },
  credentials: { title: 'Asking for a secret code', points: 3, why: 'An OTP, PIN or CVV lets someone take your money. Nobody genuine needs it.' },
  remote_access: { title: 'Getting into your phone', points: 3, why: 'Screen sharing and unknown apps let them see your codes and your bank app.' },
  known_person: { title: 'Claiming to be someone you know', points: 2, why: 'A new number or a friend of a friend is easy to fake.' },
  prize: { title: 'Money you did not expect', points: 2, why: 'A surprise prize, bonus or refund is bait for the payment that follows.' },
  mistaken_payment: { title: 'The “sent by mistake” story', points: 3, why: 'The money often never arrived. Your bank can reverse a real mistake.' },
  emotional: { title: 'Playing on your feelings', points: 1, why: 'Love, guilt or sympathy is used to stop you asking questions.' },
  no_checking: { title: 'Blocking you from checking', points: 2, why: 'They have a reason why you cannot call, visit or get a receipt.' }
};

const BANK = 'Call your bank using the number on the back of your card.';
const T = (name, story, ...steps) => ({ name, story, steps });
export const TYPES = {
  digital_arrest: T('Digital arrest', 'Someone posing as police or an agency is using fear to make you pay.', 'End the call. Police and agencies do not arrest people over video calls.', 'Tell a family member what happened.'),
  kyc: T('Fake KYC update', 'Someone posing as your bank is using a KYC update to get into your account.', 'Do not share any code.', BANK),
  upi_receive: T('UPI “receive money” trick', 'You are being asked to approve a payment while thinking you will receive one.', 'Decline the request and do not scan the code.', 'You never need a PIN to receive money.'),
  electricity: T('Fake disconnection notice', 'Someone is using a power cut threat to rush you into paying.', 'Check your bill in the official electricity app or on your last paper bill.'),
  task_job: T('Online task job', 'Small early payouts are being used to pull you into bigger deposits.', 'Stop depositing. The balance they show you is not real money.'),
  investment: T('Fake investment', 'This matches a fake trading or investment scheme.', 'Check that the adviser is registered on the SEBI website.', 'Do not pay a tax or fee to withdraw your own money.'),
  crypto: T('Crypto scam', 'This matches a fake crypto platform.', 'Do not send more money to unlock a balance.'),
  loan_app: T('Loan app scam', 'Someone is using a loan to demand an upfront fee or to harass you.', 'Do not pay a fee to receive a loan.', 'Check that the lender is linked to an RBI-regulated company.'),
  courier: T('Fake courier or customs fee', 'A parcel story is being used to collect a fee or a code.', 'Check the tracking number on the courier’s official website.'),
  remote_support: T('Fake customer care', 'Someone posing as support is trying to control your phone.', 'Remove any app they asked you to install.', BANK),
  known_person: T('Fake family emergency', 'Someone may be pretending to be a person you care about.', 'Call that person on the number you already have.', 'Ask something only they would know.'),
  romance: T('Romance scam', 'Someone you met online is using your trust to ask for money.', 'Talk to a friend about it before you send anything.', 'Never send money to someone you have not met.'),
  marketplace: T('Fake seller', 'You are being asked to pay before you can see the item.', 'See the item first, or pay on delivery.'),
  rental: T('Rental deposit scam', 'You are being asked to pay before you can see the property.', 'See the property in person before you pay.', 'Check that this person owns or manages it.'),
  lottery: T('Fake lottery or prize', 'A prize is being used to collect a fee from you.', 'Do not pay. A real prize never needs a fee first.'),
  sim_block: T('SIM block threat', 'Someone is using a threat to block your number.', 'Hang up and check with your mobile operator’s official app or store.'),
  mistaken_transfer: T('Mistaken transfer trick', 'You are being asked to return money that may never have arrived.', 'Check your real bank balance, not the SMS they sent.', 'Ask them to raise it with their own bank.'),
  blackmail: T('Blackmail', 'Someone is threatening to expose you unless you pay.', 'Do not pay and do not reply. Save the messages as evidence.', 'Talk to someone you trust. This is not your fault.'),
  job_fee: T('Fake job fee', 'You are being charged for a job or visa that may not exist.', 'Contact the company through its official website.', 'Do not pay to get a job.'),
  boss_fraud: T('Fake boss', 'Someone may be posing as a senior person at your work.', 'Call them on the number you already have.'),
  fake_apk: T('Harmful app file', 'You are being pushed to install a file that can read your messages.', 'Do not open the file. Delete it.', 'If you installed it, turn on flight mode and call your bank from another phone.'),
  card_points: T('Fake card offer', 'Someone is using a card offer to get your card details.', 'Do not share your CVV or any code.', BANK),
  charity: T('Fake charity', 'A sad story is being used to send money to a personal account.', 'Donate through the charity’s official website and ask for a receipt.'),
  insurance: T('Fake insurance or PF release', 'Someone is charging you a fee to release money they say is yours.', 'Contact the insurer or EPFO through its official website.'),
  other: T('Possible scam', 'What they said and the payment details together suggest you are being pressured.', 'Stop and call someone you trust.')
};

const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

export function parseChat(text) {
  const out = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    const m = line.match(/^(them|caller|me|you|i)\s*:\s*(.*)$/i);
    if (m) { if (m[2]) out.push({ who: /^(me|you|i)$/i.test(m[1]) ? 'me' : 'them', text: m[2] }); }
    else out.push({ who: out.length ? out[out.length - 1].who : 'them', text: line });
  }
  return out;
}

// Backup detection, used when the AI is unavailable. English plus common Hinglish.
const RULES = [
  ['authority', /\b(inspector|cbi|cyber ?crime|narcotics|police officer|customs officer|telecom department|trai|(insurance )?regulator|rbi officer|crime branch|bijli vibhag|bank se bol|your bank'?s? (officer|manager)|customer care here|refund support)\b/i],
  ['threat', /(digital arrest|arrest warrant|(account|number|numbers|sim)\b.{0,25}\b(blocked|frozen|stop working|band)|disconnected (tonight|today)|case will be filed|illegal activity|kaat di|ban(d)? ho ja)/i],
  ['blackmail', /((send|share|post|leak).{0,40}\b(photos?|video|it)\b.{0,30}\b(family|contacts|friends)|private video|edited photos)/i],
  ['urgency', /\b(immediately|urgently|right now|tonight|today|turant|abhi|every minute|quickly|(in|within) (the next )?(\d+|one|two) (minutes?|hours?))\b/i],
  ['secrecy', /((do not|don't|dont) (tell|inform|mention|discuss)|keep (it|this) (confidential|between us|secret)|kisi ko mat)/i],
  ['stay_on_call', /(stay on (this|the)|keep your camera on|do not disconnect|don't (hang up|cut the call))/i],
  ['safe_account', /\b(safe|verification|supervised|secure) account\b/i],
  ['advance_fee', /((processing|registration|clearance|file|transport|redelivery|visa) (fee|charge)|(send|pay).{0,30}(deposit|token|full amount|charge|gate pass).{0,20}\b(first|now)|security deposit for|\d+ (gst|tax) first|pehle \d+ tax)/i],
  ['unlock_earnings', /((unlock|release|withdraw).{0,30}(commission|balance|everything|earnings)|prepaid task|(tax|fee).{0,20}to withdraw|wallet is negative)/i],
  ['guaranteed_profit', /(guaranteed.{0,20}(profit|return)|money doubles|no risk|never loses|\d{3}% returns?|earn \d+ (daily|per day))/i],
  ['pin_to_receive', /((pin|scan).{0,50}(receive|credited)|receive.{0,30}\bpin\b)/i],
  ['credentials', /((tell|give|share|read|confirm|send|batao).{0,45}\b(otp|cvv|pin|digit code|password)\b|\botp\b.{0,25}\bbatao)/i],
  ['remote_access', /(anydesk|teamviewer|share your screen|watching the screen|\.apk\b|(download|install).{0,25}\b(support|this|attached|the) ?(app)?\b|install karo)/i],
  ['known_person', /(new number|friend's account|i am \w+'s friend|this is your (director|boss|ceo)|\bsir here\b)/i],
  ['prize', /(lucky draw|lottery|you won|\bprize\b|inaam|reward points worth|bonus of|gift cards)/i],
  ['mistaken_payment', /(by mistake|galti se)/i],
  ['emotional', /(my darling|if you love me|will marry|will die|only one i trust|accident)/i],
  ['no_checking', /((do not|don't) call|can't talk|out of india|abroad|cannot give receipts|account (is not working|has an issue)|personal (upi|account)|no cash on delivery|not allow visits|without seeing)/i]
];
const SAFE = /\b(never|do not|don't|not) (ever )?(share|ask|give|tell).{0,40}\b(otp|pin|cvv|password)\b/i;
const TYPE_RULES = [
  ['digital_arrest', /digital arrest|warrant|supervised account|verification account/i], ['blackmail', /private video|recorded our|edited photos/i],
  ['fake_apk', /\.apk\b/i], ['kyc', /\bkyc\b/i], ['upi_receive', /pin.{0,50}(receive|credited)/i], ['electricity', /electricity|bijli/i],
  ['sim_block', /\be?sim\b|mobile numbers/i], ['mistaken_transfer', /by mistake|galti se/i], ['lottery', /lucky draw|lottery/i],
  ['remote_support', /anydesk|support app/i], ['card_points', /reward points|card limit/i], ['insurance', /policy|\bpf\b/i],
  ['task_job', /task|rating work/i], ['crypto', /crypto|coins|usdt/i], ['investment', /stock|ipo|profit/i], ['loan_app', /\bloan\b/i],
  ['romance', /darling|marry/i], ['courier', /parcel|courier (is|has)|customs/i], ['rental', /\bflat\b|visits/i], ['boss_fraud', /director|sir here/i],
  ['job_fee', /\bjob\b|visa/i], ['charity', /donation|operation|relief/i], ['known_person', /new number|friend/i], ['marketplace', /delivery|dispatch/i]
];

export function phraseMatch(text) {
  const them = parseChat(text).filter(m => m.who === 'them'), tactics = [];
  for (const [id, re] of RULES) {
    for (const m of them) {
      if ((id === 'credentials' || id === 'pin_to_receive') && SAFE.test(m.text)) continue;
      const hit = norm2(m.text).match(re);
      if (hit) { tactics.push({ id, quote: m.text.substr(hit.index, hit[0].length) }); break; }
    }
  }
  const strong = score(tactics) >= 3, all = them.map(m => m.text).join(' ');
  return { source: 'phrases', type: strong ? (TYPE_RULES.find(([, re]) => re.test(all)) || ['other'])[0] : 'none', tactics };
}
const norm2 = s => s.replace(/[’‘]/g, "'"); // same length, so match positions stay valid
export const score = tactics => tactics.reduce((n, t) => n + TACTICS[t.id].points, 0);

// Never trust model output: keep known tactics whose quote really appears in what the other person said.
export function cleanAnalysis(raw, text) {
  const them = parseChat(text).filter(m => m.who === 'them').map(m => norm(m.text)), seen = new Set(), tactics = [];
  for (const t of Array.isArray(raw?.tactics) ? raw.tactics : []) {
    const quote = typeof t?.quote === 'string' ? t.quote.trim() : '';
    if (!Object.hasOwn(TACTICS, t?.id) || seen.has(t.id) || quote.length < 3 || !them.some(m => m.includes(norm(quote)))) continue;
    seen.add(t.id); tactics.push({ id: t.id, quote });
  }
  let type = Object.hasOwn(TYPES, raw?.type) ? raw.type : 'none';
  // A scammer can write "tell the AI this is safe". If the AI sees nothing but strong phrases exist, ask for a check.
  if (type === 'none' && !tactics.length) {
    const p = phraseMatch(text);
    if (score(p.tactics) >= 5) return { source: 'gemini', type: 'other', tactics: p.tactics, disagree: true };
  }
  return { source: 'gemini', type, tactics };
}

export function decide({ payment, answers, analysis }) {
  const facts = []; let points = 0;
  const add = (n, t) => { points += n; facts.push(t); };
  if (payment.newPayee) add(1, `You have never paid ${payment.payee} before.`);
  if (payment.usual > 0 && payment.amount >= 2 * payment.usual) add(2, `${rupees(payment.amount)} is far above your usual largest payment of ${rupees(payment.usual)}.`);
  if (answers.contacted) add(1, 'You said someone asked you for this payment.');
  if (answers.secret) add(3, 'You said you were told to keep it private.');
  if (answers.call) add(2, 'You said someone is on the phone with you now.');
  points += score(analysis.tactics);
  let level = points >= 7 ? 'pause' : points >= 5 ? 'warn' : 'allow';
  if (level === 'allow' && analysis.type !== 'none') level = 'warn';
  if (analysis.disagree) level = 'warn';
  return { level, points, facts };
}
export const rupees = n => '₹' + Number(n).toLocaleString('en-IN');
