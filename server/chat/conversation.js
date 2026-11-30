const replies = {
  en: {
    greeting: "Hello! Welcome to Ganpat University Goa. I’m your AI assistant. How can I help you today?",
    identity: "I’m GUNi Goa Assistant, here to help you explore programmes, admissions, campus facilities and student life at Ganpat University Goa.",
    thanks: "You’re welcome! Feel free to ask if you have another question about Ganpat University Goa.",
    farewell: "Goodbye! Come back anytime if you have questions about Ganpat University Goa.",
  },
  hi: {
    greeting: "नमस्ते! गणपत यूनिवर्सिटी गोवा में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?",
    identity: "मैं गणपत यूनिवर्सिटी गोवा का AI सहायक हूँ। आप मुझसे पाठ्यक्रम, प्रवेश और परिसर के बारे में पूछ सकते हैं।",
    thanks: "आपका स्वागत है! गणपत यूनिवर्सिटी गोवा के बारे में कोई और सवाल हो तो पूछें।",
    farewell: "अलविदा! गणपत यूनिवर्सिटी गोवा के बारे में सवाल हों तो फिर पूछें।",
  },
  gu: {
    greeting: "નમસ્તે! ગણપત યુનિવર્સિટી ગોવામાં આપનું સ્વાગત છે. હું તમને કેવી રીતે મદદ કરી શકું?",
    identity: "હું ગણપત યુનિવર્સિટી ગોવાનો AI સહાયક છું. તમે મને અભ્યાસક્રમો, પ્રવેશ અને કેમ્પસ વિશે પૂછી શકો છો.",
    thanks: "આપનું સ્વાગત છે! ગણપત યુનિવર્સિટી ગોવા વિશે બીજો પ્રશ્ન હોય તો પૂછો.",
    farewell: "આવજો! ગણપત યુનિવર્સિટી ગોવા વિશે પ્રશ્ન હોય તો ફરી પૂછજો.",
  },
};

const intents = [
  ["greeting", /^(?:h+i+|h+y+|hell+o+|he+y+|good (?:morning|afternoon|evening)|namaste|namaskar|kem cho|how are you|नमस्ते|नमस्कार|प्रणाम|नमस्ते जी|નમસ્તે|નમસ્કાર|કેમ છો)(?: (?:there|guni|assistant|bot))?$/u],
  ["identity", /^(?:who (?:are you|r u)|what (?:are you|is your name|can you do)|introduce yourself|आप कौन हैं|तुम कौन हो|आपका नाम क्या है|તમે કોણ છો|તમારું નામ શું છે)$/u],
  ["thanks", /^(?:thanks(?: a lot| so much)?|thank (?:you|u)(?: so much| very much)?|thx|ty|dhanyavad|धन्यवाद|शुक्रिया|આભાર|ખૂબ આભાર)$/u],
  ["farewell", /^(?:bye+|good ?bye|see you(?: later)?|good night|alvida|अलविदा|फिर मिलेंगे|आवजो|આવજો|ફરી મળીશું)$/u],
];

export function conversationalReply(message, language) {
  const normalized = message.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ").trim().replace(/\s+/g, " ");
  const match = intents.find(([, pattern]) => pattern.test(normalized));
  if (match) return { answer: replies[language][match[0]], sources: [], language, found: true, cached: false };
  return null;
}
