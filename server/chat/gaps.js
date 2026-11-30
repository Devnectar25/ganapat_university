const phrases = {
  en: {
    intake: "Programme capacity and current seat availability",
    fees: "The exact fee amount or instalment schedule",
    aid: "Specific scholarships, awards or education-loan assistance",
    deadline: "The exact closing date",
    transport: "A university transport timetable, routes or charges",
    placement: "Salary packages or placement-rate figures",
    syllabus: "A complete semester-by-semester syllabus",
    missing: (label, programme) => label + " " + (programme ? "for **" + programme + "** " : "") + "could not be verified from the official Goa information.",
    next: "Please confirm with Goa admissions.",
    payments: "Applications are paid through the admissions portal. Any admission payment is specified in the offer letter.",
    career: "The Career Development Cell does offer interview preparation, mentoring and recruitment support.",
    modules: "The programme page does publish curriculum highlights.",
    admissions: "The homepage advertises the 2026–27 admission cycle without a closing date.",
  },
  hi: {
    intake: "कुल सीटों और वर्तमान उपलब्धता की जानकारी", fees: "सटीक शुल्क या किस्तों की जानकारी",
    aid: "विशिष्ट छात्रवृत्ति या शिक्षा ऋण सहायता", deadline: "आवेदन की अंतिम तिथि",
    transport: "विश्वविद्यालय की बस के मार्ग, समय या शुल्क", placement: "वेतन पैकेज या प्लेसमेंट दर के आँकड़े",
    syllabus: "पूरा सेमेस्टरवार पाठ्यक्रम",
    missing: (label, programme) => (programme ? "**" + programme + "** के लिए " : "") + label + " का आधिकारिक गोवा जानकारी से सत्यापन नहीं हो सका।",
    next: "कृपया गोवा प्रवेश कार्यालय से पुष्टि करें।",
    payments: "आवेदन शुल्क प्रवेश पोर्टल पर जमा होता है। प्रवेश शुल्क की जानकारी प्रस्ताव पत्र में दी जाती है।",
    career: "कैरियर विकास प्रकोष्ठ साक्षात्कार की तैयारी, मार्गदर्शन और भर्ती में सहायता देता है।",
    modules: "कार्यक्रम के आधिकारिक पृष्ठ पर पाठ्यक्रम के मुख्य विषय दिए गए हैं।",
    admissions: "मुखपृष्ठ पर 2026–27 प्रवेश सत्र का उल्लेख है, लेकिन अंतिम तिथि नहीं दी गई है।",
  },
  gu: {
    intake: "કુલ બેઠકો અને હાલની ઉપલબ્ધતા", fees: "ચોક્કસ ફી અથવા હપ્તાની માહિતી",
    aid: "ચોક્કસ શિષ્યવૃત્તિ અથવા શૈક્ષણિક લોન સહાય", deadline: "અરજીની છેલ્લી તારીખ",
    transport: "યુનિવર્સિટીના બસ માર્ગ, સમય અથવા ભાડું", placement: "પગાર પેકેજ અથવા પ્લેસમેન્ટ દરના આંકડા",
    syllabus: "સંપૂર્ણ સેમેસ્ટરવાર અભ્યાસક્રમ",
    missing: (label, programme) => (programme ? "**" + programme + "** માટે " : "") + label + "ની સત્તાવાર ગોવા માહિતી પરથી પુષ્ટિ થઈ શકી નથી.",
    next: "કૃપા કરીને ગોવાના પ્રવેશ વિભાગ સાથે પુષ્ટિ કરો.",
    payments: "અરજીની ફી પ્રવેશ પોર્ટલ પર ભરાય છે. પ્રવેશની ચુકવણી ઓફર પત્રમાં દર્શાવાય છે.",
    career: "કારકિર્દી વિકાસ વિભાગ ઇન્ટરવ્યૂની તૈયારી, માર્ગદર્શન અને ભરતીમાં સહાય આપે છે.",
    modules: "કાર્યક્રમના પૃષ્ઠ પર અભ્યાસક્રમના મુખ્ય વિષયો આપવામાં આવ્યા છે.",
    admissions: "મુખ્ય પૃષ્ઠ 2026–27 પ્રવેશ સત્ર દર્શાવે છે, પરંતુ છેલ્લી તારીખ આપતું નથી.",
  },
};

export function requestedGaps(message, { intents }) {
  const text = message.toLowerCase().normalize("NFKC");
  return intents.filter((intent) => {
    if (intent === "fees") return !/\b(?:how (?:do|can) i pay|payment process|where (?:do|can) i pay|how to pay)\b/u.test(text);
    if (intent === "placement") return /\b(?:package|salary|ctc|rate|highest|average|percent|guarantee)\b|पैकेज|પેકેજ/u.test(text);
    if (intent === "syllabus") return /semester|सेमेस्टर|સેમેસ્ટર/u.test(text);
    return ["intake", "aid", "deadline", "transport"].includes(intent);
  });
}

