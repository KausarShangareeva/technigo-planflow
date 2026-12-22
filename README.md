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
- **💾 No account needed** — plans, reviews and your picture are saved in your browser
- **🌙 Dark and light mode** — the choice is saved in the browser
- **💬 Feedback page** — your own reviews with emoji reactions
- **🗳️ Suggestions** — a short form that writes an email to the author
- **👤 Custom avatar** — upload your own picture
- **📱 Responsive** — from 320 to 1600 px

---

## 🧰 Tools & Tech Stack

| Layer             | Tools                                        |
| ----------------- | -------------------------------------------- |
| **Frontend**      | React 19, TypeScript, Vite 7, React Router 7 |
| **Styling**       | CSS Modules                                  |
| **PDF**           | Browser print to PDF                         |
| **UI & Icons**    | Lucide React, `emoji-picker-react`           |
| **Storage**       | `localStorage`                               |
| **Backend**       | Node.js, Express 5 (not used online, see below) |
| **Database**      | MongoDB with Mongoose                        |
| **Sign-in**       | JWT, bcryptjs, Google OAuth                  |
| **Notifications** | Telegram Bot API, Nodemailer                 |

---

## 📁 Project Structure

```
technigo-planflow/
├── frontend/src/
│   ├── pages/          # Home, workspace, feedback, suggestions
│   ├── components/     # Navigation, footer, avatar, buttons
│   ├── context/        # Avatar and theme
│   ├── hooks/
│   └── utils/          # Saving in the browser
├── backend/            # From the first version, not needed to run the app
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
git clone https://github.com/KausarShangareeva/technigo-planflow.git
cd technigo-planflow
```

**2. Install dependencies**

```bash
cd frontend && npm install
```

**3. Run the dev server**

```bash
npm run dev
```

Open **http://localhost:3000**

---

## 📄 Pages

| Route                 | Description     |
| --------------------- | --------------- |
| `/`                   | Home            |
| `/workspace`          | Weekly planner  |
| `/feedback`           | Your reviews    |
| `/suggest-project`    | Send an idea    |
| `/donate`             | Buy me a coffee |

---

## 🧠 How It Works

1. **Build your plan** — add subjects, days and time slots
2. **Save it** — it stays in your browser
3. **Export to PDF** — print or save your week

### About the backend

The first version, my exam project, had accounts with JWT and Google sign-in, MongoDB
and notifications by Telegram and email. That code is still in `backend/`. The online
version now works without a server, so anyone can try it at once.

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
