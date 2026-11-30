import { records } from "./goaRecords.js";
import { analyzeQuery } from "./query.js";

export { records };

const stop = new Set("a an and are can could for how i in is me of on or please tell the to what when where which who with you ganpat university goa about information details".split(" "));
const aliases = [
  [/undergraduates?|स्नातक|સ્નાતક/gu, "ug undergraduate"],
  [/postgraduates?|स्नातकोत्तर|અનુસ્નાતક/gu, "pg postgraduate"],
  [/पाठ्यक्रम|कोर्स|अभ्यासक्रम|અભ્યાસક્રમ|કોર્સ/gu, "programme curriculum"],
  [/पात्रता|योग्यता|લાયકાત|પાત્રતા/gu, "eligibility requirements"],
  [/प्रवेश|दाखिला|એડમિશન|પ્રવેશ/gu, "admissions"],
  [/आवेदन|अप्लाई|અરજી/gu, "apply application"],
  [/फीस|शुल्क|ફી|શુલ્ક/gu, "fee tuition"],
  [/छात्रवृत्ति|स्कॉलरशिप|શિષ્યવૃત્તિ|સ્કોલરશિપ/gu, "scholarship"],
  [/छात्रावास|हॉस्टल|होस्टल|હોસ્ટેલ|છાત્રાલય/gu, "hostel accommodation"],
  [/पुस्तकालय|लाइब्रेरी|પુસ્તકાલય|લાઇબ્રેરી/gu, "library"],
  [/परिसर|कैंपस|કેમ્પસ/gu, "campus"],
  [/सुविधा(?:एँ|एं)?|સુવિધાઓ?/gu, "facilities"],
  [/पता|स्थान|कहाँ|સરનામું|ક્યાં|સ્થળ/gu, "address location"],
  [/संपर्क|फोन|ईमेल|સંપર્ક|ફોન|ઈમેલ|ઇમેઇલ/gu, "contact phone email"],
  [/प्लेसमेंट|नौकरी|પ્લેસમેન્ટ|નોકરી/gu, "placement career"],
  [/उद्देश्य|दृष्टि|मिशन|દૃષ્ટિ|મિશન/gu, "vision mission objectives"],
  [/एमबीए|એમબીએ/gu, "mba"], [/बी\s*टेक|બી\s*ટેક/gu, "btech"],
  [/समुद्री|मैरीटाइम|દરિયાઈ|મેરિટાઇમ/gu, "marine maritime nautical"],
  [/कंप्यूटर|કમ્પ્યુટર/gu, "computer cse"],
  [/\bb[\s.-]+tech\b/gu, "btech"], [/\bb[\s.-]+sc\b/gu, "bsc"],
  [/\baiml\b|\bai\s*(?:&|and)\s*ml\b/gu, "ai machine learning"],
];

function tokens(value) {
  let normalized = value.normalize("NFKC").toLowerCase();
  for (const [pattern, hint] of aliases) normalized = normalized.replace(pattern, (match) => match + " " + hint + " ");
  return (normalized.match(/[\p{L}\p{M}\p{N}]+/gu) || [])
    .filter((token) => token.length > 1 && !stop.has(token))
    .map((token) => token.replace(/^(?:programs?|programmes|courses?)$/, "programme").replace(/^(?:fees|charges)$/, "fee"));
}

const documents = records.map((record) => {
  const words = tokens(record.title + " " + record.pageTitle + " " + record.category + " " + record.text);
  const terms = new Map();
  for (const word of words) terms.set(word, (terms.get(word) || 0) + 1);
  return { record, terms, length: words.length };
});
const averageLength = documents.reduce((total, doc) => total + doc.length, 0) / documents.length;
const vocabulary = new Map();
for (const { terms } of documents) {
  for (const term of terms.keys()) vocabulary.set(term, (vocabulary.get(term) || 0) + 1);
}

function oneEdit(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) return oneEdit(b, a);
  const index = [...a].findIndex((char, i) => char !== b[i]);
  if (index === -1) return b.length === a.length + 1;
  if (a.length !== b.length) return a.slice(index) === b.slice(index + 1);
  return a.slice(index + 1) === b.slice(index + 1)
    || (a[index] === b[index + 1] && a[index + 1] === b[index] && a.slice(index + 2) === b.slice(index + 2));
}

function corrected(term) {
  if (vocabulary.has(term) || !/^[a-z]{5,}$/.test(term)) return term;
  const candidates = [...vocabulary.keys()].filter((word) => /^[a-z]+$/.test(word) && oneEdit(term, word));
  return candidates.length === 1 ? candidates[0] : term;
}

export function rankRecords(query) {
  const queryTerms = [...new Set(tokens(query).map(corrected))];
  const frequencies = queryTerms.map((term) => ({ term, count: vocabulary.get(term) || 0 }));
  return documents.map(({ record, terms, length }) => {
    const score = frequencies.reduce((total, { term, count }) => {
      const hits = terms.get(term) || 0;
      const idf = Math.log(1 + (documents.length - count + 0.5) / (count + 0.5));
      return total + idf * hits * 2.2 / (hits + 1.2 * (0.25 + 0.75 * length / averageLength));
    }, 0);
    return { record, score };
  }).sort((a, b) => b.score - a.score);
}

const orientation = ["catalogue", "application", "contact", "campus", "about", "fees"];
const concepts = {
  intake: ["catalogue", "application"], fees: ["fees", "application"], aid: ["fees"],
  refund: ["online-refund-terms"], eligibility: ["catalogue", "documents"], duration: ["catalogue"],
  syllabus: ["catalogue", "brochure"], hostel: ["hostel"], placement: ["career", "internships"],
  deadline: ["updates", "application"], apply: ["application", "documents", "portal", "updates"],
  transport: ["contact", "campus"], library: ["library"], contact: ["contact", "faculty-contact"],
  campus: ["campus", "virtual-tour", "life"], career: ["career", "internships"],
  partners: ["partners"], catalogue: ["catalogue", "faculty"],
};

export function retrieveEvidence(question, history = [], query = analyzeQuery(question, history)) {
  const previous = history.filter((turn) => turn.role === "user").at(-1)?.content || "";
  const contextScores = new Map(rankRecords(previous).map(({ record, score }) => [record.id, score]));
  const topicIds = new Set(query.intents.flatMap((intent) => concepts[intent] || []));
  const matchingProgrammes = records.filter(({ programmeId }) => query.programmes.includes(programmeId));
  const shortFollowUp = tokens(question).length <= 3 && !query.intents.length;
  const ranked = rankRecords(question).map(({ record, score }) => ({
    record,
    score: score + (topicIds.has(record.id) ? 8 : 0)
      + (matchingProgrammes.includes(record) ? 12 : 0)
      + (matchingProgrammes.includes(record) && record.category === "eligibility" && query.intents.includes("eligibility") ? 4 : 0)
      + (shortFollowUp ? .3 * contextScores.get(record.id) : 0),
  })).sort((a, b) => b.score - a.score);
  const selected = ranked.filter(({ score }) => score > 0).slice(0, 8).map(({ record }) => record);
  return [...new Map([...matchingProgrammes, ...selected, ...records.filter(({ id }) => topicIds.has(id) || orientation.includes(id))].map((record) => [record.id, record])).values()];
}
