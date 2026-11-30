import assert from "node:assert/strict";
import { test } from "node:test";
import { analyzeQuery } from "../server/chat/query.js";
import { retrieveEvidence, records } from "../server/chat/knowledge.js";
import { gapReply } from "../server/chat/gaps.js";
import { conversationalReply } from "../server/chat/conversation.js";
import { answerQuestion } from "../server/chat/answer.js";

const programmeCases = [
  ["btech-cse", "CSE", "computer science and engineering"],
  ["btech-cybersecurity", "cyber securty", "B.Tech CSE Cyber Security"],
  ["btech-aiml", "AIML", "B.Tech AI & ML"],
  ["btech-datascience", "data scince", "B.Tech CSE Data Science"],
  ["btech-marine", "marine eng", "B.Tech Marine Engineering"],
  ["bsc-nautical", "BSc Nautical Science", "nautical science"],
  ["dns-nautical", "DNS", "Diploma in Nautical Science"],
  ["bba-maritime", "BBA shipping", "BBA Maritime Management"],
  ["mba-analytics", "MBA business analytics", "BA & AI"],
  ["mba-maritime", "MBA shipping", "MBA Maritime Management"],
  ["mba-general", "general MBA", "MBA (General)"],
];
const scopeCases = [
  ["clg fees", "fees", "fees"],
  ["hostle available?", "hostel", "hostel"],
  ["library timings", "library", "library"],
  ["libary hours", "library", "library"],
  ["admission open?", "apply", "updates"],
  ["how do I pay the application fee?", "apply", "application"],
  ["What scans are needed for PG admission?", "apply", "documents"],
  ["admission documnts", "apply", "documents"],
  ["what are your campus labs?", "campus", "campus"],
  ["transport available?", "transport", "contact"],
  ["bus pickup times", "transport", "contact"],
  ["placement package", "placement", "career"],
  ["job support", "placement", "career"],
  ["CDC mentoring", "career", "career"],
  ["which industry partners?", "partners", "partners"],
  ["when is the last date?", "deadline", "updates"],
  ["कैंपस कहाँ है?", "contact", "contact"],
  ["प्रवेश फॉर्म कैसे भरें?", "apply", "application"],
  ["છાત્રાલય છે?", "hostel", "hostel"],
  ["ફી કેટલી છે?", "fees", "fees"],
  ["scholarshp milti hai?", "aid", "fees"],
  ["पुस्तकालय कब खुलता है?", "library", "library"],
  ["refund or withdrawal policy", "refund", "online-refund-terms"],
  ["What is the office phone?", "contact", "contact"],
  ["Tell me about UG courses", "catalogue", "catalogue"],
  ["admision kab open?", "apply", "updates"],
];
const comparisons = [
  ["CSE vs cyber security", ["btech-cse", "btech-cybersecurity"]],
  ["MBA General versus MBA Maritime", ["mba-general", "mba-maritime"]],
  ["Marine engineering compared with DNS", ["btech-marine", "dns-nautical"]],
  ["BSc Nautical Science vs Diploma in Nautical Science", ["bsc-nautical", "dns-nautical"]],
  ["AI & ML vs data science", ["btech-aiml", "btech-datascience"]],
];
const gaps = [
  ["cyber security seats", "intake", "Cyber Security", "en"],
  ["cse fees", "fees", "Computer Science", "en"],
  ["how many seats are there?", "intake", "Cyber Security", "en"],
  ["what about fees?", "fees", "Cyber Security", "en"],
  ["placement package", "placement", "Career Development Cell", "en"],
  ["bus route and cost?", "transport", "transport", "en"],
  ["MBA General deadline", "deadline", "MBA", "en"],
  ["what scholarship do I get?", "aid", "scholarships", "en"],
  ["સાયબર સિક્યુરિટી ફી કેટલી છે?", "fees", "સાય", "gu"],
  ["साइबर सिक्योरिटी की सीटें?", "intake", "सीट", "hi"],
  ["give semester-wise cyber security syllabus", "syllabus", "curriculum highlights", "en"],
];

