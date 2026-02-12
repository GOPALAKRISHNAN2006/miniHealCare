/* ═══════════════════════════════════════════
   miniHealthCare — Chat Client Logic
   ═══════════════════════════════════════════ */

const chatBox   = document.getElementById("chatBox");
const chatForm  = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chips     = document.getElementById("chips");
const sidebar   = document.querySelector(".sidebar");
const overlay   = document.getElementById("overlay");
const menuBtn   = document.getElementById("menuBtn");

// ─── Helpers ───

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatBox.scrollTop = chatBox.scrollHeight;
  });
}

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Create a message row with avatar + bubble + timestamp.
 * sender: "user" | "bot"
 * extraClass: optional, e.g. "emergency"
 */
function addMessage(text, sender = "bot", extraClass = "") {
  const row = document.createElement("div");
  row.classList.add("msg-row", sender);

  // Avatar
  const avatar = document.createElement("div");
  avatar.classList.add("avatar", sender === "bot" ? "bot-avatar" : "user-avatar");
  avatar.textContent = sender === "bot" ? "💚" : "👤";

  // Bubble
  const bubble = document.createElement("div");
  bubble.classList.add("bubble", sender);
  if (extraClass) bubble.classList.add(extraClass);

  // Text node
  const textNode = document.createElement("span");
  textNode.textContent = text;

  // Timestamp
  const ts = document.createElement("span");
  ts.classList.add("timestamp");
  ts.textContent = timeNow();

  bubble.appendChild(textNode);
  bubble.appendChild(ts);

  row.appendChild(avatar);
  row.appendChild(bubble);

  chatBox.appendChild(row);
  scrollToBottom();
}

// ─── Typing indicator ───

function showTyping() {
  const row = document.createElement("div");
  row.classList.add("typing-row");
  row.id = "typing";

  const avatar = document.createElement("div");
  avatar.classList.add("avatar", "bot-avatar");
  avatar.textContent = "💚";

  const bubble = document.createElement("div");
  bubble.classList.add("typing-bubble");
  bubble.innerHTML = "<span></span><span></span><span></span>";

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatBox.appendChild(row);
  scrollToBottom();
}

function hideTyping() {
  const el = document.getElementById("typing");
  if (el) el.remove();
}

// ─── Send message ───

async function sendMessage(message) {
  if (!message.trim()) return;

  // Close sidebar on mobile after picking a topic
  closeSidebar();

  addMessage(message, "user");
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
    addMessage(data.reply, "bot", extra);
  } catch (err) {
    hideTyping();
    addMessage("Sorry, something went wrong. Please try again later.", "bot");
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

// ─── Chip clicks (mobile) ───

chips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const msg = chip.dataset.msg;
  if (msg) sendMessage(msg);
});

// ─── Sidebar nav clicks (desktop) ───

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const msg = btn.dataset.msg;
    if (msg) sendMessage(msg);
  });
});

// ─── Mobile sidebar toggle ───

function openSidebar() {
  sidebar.classList.add("open");
  overlay.classList.add("active");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
}

if (menuBtn) menuBtn.addEventListener("click", openSidebar);
if (overlay) overlay.addEventListener("click", closeSidebar);

// ─── Welcome message ───

window.addEventListener("DOMContentLoaded", () => {
  addMessage(
    "Hello! Welcome to the miniHealthCare NGO assistant. 😊\n\n" +
    "I can help you with:\n" +
    "• Volunteering — learn how to sign up and get involved.\n" +
    "• Patient support — find the right resources for care.\n" +
    "• Contact info — reach our team.\n" +
    "• Emergency guidance — get directed to the right help fast.\n\n" +
    "Pick a topic from the sidebar, or type your question below!",
    "bot"
  );
  userInput.focus();
});
