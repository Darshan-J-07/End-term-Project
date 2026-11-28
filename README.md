# 📔 DailyJournal — Smart Reflection & Task Manager

> **"Capture your days. Understand yourself."**  
> A coursework journal and task management application built with React and Firebase.

---

## 🧠 Problem Statement

Mental well-being and productivity are often treated as separate entities. Students and professionals struggle to keep track of their emotional health while managing daily tasks. Existing tools are either too complex or lack the integration needed for true self-reflection.

**DailyJournal** solves this by providing a unified, private space to:
1. **Reflect**: Write daily entries and track moods.
2. **Track**: Visualize emotional trends over time with data-driven analytics.
3. **Organize**: Manage daily tasks and deadlines in the same workspace.

**Who is the user?** Students, professionals, and anyone looking to build a habit of mindfulness while staying productive.  
**Why it matters:** Combining reflection with productivity helps users identify how their work impacts their mood and vice versa.

---

## ✨ Features

- 🔐 **Authentication** — Secure Login/Signup via Firebase Auth.
- 📔 **Journal CRUD** — Create, Read, Update, and Delete your daily reflections.
- 🚀 **Mood Tracking** — Log how you feel (Happy, Productive, Tired, Sad) with each entry.
- 📊 **Advanced Analytics** — Real-time charts (Bar & Line) showing activity and mood trends via Recharts.
- ✅ **Task Management** — Integrated daily checklist with real-time Firestore synchronization.
- 📅 **Deadline Tracking** — Stay ahead of upcoming commitments.
- 🔍 **Search & Filter** — Instantly find entries by title or filter by mood.
- 📱 **Responsive Glassmorphism UI** — A premium, mobile-first design with smooth animations.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| Styling | Custom CSS (Modern Glassmorphism) |
| Charts | Recharts |
| Icons | Lucide React |
| Date Utils | date-fns |

---

## ⚛️ React Concepts Demonstrated

| Concept | Implementation |
|---------|---------------|
| **`useState`** | Managing form inputs, UI states, and filtered lists. |
| **`useEffect`** | Handling Firestore real-time subscriptions and auth state. |
| **`useContext`** | Global state management for User Authentication. |
| **`useMemo`** | Optimized analytics processing and search filtering. |
| **`useCallback`** | Memoized event handlers for performance. |
| **`React.lazy`** | Route-level code splitting for faster initial loads. |
| **Controlled Components** | All forms use centralized state management. |
| **Lifting State Up** | Authentication state shared via AuthContext. |

---



## 📁 Project Structure

```
src/
├── components/
│   ├── journal/        # Analytics, TaskSection, JournalCard
│   └── layout/         # Navbar, ProtectedRoute
├── context/            # AuthContext (Global State)
├── pages/              # Landing, Auth, Dashboard, CreateEntry
├── services/           # Firebase, Journal, and Task services
└── App.jsx             # Routing & Lazy Loading
```

---

## ⚖️ Evaluation Rubric Alignment

- ✅ **Authentication**: Full Firebase Auth implementation.
- ✅ **Dashboard**: Centralized hub for journals, tasks, and analytics.
- ✅ **CRUD**: Full functionality for both journal entries and tasks.
- ✅ **Persistence**: All data stored and synced in real-time via Firestore.
- ✅ **State Management**: Implemented using Context API and custom hooks.

---

## 👨‍💻 Author
Built for the **Building Web Applications with React** — End Term Project, Batch 2029.

## Coursework provenance

Original end-term submission by Darshan. Review Firebase Security Rules and test access against a disposable project before using the application with personal entries. A static client build cannot verify the deployed rules.

## Follow-up verification

ESLint and the Vite build passed after the lint and dependency fixes. The browser uses the Firebase web SDK. The project pins the patched same-major gRPC dependency for Firestore’s Node-side package until the Firebase SDK updates its own constraint. Production authentication and Firestore rules were outside local verification.
