const programmePatterns = [
  ["btech-cybersecurity", /\bcyb(?:er|re)[ -]*(?:security|securty|secuirty)\b|साइबर\s*सिक्योरिटी|સાયબર\s*સિક્યુરિટી/u],
  ["btech-aiml", /\baiml\b|\bai\s*(?:&|and|\/)?\s*ml\b|\bartificial intelligence (?:and|&) machine learning\b|\bmachine learning\b/u],
  ["btech-datascience", /\b(?:data science|data scince|datascience)\b/u],
  ["btech-marine", /\bmarine (?:eng(?:ineering|g)?|btech)\b/u],
  ["bsc-nautical", /\bb\s*\.?\s*sc\.?\s+nautical\b|\bnautical science\b/u],
  ["dns-nautical", /\bdns\b|\bdiploma (?:in )?nautical\b/u],
  ["bba-maritime", /\bbba\b.*\b(?:maritime|shipping|port)\b|\b(?:maritime|shipping|port)\b.*\bbba\b/u],
  ["mba-analytics", /\bmba\b.*\b(?:analytics|business ai)\b|\b(?:business analytics|ba\s*(?:&|and)\s*ai)\b/u],
  ["mba-maritime", /\bmba\b.*\b(?:maritime|shipping|logistics|port)\b|\b(?:maritime|shipping|logistics|port)\b.*\bmba\b/u],
  ["mba-general", /\b(?:mba general|general mba)\b|\bmba\s*\(\s*general\s*\)/u],
  ["bba-aviation", /\baviation(?: management)?\b/u],
  ["btech-cse", /\bcse\b|\bcomputer science(?: and engineering)?\b/u],
];

const concepts = [
  ["intake", /\b(?:seats?|seat matrix|intake|capacity|vacanc(?:y|ies))\b|सीट|सीटें|બેઠક|સીટ/u],
  ["fees", /\b(?:fees?|tuition|charges?|cost|kharcha|kitne paise|mess fee|fees? structure)\b|फीस|शुल्क|ફી|શુલ્ક/u],
  ["aid", /\b(?:scholarships?|scholarshp|financial aid|education loan|student loan)\b|छात्रवृत्ति|शिक्षा ऋण|શિષ્યવૃત્તિ|શૈક્ષણિક લોન/u],
  ["refund", /\b(?:refund|cancell?ation|withdrawal)\b|रिफंड|વળતર|રિફંડ/u],
  ["eligibility", /\b(?:eligib\w*|elgibility|marks|percentage|percent|pcm|12th|12 pass|entrance|jee|imu.?cet|cut.?off|kitn[aei] (?:marks|number)|apply kar sak)\b|पात्रता|योग्यता|प्रतिशत|લાયકાત|ટકા/u],
  ["duration", /\b(?:duration|years?|months?|how long|kitn[aei] saa?l)\b|अवधि|साल|વર્ષ|અવધિ/u],
  ["syllabus", /\b(?:syllabus|curriculum|semester(?:.wise)?|subjects?|modules?)\b|पाठ्यक्रम|અભ્યાસક્રમ/u],
  ["hostel", /\b(?:hostel|hostle|hostal|accommodation|mess|room|residence|dorm)\b|छात्रावास|हॉस्टल|હોસ્ટેલ|છાત્રાલય/u],
  ["placement", /\b(?:plac[e]?ments?|package|salary|ctc|recruiters?|jobs?)\b|प्लेसमेंट|पैकेज|પ્લેસમેન્ટ|પેકેજ/u],
  ["deadline", /\b(?:deadline|last date|closing date|apply by|admission dates?)\b|अंतिम तिथि|છેલ્લી તારીખ/u],
  ["apply", /\b(?:admissions?|admision|apply|application|docum[e]?nts|counsell?ing|registration|admission open|admission kab|form kaise|kaise apply)\b|आवेदन|प्रवेश|અરજી|પ્રવેશ/u],
  ["transport", /\b(?:transport(?:ation)?|bus|shuttle|pickup)\b|बस|પરિવહન|બસ/u],
  ["library", /\b(?:library|libary|opac|koha)\b|पुस्तकालय|લાઇબ્રેરી|પુસ્તકાલય/u],
  ["contact", /\b(?:address|location|where.*campus|email|phone|contact|kahan|kidhar)\b|पता|कहाँ|સરનામું|ક્યાં/u],
  ["career", /\b(?:career|internships?|mentoring|career development|cdc)\b|करियर|કારકિર્દી/u],
  ["campus", /\b(?:facilities|lab(?:oratories|s)?|recreation|sports|campus|gym)\b|परिसर|कैंपस|કેમ્પસ/u],
  ["partners", /\b(?:partners?(?:hips?)?|ibm|sas|fffai|acacia|collaborations?)\b/u],
  ["catalogue", /\b(?:catalogue|programmes|programs|courses|ug|pg|undergraduate|postgraduate)\b/u],
];

const restrictToLocalTopic = new Set(["hostel", "placement", "transport", "library", "contact", "campus", "career", "catalogue"]);
const programmeFollowUps = new Set(["intake", "fees", "aid", "eligibility", "duration", "syllabus", "deadline", "apply", "refund", "placement", "partners"]);
const normalize = (text) => text.normalize("NFKC").toLowerCase();

export function identifyProgrammes(text) {
  const segments = normalize(text).split(/\b(?:vs\.?|versus|compared (?:to|with)|and what about)\b|\band(?=\s+(?:btech|b\.?\s*sc|bba|mba|dns|diploma)\b)/u);
  return [...new Set(segments.flatMap((part) => {
    const matches = programmePatterns.filter(([, pattern]) => pattern.test(part)).map(([id]) => id);
    return matches.filter((id) => !(id === "btech-cse" && matches.some((match) => ["btech-cybersecurity", "btech-aiml", "btech-datascience"].includes(match)))
      && !(id === "bsc-nautical" && matches.includes("dns-nautical") && !/\bb\s*\.?\s*sc\b/u.test(part)));
  }))];
}

export function analyzeQuery(message, history = []) {
  const text = normalize(message);
  const intents = concepts.filter(([, pattern]) => pattern.test(text)).map(([intent]) => intent);
  const explicit = identifyProgrammes(text);
  let programmes = explicit;
  const contextual = /\b(?:what about|and|its|that|this|it|same|there|kitn[aei])\b|उसके|उसकी|તેના|તેની/u.test(text);
  const independentTopic = intents.some((intent) => restrictToLocalTopic.has(intent) && !(intent === "placement" && contextual));
  if (!explicit.length && !independentTopic && intents.some((intent) => programmeFollowUps.has(intent))) {
    for (const turn of history.slice().reverse()) {
      if (turn.role !== "user") continue;
      const previous = identifyProgrammes(turn.content);
      if (previous.length) {
        if (previous.length === 1) programmes = previous;
        break;
      }
      const independent = concepts.some(([intent, pattern]) => restrictToLocalTopic.has(intent) && pattern.test(normalize(turn.content)));
      if (independent) break;
    }
  }
  return { intents, programmes, explicit: Boolean(explicit.length) };
}