export function gapReply(message, query, records, language) {
  const gaps = requestedGaps(message, query);
  if (!gaps.length || query.programmes.length > 1) return null;
  const other = query.intents.filter((intent) => !gaps.includes(intent));
  // Let the model answer compound questions with independently verified parts.
  if (other.some((intent) => !["apply", "catalogue", "hostel", "campus"].includes(intent))) return null;
  if (other.includes("hostel") && /available|wifi|wi.fi|rooms?|accommodat/i.test(message)) return null;
  if (other.includes("apply") && /how.*apply|documents|steps/i.test(message)) return null;
  if (gaps.includes("intake") && /reserve|hold my seat|confirm my seat/i.test(message)) return null;

  const [programmeId] = query.programmes;
  const programme = programmeId
    ? records.find((record) => record.programmeId === programmeId && record.category === "programmes")
    : null;
  const byId = (id) => records.find((record) => record.id === id);
  const guidance = {
    intake: byId("catalogue"), fees: byId("fees"), aid: byId("fees"),
    deadline: byId("updates"), transport: byId("contact"),
    placement: byId("career"), syllabus: byId("catalogue"),
  };
  const copy = phrases[language];
  const remarks = gaps.map((gap) => copy.missing(copy[gap], programme?.pageTitle));
  if (gaps.includes("fees") && !other.includes("hostel")) remarks.push(copy.payments);
  if (gaps.includes("placement")) remarks.push(copy.career);
  if (gaps.includes("syllabus") && programme) remarks.push(copy.modules);
  if (gaps.includes("deadline")) remarks.push(copy.admissions);
  const evidence = [...new Map([programme, ...gaps.map((gap) => guidance[gap]), byId("contact")].filter(Boolean).map((record) => [record.url, record])).values()];
  return {
    answer: remarks.join("\n\n") + "\n\n" + copy.next,
    sources: evidence.map(({ pageTitle, url }) => ({ page_title: pageTitle, url })),
    language, found: true, cached: false,
  };
}

const selectedFacts = {
  en: {
    duration: "Duration",
    refund: "The Goa website terms say online registrations cannot be cancelled and processed payments are non-refundable under those terms. Ask Goa admissions for the written policy that applies to your payment or programme withdrawal.",
    hostel: "Ganpat University Goa advertises furnished twin-sharing hostel rooms with Wi-Fi, air conditioning, dining, and security. Ask Goa admissions about current room availability and charges.",
    aviation: "BBA (Hons.) in Aviation Management is marked **upcoming**. The Goa programme page does not confirm an open intake or a start date.",
    analyticsExams: "Accepted entrance tests for **MBA Business Analytics and AI** are CAT, MAT, CMAT, GMAT, or the university entrance test.",
    dnsCareers: "DNS can lead to deck cadet and later deck officer roles, subject to progression and qualifications. The faculty also lists shore-based roles in port management, shipping operations, and logistics.",
    units: { years: "years", or: "or", academic: "1 year academic training + 18 months on board" },
  },
  hi: {
    duration: "अवधि",
    refund: "गोवा वेबसाइट की शर्तों के अनुसार ऑनलाइन पंजीकरण रद्द नहीं किया जा सकता और संसाधित भुगतान वापस नहीं किए जाते। अपने भुगतान या पाठ्यक्रम छोड़ने पर लागू लिखित नीति के लिए गोवा प्रवेश कार्यालय से पूछें।",
    hostel: "गणपत यूनिवर्सिटी गोवा के छात्रावास में दो विद्यार्थियों के लिए सुसज्जित कमरे, वाई-फ़ाई, एसी, भोजन और सुरक्षा का उल्लेख है। वर्तमान उपलब्धता और शुल्क के लिए गोवा प्रवेश कार्यालय से पूछें।",
    aviation: "BBA (Hons.) in Aviation Management को **आगामी** बताया गया है। गोवा कार्यक्रम पृष्ठ खुले प्रवेश या आरंभ तिथि की पुष्टि नहीं करता।",
    analyticsExams: "**MBA Business Analytics and AI** के लिए CAT, MAT, CMAT, GMAT या विश्वविद्यालय की प्रवेश परीक्षा स्वीकार की जाती है।",
    dnsCareers: "DNS से योग्यता और आगे की प्रगति के आधार पर डेक कैडेट और डेक अधिकारी की भूमिकाएँ संभव हैं। संकाय बंदरगाह प्रबंधन, शिपिंग संचालन और लॉजिस्टिक्स की तट-आधारित भूमिकाएँ भी बताता है।",
    units: { years: "वर्ष", or: "या", academic: "1 वर्ष का शैक्षणिक प्रशिक्षण और जहाज़ पर 18 महीने" },
  },
  gu: {
    duration: "અવધિ",
    refund: "ગોવા વેબસાઇટની શરતો મુજબ ઑનલાઇન નોંધણી રદ કરી શકાતી નથી અને પ્રક્રિયા થઈ ગયેલી ચુકવણી પરત મળતી નથી. તમારી ચુકવણી કે અભ્યાસક્રમ છોડવા માટે લાગુ પડતી લેખિત નીતિ ગોવાના પ્રવેશ વિભાગ પાસે માંગો.",
    hostel: "ગણપત યુનિવર્સિટી ગોવા બે વિદ્યાર્થીઓ માટે સજ્જ હોસ્ટેલ રૂમ, વાઇ-ફાઇ, એસી, ભોજન અને સુરક્ષાની સુવિધા દર્શાવે છે. હાલની ઉપલબ્ધતા અને ફી માટે ગોવાના પ્રવેશ વિભાગને પૂછો.",
    aviation: "BBA (Hons.) in Aviation Management **આગામી** તરીકે દર્શાવાયો છે. ગોવાના અભ્યાસક્રમના પૃષ્ઠ પર પ્રવેશ ખુલ્યાની કે શરૂ થવાની તારીખની પુષ્ટિ નથી.",
    analyticsExams: "**MBA Business Analytics and AI** માટે CAT, MAT, CMAT, GMAT અથવા યુનિવર્સિટીની પ્રવેશ પરીક્ષા સ્વીકારાય છે.",
    dnsCareers: "DNS પછી લાયકાત અને પ્રગતિ અનુસાર ડેક કેડેટ અને ડેક અધિકારીની ભૂમિકાઓ શક્ય છે. ફેકલ્ટી પોર્ટ મેનેજમેન્ટ, શિપિંગ સંચાલન અને લોજિસ્ટિક્સમાં કિનારા આધારિત ભૂમિકાઓ પણ દર્શાવે છે.",
    units: { years: "વર્ષ", or: "અથવા", academic: "1 વર્ષનું શૈક્ષણિક તાલીમ અને જહાજ પર 18 મહિના" },
  },
};

