<div align="center">

<br />

# 🎓 PlanFlow

### _My final project at Technigo_

<br />

![React](https://img.shields.io/badge/React-19-6366F1?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-6366F1?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-6366F1?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-0F172A?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-0F172A?style=flat-square&logo=mongodb&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-6366F1?style=flat-square&logo=netlify&logoColor=white)

<br />

> A weekly study planner for students, built as the **final project of the Technigo
> JavaScript Development Bootcamp 2026**. Plan your week, then print it or save it as a PDF.

<br />

🌐 **Live demo →** [yourplanflow.netlify.app](https://yourplanflow.netlify.app/)

<br />

🌱 _PlanFlow grew into [QalamFlow](https://github.com/KausarShangareeva/qalamflow)._

<br />

![PlanFlow start page](docs/images/planflow.jpg)

<br />

</div>

---

## ✨ Features

- **📅 Weekly planner** — subjects and time slots for the whole week
- **📄 PDF export** — print the plan or save it, portrait or landscape
- **🔐 Sign-in** — email and password, or Google
- **🌙 Dark and light mode** — the choice is saved in the browser
- **💬 Feedback page** — reviews with emoji reactions, shown at once
- **🗳️ Suggestions** — ideas reach the team by Telegram and email
- **👤 Custom avatar** — upload your own picture
- **📱 Responsive** — from 320 to 1600 px

---

## 🧰 Tools & Tech Stack

| Layer             | Tools                                        |
| ----------------- | -------------------------------------------- |
| **Frontend**      | React 19, TypeScript, Vite 7, React Router 7 |
| **Styling**       | CSS Modules                                  |
| **PDF**           | jsPDF                                        |
| **UI & Icons**    | Lucide React, `emoji-picker-react`           |
| **Backend**       | Node.js, Express 5                           |
| **Database**      | MongoDB with Mongoose                        |
| **Sign-in**       | JWT, bcryptjs, Google OAuth                  |
| **Notifications** | Telegram Bot API, Nodemailer                 |

---

## 📁 Project Structure

```
project-final-technigo-2026/
├── frontend/src/
│   ├── pages/          # Home, workspace, feedback, login, register
│   ├── components/     # Navigation, footer, avatar, buttons
│   ├── context/        # Auth, avatar and theme
│   ├── hooks/
│   └── api/            # Typed fetch client
├── backend/
│   ├── server.js       # Express app
│   ├── controllers/    # Auth, feedback, suggestions
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API routes
│   ├── middleware/     # JWT checks
│   └── services/       # Telegram and email
└── netlify.toml
```

---

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/KausarShangareeva/project-final-technigo-2026.git
cd project-final-technigo-2026
```

**2. Install dependencies**

```bash
# Frontend
cd frontend && npm install

# Backend, in a second terminal
cd backend && npm install
```

**3. Configure environment variables**

`backend/.env`

```env
MONGO_URI=mongodb://localhost:27017/planflow
JWT_SECRET=a-long-random-string
PORT=5000

# Optional: notifications about new suggestions
TELEGRAM_BOT_TOKEN=your-bot-token
TELEGRAM_CHAT_ID=your-chat-id
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-app-password
```

`frontend/.env`

```env
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

**4. Run both servers**

```bash
# Terminal 1: backend, http://localhost:5000
cd backend && npm run dev

# Terminal 2: frontend, http://localhost:3000
cd frontend && npm run dev
```

Open **http://localhost:3000**

---

## 📄 Pages

| Route                 | Description     |
| --------------------- | --------------- |
| `/`                   | Home            |
| `/workspace`          | Weekly planner  |
| `/feedback`           | Student reviews |
| `/suggest-project`    | Send an idea    |
| `/login`, `/register` | Email or Google |
| `/donate`             | Buy me a coffee |

---

## 🧠 How It Works

1. **Sign up or log in** — create an account or use Google
2. **Build your plan** — add subjects, days and time slots
3. **Export to PDF** — print or save your week
4. **Leave feedback** — rate the app
5. **Suggest a project** — your idea is sent by Telegram and email

---

## ⚡ Lighthouse Scores

| Metric         | Score |
| -------------- | ----- |
| Performance    | 98    |
| Accessibility  | 95    |
| Best Practices | 96    |
| SEO            | 100   |

_Measured in production, in an incognito window._

---

<div align="center">

<br />

Study with a plan, not by mood 🎓

</div>
