export type VoiceQuery =
  | 'pending'
  | 'weekly-earnings'
  | 'monthly-earnings'
  | 'total-earnings'
  | 'advance-total'
  | 'received-total'
  | 'daily-wage'
  | 'days-worked'
  | 'employer-balances'
  | 'last-payment'
  | 'weekly-summary'
  | 'unknown';

export type ParsedVoiceCommand = {
  query: VoiceQuery;
  workDays?: number;
  dailyWage?: number;
  paymentAmount?: number;
  paymentKind?: 'Advance' | 'Salary';
  employerName?: string;
  workDescription?: string;
  date?: string;
  isWageUpdate: boolean;
  isReminder: boolean;
};

const numberWords: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90,
  'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6,
  'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10, 'ఒకటి': 1, 'రెండు': 2,
  'మూడు': 3, 'నాలుగు': 4, 'ఐదు': 5, 'ఆరు': 6, 'ఏడు': 7,
  'ఎనిమిది': 8, 'తొమ్మిది': 9, 'పది': 10,
};

const numberPattern = '(?:\\d[\\d,]*|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|एक|दो|तीन|चार|पांच|पाँच|छह|सात|आठ|नौ|दस|ఒకటి|రెండు|మూడు|నాలుగు|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది)';

function parseNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const numeric = Number(value.replace(/,/g, ''));
  if (Number.isFinite(numeric)) return numeric;
  const words = value.toLowerCase().split(/[\s-]+/);
  const total = words.reduce((sum, word) => sum + (numberWords[word] ?? Number.NaN), 0);
  return Number.isFinite(total) ? total : undefined;
}

function captureNumber(text: string, patterns: RegExp[]): number | undefined {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    const value = parseNumber(match?.[1]);
    if (value !== undefined) return value;
  }
  return undefined;
}