for (const [id, casual, full] of programmeCases) {
  for (const [question, history] of [
    ["Tell me about " + full, []],
    [casual + " fees", []],
    ["Duration?", [{ role: "user", content: full }]],
    ["How much percentage required?", [{ role: "user", content: full }, { role: "user", content: "What about fees?" }]],
    ["How many seats?", [{ role: "user", content: full }, { role: "user", content: "Duration?" }, { role: "user", content: "Fees?" }]],
    [casual + " eligibility?", []],
  ]) {
    test(id + " · " + question, () => {
      assert.deepEqual(analyzeQuery(question, history).programmes, [id]);
      const evidence = retrieveEvidence(question, history);
      assert.ok(evidence.some((record) => record.id === id + "-overview"));
      assert.ok(evidence.some((record) => record.id === id + "-eligibility"));
    });
  }
}

for (const [question, intent, id] of scopeCases) {
  test(question, () => {
    assert.ok(analyzeQuery(question).intents.includes(intent));
    assert.ok(retrieveEvidence(question).some((record) => record.id === id));
  });
}

for (const [question, expected] of comparisons) {
  test(question, () => {
    assert.deepEqual(analyzeQuery(question).programmes, expected);
    assert.ok(expected.every((id) => retrieveEvidence(question).some((record) => record.id === id + "-overview")));
  });
}

for (const [question, intent, expected, language] of gaps) {
  test("Gap · " + question, () => {
    const query = analyzeQuery(question, [{ role: "user", content: "Tell me about B.Tech Cyber Security" }]);
    assert.ok(query.intents.includes(intent));
    const result = gapReply(question, query, records, language);
    assert.ok(result?.sources.length);
    assert.equal(result.language, language);
    const pattern = language === "gu" ? /\p{Script=Gujarati}/u : language === "hi" ? /सीट/u : new RegExp(expected, "i");
    assert.match(result.answer, pattern);
    assert.doesNotMatch(result.answer, /₹\s*\d|\b\d+\s+seats\b/i);
  });
}

for (const [question, language] of [["Hii", "en"], ["Who are you?", "en"], ["Thank u!", "en"], ["Bye", "en"], ["नमस्ते", "hi"], ["આભાર", "gu"]]) {
  test(question, () => assert.equal(conversationalReply(question, language)?.language, language));
}

for (const [question, language] of [["Where is Mehsana campus?", "en"], ["ગુજરાતમાં કેટલા અભ્યાસક્રમ છે?", "gu"], ["गुजरात का एडमिशन कब है?", "hi"]]) {
  test(question, async () => {
    const result = await answerQuestion(question, [], language, AbortSignal.timeout(1000));
    assert.equal(result.found, false);
    assert.deepEqual(result.sources, []);
  });
}

test("Unrelated hostel topic clears earlier programme", () => {
  assert.deepEqual(analyzeQuery("What are the fees?", [{ role: "user", content: "DNS" }, { role: "user", content: "Hostel available?" }]).programmes, []);
});

test("Hostel fees stay separate from programme fees", () => {
  assert.deepEqual(analyzeQuery("What about hostel fees?", [{ role: "user", content: "DNS" }]).programmes, []);
});

test("General fees do not name the catalogue as a programme", () => {
  const question = "clg fees";
  assert.doesNotMatch(gapReply(question, analyzeQuery(question), records, "en").answer, /Academic Programs/);
});

test("Sources and record identifiers are valid", () => {
  assert.equal(new Set(records.map(({ id }) => id)).size, records.length);
  assert.ok(records.every(({ url, collectedAt }) => collectedAt &&
    ["www.ganpatuniversitygoa.in", "admissiongoa.ganpatuniversity.ac.in"].includes(new URL(url).hostname)));
});

for (const [question, expected, history] of [
  ["What is its duration?", /Cyber Security.*4 years/s, [{role:"user",content:"B.Tech Cyber Security"},{role:"user",content:"Seats?"}]],
  ["How long are B.Tech CSE vs B.Tech Marine Engineering?", /Computer Science.*4 years.*Marine Engineering.*4 years/s, []],
  ["Refund terms for online registration", /non-refundable.*written policy/s, []],
  ["Hostle available?", /twin-sharing.*current room availability/s, []],
  ["કેમ્પસ ક્યાં છે?", /Nagoa–Verna.*403722/s, []],
]) {
  test("Verified answer · " + question, async () => {
    const answer = await answerQuestion(question, history, question.includes("કેમ્પસ") ? "gu" : "en", AbortSignal.timeout(1000));
    assert.match(answer.answer, expected);
    assert.ok(answer.sources.length);
  });
}
