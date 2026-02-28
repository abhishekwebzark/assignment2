# Kanban Board

A drag-and-drop Kanban Board built with React, Vite, and Tailwind CSS v4.

![Status](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-19-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![Vite](https://img.shields.io/badge/Vite-7-yellow)

---

## Features

- 3 Columns — To Do, In Progress, Done
- Drag and Drop tasks between columns
- Add, Edit, and Delete tasks
- Priority Levels — Low, Medium, High with color-coded badges
- Dark Theme UI
- Responsive — works on mobile and desktop

---

## Tech Stack

| Technology | Version |
|---|---|
| React | 19 |
| Vite | 7 |
| Tailwind CSS | 4 |

---

## Local Setup

**1. Clone the repository**
```bash
git clone https://github.com/abhishekwebzark/kanban-board.git
cd kanban-board
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the dev server**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

---

## Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel will auto-detect these settings:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**

---

## Project Structure
```
src/
├── components/
│   ├── Board.jsx
│   ├── Column.jsx
│   ├── Task.jsx
│   └── TaskModal.jsx
├── context/
│   └── TaskContext.jsx
└── main.jsx
```

---

## Author : Abhishek webzark

Made with React and Tailwind CSS