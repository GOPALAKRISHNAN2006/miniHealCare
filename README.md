# 💚 miniHealthCare — NGO Chat Assistant

A lightweight chat assistant built for a healthcare NGO that triages user inquiries, directs emergencies to proper services, and connects volunteers and patients with the right resources — **without ever providing medical advice**.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Render-46E3B7?logo=render&logoColor=white)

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

- **Backend:** Node.js + Express
- **Frontend:** Vanilla HTML / CSS / JavaScript
- **Deployment:** Render (Web Service)

---

## Project Structure

```
miniHealthCare/
├── server.js           ← Express server (classification + /chat API)
├── package.json        ← Dependencies & scripts
├── render.yaml         ← Render Blueprint for one-click deploy
├── README.md
└── static/
    ├── index.html      ← Chat UI
    ├── style.css       ← Responsive styling
    └── chat.js         ← Frontend chat logic
```

---

## Run Locally

```bash
# Clone the repo
git clone https://github.com/<your-username>/miniHealthCare.git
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

## License

MIT
