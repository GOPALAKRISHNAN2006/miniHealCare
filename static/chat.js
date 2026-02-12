/* ───────────────────────────────────────────
   miniHealthCare — Chat Client Logic
   ─────────────────────────────────────────── */

const chatBox   = document.getElementById("chatBox");
const chatForm  = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chips     = document.getElementById("chips");

// ─── Helpers ───
function scrollToBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}

function addBubble(text, sender = "bot", extraClass = "") {
  const div = document.createElement("div");
  div.classList.add("bubble", sender);
  if (extraClass) div.classList.add(extraClass);
  div.textContent = text;
  chatBox.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const el = document.createElement("div");
  el.classList.add("typing-indicator");
  el.id = "typing";
  el.innerHTML = "<span></span><span></span><span></span>";
  chatBox.appendChild(el);
  scrollToBottom();
}

function hideTyping() {
  const el = document.getElementById("typing");
  if (el) el.remove();
}

// ─── Send message to backend ───
async function sendMessage(message) {
  if (!message.trim()) return;

  addBubble(message, "user");
  showTyping();

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    hideTyping();

    const extra = data.category === "emergency" ? "emergency" : "";
    addBubble(data.reply, "bot", extra);
  } catch (err) {
    hideTyping();
    addBubble("Sorry, something went wrong. Please try again later.", "bot");
    console.error("Chat error:", err);
  }
}

// ─── Form submit ───
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = userInput.value.trim();
  if (!msg) return;
  userInput.value = "";
  sendMessage(msg);
});

// ─── Chip clicks ───
chips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const msg = chip.dataset.msg;
  if (msg) sendMessage(msg);
});

// ─── Welcome message on load ───
window.addEventListener("DOMContentLoaded", () => {
  addBubble(
    "Hello! Welcome to the miniHealthCare NGO assistant. 😊\n\n" +
    "I can help you with:\n" +
    "• Volunteering — learn how to sign up and get involved.\n" +
    "• Patient support — find the right resources for care.\n" +
    "• Contact info — reach our team.\n" +
    "• Emergency guidance — get directed to the right help fast.\n\n" +
    "How can I help you today?",
    "bot"
  );
});