export function parseVoiceCommand(text: string, employerNames: string[] = []): ParsedVoiceCommand {
  const normalized = text.trim().toLowerCase();
  const asksQuestion = /[?]/.test(normalized) || /\b(how much|how many|which employer|show my|give me my|check my|what is|what's)\b/.test(normalized) || /(कितना|कितनी|कितने|कौन|दिखाओ|क्या|ఎంత|ఎన్ని|ఏది|చూపించు|ఎవరు)/.test(normalized);
  let query: VoiceQuery = 'unknown';

  if (/\b(pending|owe|owed|outstanding|balance)\b|बकाया|बाकी|బకాయి|పెండింగ్/.test(normalized)) query = 'pending';
  else if (/\b(last payment|latest payment|most recent payment)\b|आखिरी भुगतान|చివరి చెల్లింపు/.test(normalized)) query = 'last-payment';
  else if (/\b(advance|advances)\b|अग्रिम|एडवांस|అడ్వాన్స్/.test(normalized) && asksQuestion) query = 'advance-total';
  else if (/\b(earn|earned|earnings|income)\b|कमाई|कमाया|आय|సంపాదన|ఆదాయం/.test(normalized) && /\b(week|weekly)\b|इस सप्ताह|इस हफ्ते|ఈ వారం/.test(normalized)) query = 'weekly-earnings';
  else if (/\b(weekly summary|week summary|this week|weekly)\b|साप्ताहिक सारांश|ఈ వారం/.test(normalized) && asksQuestion) query = 'weekly-summary';
  else if (/\b(days worked|working days|attendance)\b|कितने दिन|कार्य-दिवस|काम किया|పనిదినాలు|ఎన్ని రోజులు/.test(normalized) && asksQuestion) query = 'days-worked';
  else if (/\b(which employer|employer owes|who owes)\b|कौन सा नियोक्ता|कौन देता है|ఏ యజమాని|ఎవరు చెల్లించాలి/.test(normalized)) query = 'employer-balances';
  else if (/\b(month|monthly)\b|इस महीने|मासिक|ఈ నెల/.test(normalized) && asksQuestion) query = 'monthly-earnings';
  else if (/\b(earn|earned|earnings|income|total)\b|कमाई|कमाया|आय|సంపాదన|ఆదాయం/.test(normalized) && asksQuestion) query = 'total-earnings';
  if (/\b(daily wage|wage per day|rate per day)\b|दैनिक मजदूरी|रोज़ की मजदूरी|రోజువారీ వేతనం/.test(normalized) && asksQuestion) query = 'daily-wage';
  if (/\b(received|payments received|how much was paid)\b|कितना प्राप्त|कितना मिला|ఎంత అందింది|ఎంత చెల్లించారు/.test(normalized) && asksQuestion && !/\badvance\b|अग्रिम|एड్వांस|అడ్వాన్స్/.test(normalized)) query = 'received-total';

  const workDays = captureNumber(normalized, [
    new RegExp(`(?:^|\\s)(${numberPattern})\\s+(?:(?:working\\s+)?days?|दिनों?|दिन|कार्य\\s*दिवस|రోజులు?|పనిదినాలు)(?=\\s|$|[,.!?])`, 'i'),
    new RegExp(`\\b(?:for|worked)\\s+(${numberPattern})\\s+(?:days?|दिनों?|రోజులు?)`, 'i'),
  ]);
  const dailyWage = captureNumber(normalized, [
    new RegExp(`(?:\\b(?:daily\\s+wage|wage|rate)\\s+(?:is|of|at|to|per\\s+day)?\\s*|दैनिक मजदूरी\\s*(?:है|का)?\\s*|मजदूरी\\s*(?:है|का)?\\s*|वेतन\\s*(?:है|का)?\\s*|రోజువారీ వేతనం\\s*|వేతనం\\s*|జీతం\\s*)(?:₹|rs\\.?\\s*)?(${numberPattern})(?=\\s|$|[,.!?])`, 'i'),
    new RegExp(`\\b(?:₹|rs\\.?\\s*)?(${numberPattern})\\s+(?:rupees?\\s+)?per\\s+day\\b`, 'i'),
  ]);
  const paymentAmount = captureNumber(normalized, [
    new RegExp(`(?:\\b(?:received|paid|advance(?:\\s+payment)?|salary(?:\\s+payment)?|payment)(?:\\s+(?:an?|the|of|is|was|as|for))?\\s+|मिले\\s+|मिला\\s+|प्राप्त\\s+|अग्रिम\\s+|చెల్లింపు\\s+|అడ్వాన్స్\\s+|అందుకున్నది\\s+)(?:₹|rs\\.?\\s*)?(${numberPattern})(?=\\s|$|[,.!?])`, 'i'),
    new RegExp(`(?:₹|rs\\.?\\s*)?(${numberPattern})\\s+(?:rupees?|रुपये|रुपए|రూపాయలు)\\s+(?:as\\s+(?:an?\\s+)?)?(?:an?\\s+)?(?:advance|payment|salary|अग्रिम|भुगतान|అడ్వాన్స్|చెల్లింపు)`, 'i'),
  ]);

  const employerName = employerNames.find(name => normalized.includes(name.toLowerCase()));
  const weekday = normalized.match(/\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/);
  const isReminder = /\b(remind|reminder)\b|याद दिलाओ|గుర్తు చేయి|రిమైండర్/.test(normalized);
  const isWageUpdate = /\b(update|change|set)\b|बदलें|अपडेट|మార్చు|అప్‌డేట్/.test(normalized) && /\b(daily wage|wage|rate)\b|दैनिक मजदूरी|वेतन|రోజువారీ వేతనం|జీతం/.test(normalized);
  const paymentKind = /\badvance\b|अग्रिम|एड్వांस|అడ్వాన్స్/.test(normalized) ? 'Advance' : paymentAmount !== undefined ? 'Salary' : undefined;

  const description = text.match(/\b(?:work description\s*(?:is|:)?|work was|job was|task was)\s+([^.;]+)/i)?.[1]?.trim();

  return {
    query,
    workDays,
    dailyWage,
    paymentAmount,
    paymentKind,
    employerName,
    workDescription: description || undefined,
    date: weekday?.[1],
    isWageUpdate,
    isReminder,
  };
}
