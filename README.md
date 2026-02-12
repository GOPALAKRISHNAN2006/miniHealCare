# 💚 miniHealthCare — NGO Chat Assistant

A modern, real-time chat assistant built for a healthcare NGO. It triages user inquiries, directs emergencies to proper services, and connects volunteers and patients with the right resources — **without ever providing medical advice**.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Render-46E3B7?logo=render&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## Highlights

- **Sidebar + Chat layout** — desktop sidebar with quick-topic navigation; responsive hamburger menu on mobile
- **Smart triage** — keyword-based classification prioritizes emergencies above all else
- **Avatars & timestamps** — each message has a sender avatar and hover-visible timestamp
- **Emergency alerts** — red-glow styling with immediate escalation guidance
- **Zero dependencies beyond Express** — no database, no API keys, instant setup
- **Render-ready** — includes `render.yaml` blueprint for one-click deploy

---

## Features

| Category | Trigger Keywords | Behavior |
|---|---|---|
| 🚨 **Emergency** | urgent, accident, blood, emergency, severe, critical… | Immediate alert — directs user to call emergency services |
| 🙋 **Volunteering** | volunteer, sign up, register, join, enroll… | Explains the 4-step registration process |
| 🩺 **Medical** | symptom, doctor, fever, medication, hospital… | Redirects to local healthcare providers (never gives advice) |
| 📞 **Contact** | contact, phone, email, address, office… | Shows NGO contact information |
| 👋 **Greeting** | hello, hi, hey, good morning… | Welcome message with topic menu |

### Safety Rules
- **Never** provides medical diagnosis, treatment, or clinical advice
- Emergency keywords trigger an **immediate** escalation message
- All responses are simple, friendly, and jargon-free

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js + Express |
| **Frontend** | Vanilla HTML / CSS / JavaScript |
| **Font** | [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) |
| **Deployment** | Render (Web Service) |

---

## Project Structure

```
miniHealthCare/
├── server.js           ← Express server (keyword classification + /chat API)
├── package.json        ← Dependencies & scripts
├── render.yaml         ← Render Blueprint for one-click deploy
├── .gitignore
├── README.md
└── static/
    ├── index.html      ← Sidebar + Chat UI layout
    ├── style.css       ← Modern responsive styling (gradient sidebar, glassmorphism)
    └── chat.js         ← Client logic (avatars, timestamps, mobile sidebar toggle)
```

---

## Run Locally

```bash
# Clone the repo
git clone https://github.com/GOPALAKRISHNAN2006/miniHealCare.git
cd miniHealthCare

# Install dependencies
npm install

# Start the server
npm start
```

Open **http://localhost:3000** in your browser.

---

## Deploy on Render

1. Push this repo to **GitHub**.
2. Go to [render.com](https://render.com) → **Dashboard** → **New +** → **Web Service**.
3. Connect your GitHub account and select the **miniHealthCare** repository.
4. Render auto-detects settings from `render.yaml`. Verify:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **Create Web Service** — your app will be live at `https://minihealthcare.onrender.com`.

---

## API Reference

### `POST /chat`

Send a user message and receive a categorized response.

**Request:**
```json
{
  "message": "I want to volunteer"
}
```

**Response:**
```json
{
  "category": "volunteer",
  "reply": "Thank you for your interest in volunteering with us! 💚 ..."
}
```

---

## How It Works

```
User message
    │
    ▼
┌──────────────────────┐
│  Keyword Classifier   │
│  (server.js)          │
└──────┬───────────────┘
       │
       ▼
  ┌─────────┐   ┌───────────┐   ┌──────────┐   ┌─────────┐   ┌──────────┐
  │Emergency│   │  Medical   │   │Volunteer │   │ Contact  │   │ Greeting │
  └────┬────┘   └─────┬─────┘   └────┬─────┘   └────┬────┘   └────┬─────┘
       │              │              │              │              │
       ▼              ▼              ▼              ▼              ▼
  ⚠ Call 911    See a doctor   Registration   NGO details    Welcome menu
                               steps
```

**Priority order:** Emergency > Medical > Volunteer > Contact > Greeting > Fallback

---

## License

MIT
