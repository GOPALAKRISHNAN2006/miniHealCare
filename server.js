/**
 * miniHealthCare NGO Chat Assistant
 * ──────────────────────────────────
 * A lightweight Express server that triages user inquiries for a
 * healthcare NGO.  It detects emergencies, answers volunteering
 * questions, redirects medical queries, and keeps every response
 * simple, friendly, and free of clinical advice.
 */

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───
app.use(express.json());
app.use(express.static(path.join(__dirname, "static")));

// ──────────────────────────────────────────────
// Keywords used for classification
// ──────────────────────────────────────────────
const EMERGENCY_KEYWORDS = [
  "urgent", "accident", "blood", "emergency", "severe", "critical",
  "unconscious", "not breathing", "heart attack", "stroke", "choking",
  "bleeding", "collapsed", "dying", "overdose", "seizure",
];

const VOLUNTEER_KEYWORDS = [
  "volunteer", "volunteering", "sign up", "register", "join",
  "help out", "contribute", "participate", "enroll", "enrollment",
];

const MEDICAL_KEYWORDS = [
  "symptom", "diagnosis", "treatment", "medicine", "medication",
  "prescription", "doctor", "sick", "disease", "infection",
  "pain", "fever", "cough", "headache", "health advice",
  "medical", "illness", "condition", "therapy", "cure",
  "hospital", "clinic", "checkup", "check-up",
];

const CONTACT_KEYWORDS = [
  "contact", "phone", "email", "address", "reach", "call",
  "location", "office", "hours", "schedule",
];

const GREETING_KEYWORDS = [
  "hello", "hi", "hey", "good morning", "good afternoon",
  "good evening", "greetings", "howdy",
];

// ──────────────────────────────────────────────
// Response templates
// ──────────────────────────────────────────────
const RESPONSES = {
  emergency:
    "⚠ This seems urgent. Please contact emergency services immediately.\n\n" +
    "• Call your local emergency number (e.g. 911 / 112 / 999).\n" +
    "• If someone is with the person, ask them to stay and provide basic aid.\n" +
    "• Do NOT move an injured person unless they are in immediate danger.",

  volunteer:
    "Thank you for your interest in volunteering with us! 💚\n\n" +
    "Here is how you can get started:\n" +
    "1. Visit our registration page or contact our volunteer coordinator.\n" +
    "2. Fill out the volunteer application form with your details and availability.\n" +
    "3. Attend a short orientation session (usually 1–2 hours).\n" +
    "4. Once approved, you will be matched with a program that fits your skills.\n\n" +
    "No prior medical experience is required for most roles. " +
    "We welcome anyone with a willingness to help!",

  medical:
    "We understand you may have health-related concerns. " +
    "For your safety, we are not able to provide medical advice.\n\n" +
    "Here is what we recommend:\n" +
    "• Contact your local healthcare provider or family doctor.\n" +
    "• Visit a nearby clinic or community health centre.\n" +
    "• Call a health helpline in your area for professional guidance.\n\n" +
    "If this is an emergency, please call your local emergency number right away.",

  contact:
    "You can reach our team through the following channels:\n\n" +
    "📧 Email:   support@minihealthcare.org\n" +
    "📞 Phone:   +1-800-HEALTH (example)\n" +
    "🏢 Office:  123 Care Avenue, Suite 4, Wellness City\n" +
    "🕐 Hours:   Mon – Fri, 9 AM – 5 PM (local time)\n\n" +
    "Feel free to reach out — we are happy to help!",

  greeting:
    "Hello! Welcome to the miniHealthCare NGO assistant. 😊\n\n" +
    "I can help you with:\n" +
    "• Volunteering — learn how to sign up and get involved.\n" +
    "• Patient support — find the right resources for care.\n" +
    "• Contact info — reach our team.\n" +
    "• Emergency guidance — get directed to the right help fast.\n\n" +
    "How can I help you today?",

  fallback:
    "Thanks for reaching out! I am not sure I understood your question.\n\n" +
    "Here are some things I can help with:\n" +
    "• Volunteering opportunities\n" +
    "• Finding healthcare support resources\n" +
    "• NGO contact information\n" +
    "• Emergency guidance\n\n" +
    "Could you rephrase your question or pick one of the topics above?",
};

// ──────────────────────────────────────────────
// Classification helpers
// ──────────────────────────────────────────────

/**
 * Check whether `text` contains any keyword from the list
 * (case-insensitive, whole-word match).
 */
function contains(text, keywords) {
  const lower = text.toLowerCase();
  return keywords.some((kw) => {
    const pattern = new RegExp("\\b" + kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
    return pattern.test(lower);
  });
}

/**
 * Classify a user message into a supported category.
 * Priority: emergency > medical > volunteer > contact > greeting > fallback
 */
function classify(message) {
  if (contains(message, EMERGENCY_KEYWORDS)) return "emergency";
  if (contains(message, MEDICAL_KEYWORDS))   return "medical";
  if (contains(message, VOLUNTEER_KEYWORDS)) return "volunteer";
  if (contains(message, CONTACT_KEYWORDS))   return "contact";
  if (contains(message, GREETING_KEYWORDS))  return "greeting";
  return "fallback";
}

// ──────────────────────────────────────────────
// Routes
// ──────────────────────────────────────────────

// Serve the chat UI
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "static", "index.html"));
});

// Chat API endpoint
app.post("/chat", (req, res) => {
  const message = (req.body.message || "").trim();

  if (!message) {
    return res.json({ reply: "Please type a message so I can help you. 😊" });
  }

  const category = classify(message);
  const reply = RESPONSES[category];
  return res.json({ category, reply });
});

// ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`miniHealthCare server running on http://localhost:${PORT}`);
});
