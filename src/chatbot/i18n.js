import { labels } from "./legacyTranslations";

const copy = {
  en: {
    welcomeTitle: "Hello, how can I help?",
    welcome: "Ask about programmes, admissions and campus life at Ganpat University Goa.",
    statusReady: "Ready to chat", statusChecking: "Checking chat service", statusUnavailable: "Chat unavailable",
    launcherTip: "Ask about Ganpat University Goa", admissionsLink: "Email admissions",
    placeholder: "Ask about Ganpat University Goa…",
    prompts: ["What programmes are available?", "How can I apply?", "What are the eligibility criteria?", "Where is the Goa campus?"],
    unavailable: "Live chat is unavailable right now.",
    standalone: "Live chat requires the hosted website.",
    notConfigured: "The chat service has not been configured on this server.",
    openOnline: "Open online assistant",
    timeout: "The assistant took too long to respond. Try again.",
    rate: "Too many requests. Wait a moment and try again.",
    pending: "Preparing a reply",
    stopped: "Reply stopped.",
  },
  hi: {
    welcomeTitle: "नमस्ते, मैं कैसे मदद करूँ?",
    welcome: "गणपत यूनिवर्सिटी गोवा के पाठ्यक्रम, प्रवेश और परिसर के बारे में पूछें।",
    statusReady: "चैट तैयार है", statusChecking: "चैट सेवा की जाँच हो रही है", statusUnavailable: "चैट उपलब्ध नहीं",
    launcherTip: "गणपत यूनिवर्सिटी गोवा के बारे में पूछें", admissionsLink: "प्रवेश विभाग को ईमेल करें",
    placeholder: "गणपत यूनिवर्सिटी गोवा के बारे में पूछें…",
    prompts: ["कौन से पाठ्यक्रम उपलब्ध हैं?", "मैं आवेदन कैसे करूँ?", "पात्रता मानदंड क्या हैं?", "गोवा परिसर कहाँ है?"],
    unavailable: "लाइव चैट अभी उपलब्ध नहीं है।",
    standalone: "लाइव चैट के लिए वेबसाइट खोलें।",
    notConfigured: "इस सर्वर पर चैट सेवा सेट अप नहीं है।",
    openOnline: "ऑनलाइन सहायक खोलें",
    timeout: "उत्तर देने में अधिक समय लगा। फिर से कोशिश करें।",
    rate: "बहुत अधिक अनुरोध हैं। थोड़ी देर बाद फिर कोशिश करें।",
    pending: "उत्तर तैयार हो रहा है",
    stopped: "उत्तर रोक दिया गया।",
  },
  gu: {
    welcomeTitle: "નમસ્તે, હું કેવી રીતે મદદ કરી શકું?",
    welcome: "ગણપત યુનિવર્સિટી ગોવાના અભ્યાસક્રમો, પ્રવેશ અને કેમ્પસ વિશે પૂછો.",
    statusReady: "ચેટ તૈયાર છે", statusChecking: "ચેટ સેવા તપાસી રહ્યાં છીએ", statusUnavailable: "ચેટ ઉપલબ્ધ નથી",
    launcherTip: "ગણપત યુનિવર્સિટી ગોવા વિશે પૂછો", admissionsLink: "પ્રવેશ વિભાગને ઈમેલ કરો",
    placeholder: "ગણપત યુનિવર્સિટી ગોવા વિશે પૂછો…",
    prompts: ["કયા અભ્યાસક્રમો ઉપલબ્ધ છે?", "હું અરજી કેવી રીતે કરું?", "પાત્રતા માટેના માપદંડ શું છે?", "ગોવા કેમ્પસ ક્યાં આવેલું છે?"],
    unavailable: "લાઇવ ચેટ હાલમાં ઉપલબ્ધ નથી.",
    standalone: "લાઇવ ચેટ માટે વેબસાઇટ ખોલો.",
    notConfigured: "આ સર્વર પર ચેટ સેવા સેટ અપ કરવામાં આવી નથી.",
    openOnline: "ઑનલાઇન સહાયક ખોલો",
    timeout: "જવાબમાં વધુ સમય લાગ્યો. ફરી પ્રયત્ન કરો.",
    rate: "ઘણી વિનંતીઓ થઈ છે. થોડી વાર પછી ફરી પ્રયત્ન કરો.",
    pending: "જવાબ તૈયાર થઈ રહ્યો છે",
    stopped: "જવાબ અટકાવવામાં આવ્યો.",
  },
};

export const languages = ["en", "hi", "gu"];
export const translations = Object.fromEntries(languages.map((language) => [
  language, { ...labels[language], ...copy[language] },
]));
