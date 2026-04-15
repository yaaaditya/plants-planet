# 🌱 Plants Planet

🔗 Live Demo: https://yaaaditya.github.io/plants-planet
# 🌿 Plants & Geometry — React Educational Website

A fully separated, production-structured React SPA covering geometric shapes,
their area formulas, real-life applications, a quiz, and a feedback form.

---

## 📁 Project Structure

```
plants-geometry/
├── index.html                        ← Vite entry HTML
├── vite.config.js                    ← Vite + React plugin config
├── package.json                      ← Dependencies & scripts
└── src/
    ├── main.jsx                      ← ReactDOM.createRoot entry
    ├── App.jsx                       ← Root component / routing / auth gate
    │
    ├── context/
    │   └── AuthContext.jsx           ← createContext, useContext, AuthProvider
    │
    ├── data/
    │   └── quizData.js               ← 10 quiz questions (pure data)
    │
    ├── styles/
    │   ├── global.css                ← CSS reset & scrollbar
    │   └── theme.js                  ← Design tokens (G colours + css objects)
    │
    ├── components/                   ← Reusable shared components
    │   ├── Navbar.jsx                ← Top green navigation bar
    │   ├── Footer.jsx                ← Shared footer
    │   ├── ShapePage.jsx             ← Generic shape page template
    │   └── ShapeSVGs.jsx             ← All SVG diagrams (Square, Rectangle, etc.)
    │
    └── pages/                        ← One file per page/route
        ├── LoginPage.jsx             ← CLASS component — login + register
        ├── HomePage.jsx              ← Landing page with topic cards
        ├── ApplicationsPage.jsx      ← Real-life area applications
        ├── QuizPage.jsx              ← 10-question quiz with scoring
        ├── FeedbackPage.jsx          ← Controlled form with validation
        └── shapes/
            ├── SquarePage.jsx
            ├── RectanglePage.jsx
            ├── TrianglePage.jsx
            ├── ParallelogramPage.jsx
            └── CirclePage.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm 7+

### Install & Run

```bash
cd plants-geometry
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📄 Pages (10 total)

| # | Page | File | Description |
|---|------|------|-------------|
| 1 | Login / Register | `pages/LoginPage.jsx` | Class component, localStorage auth |
| 2 | Home | `pages/HomePage.jsx` | Topic cards grid |
| 3 | Square | `pages/shapes/SquarePage.jsx` | Formula, diagram, example |
| 4 | Rectangle | `pages/shapes/RectanglePage.jsx` | Formula, diagram, example |
| 5 | Triangle | `pages/shapes/TrianglePage.jsx` | Formula, diagram, example |
| 6 | Parallelogram | `pages/shapes/ParallelogramPage.jsx` | Formula, diagram, example |
| 7 | Circle | `pages/shapes/CirclePage.jsx` | Formula, diagram, example |
| 8 | Applications | `pages/ApplicationsPage.jsx` | Real-life use cases |
| 9 | Quiz | `pages/QuizPage.jsx` | 10 Qs, live scoring |
| 10 | Feedback | `pages/FeedbackPage.jsx` | Validated contact form |

---

## ⚛️ React Concepts Demonstrated

| Concept | Where |
|---------|-------|
| **Class component** | `LoginPage.jsx` — `extends React.Component`, constructor, `setState` |
| **Functional components** | All other pages and components |
| **createContext / useContext** | `AuthContext.jsx` → consumed via `useAuth()` |
| **AuthProvider** | Wraps the app in `App.jsx` |
| **useState hook** | Quiz answers, form fields, hover state, page routing |
| **Props** | Every page receives `setPage`, `user`, etc. |
| **Event handling** | `onClick`, `onChange`, `onMouseEnter/Leave` throughout |
| **Controlled forms** | `FeedbackPage` — every input has `value` + `onChange` |
| **Form validation** | `FeedbackPage` — `validate()` returns error map |
| **Conditional rendering** | Login gate in `App`, score vs submit in `QuizPage`, success screen in `FeedbackPage` |
| **List rendering (.map)** | Nav items, quiz questions, topic cards, application sections |
| **Component composition** | `ShapePage` template reused by all 5 shape pages |
| **Props as components** | `DiagramSVG` prop accepts a component and renders `<DiagramSVG />` |
| **Inline / CSS-in-JS styling** | `theme.js` central style objects shared everywhere |

---

## 🎨 Design

- **Color palette**: Natural greens (`#3a7d44`, `#f0f7ee`) with amber accent (`#f5a623`)
- **All diagrams**: Pure SVG — no external image files needed
- **Responsive**: CSS grid with `auto-fill` / `minmax` for topic cards
- **Auth**: Username + email + password stored in `localStorage` (demo only)