export function verifiedFactReply(message, query, records, language) {
  const copy = selectedFacts[language];
  const result = (answer, evidence) => ({
    answer, sources: evidence.map(({ pageTitle, url }) => ({ page_title: pageTitle, url })),
    language, found: true, cached: false,
  });
  if (query.intents.length === 1 && query.intents.includes("duration") && query.programmes.length) {
    const requested = query.programmes.map((id) => records.find((record) => record.programmeId === id && record.duration && record.status !== "upcoming"));
    if (requested.every(Boolean)) {
      const durations = requested.map(({ pageTitle, duration }) => {
        const value = duration.includes("academic training") ? copy.units.academic
          : duration.replace(/\byears\b/i, copy.units.years).replace(/\bor\b/i, copy.units.or);
        return "**" + pageTitle + "** · " + value;
      });
      return result("**" + copy.duration + "**\n" + durations.join("\n"), requested);
    }
  }
  if (query.intents.includes("refund") && /\bonline registration\b/i.test(message)
      && !query.intents.some((intent) => !["refund", "apply"].includes(intent))) {
    return result(copy.refund, [records.find(({ id }) => id === "online-refund-terms")]);
  }
  if (/^(?:is (?:a |the )?)?(?:hostel|hostle|accommodation) available[?.!]*$/i.test(message.trim())) {
    return result(copy.hostel, [records.find(({ id }) => id === "hostel")]);
  }
  const [programme] = query.programmes;
  if (query.programmes.length !== 1) return null;
  if (programme === "bba-aviation" && /\b(?:currently offer|admission open|available now)\b/i.test(message)
      && query.intents.every((intent) => ["apply", "catalogue"].includes(intent))) {
    return result(copy.aviation, [records.find(({ id }) => id === "aviation-status")]);
  }
  if (programme === "mba-analytics" && /\b(?:entrance tests?|entrance exams?)\b/i.test(message)
      && !/marks|percent|degree/i.test(message) && query.intents.every((intent) => intent === "eligibility")) {
    return result(copy.analyticsExams, [records.find(({ id }) => id === "mba-analytics-eligibility")]);
  }
  if (programme === "dns-nautical" && /\b(?:jobs|career paths?|roles)\b/i.test(message)
      && query.intents.every((intent) => ["placement", "career"].includes(intent)) && !requestedGaps(message, query).length) {
    return result(copy.dnsCareers, [records.find(({ id }) => id === "dns-careers")]);
  }
  return null;
}
