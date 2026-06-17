# Secure Password Generator

A modern, production-ready password generator built with React and Vite. Generate strong, customizable passwords instantly with a beautiful glassmorphism UI — fully offline, no backend required.

![Secure Password Generator Screenshot](./screenshots/preview.png)

**Live Demo:** [Add your Vercel deployment URL here](https://your-app.vercel.app)

**GitHub Repository:** [github.com/Tejraj0319/secure-password-generator](https://github.com/Tejraj0319)

---

## Overview

Secure Password Generator is a client-side web application that helps you create cryptographically secure passwords tailored to your needs. Built as a portfolio-worthy project, it features a premium dark + blue glassmorphism design, smooth animations, and full accessibility support.

All password generation happens locally in your browser using the Web Crypto API — nothing is sent to any server.

---

## Features

- **Password Length Slider** — Adjust length from 8 to 64 characters with real-time value display
- **Character Options** — Toggle uppercase, lowercase, numbers, symbols, and exclude similar characters (I, l, 1, O, 0)
- **Instant Generation** — Passwords update automatically when options change
- **Generate 3 Passwords** — Create multiple unique passwords at once, each with its own copy button
- **Copy to Clipboard** — One-click copy with success toast notification
- **Strength Indicator** — Visual progress bar with Weak, Medium, Strong, and Very Strong ratings
- **Entropy Estimation** — Displays password entropy in bits
- **Password History** — Session-based history of the last 3 generated passwords (resets on refresh)
- **Reset Button** — Restore all options to default values
- **Regenerate Icon** — Quick regenerate without changing settings
- **Security Tips** — Best-practice guidance for password hygiene
- **Keyboard Accessible** — Full keyboard navigation and screen reader support
- **Fully Responsive** — Optimized for mobile, tablet, and desktop
- **Offline Ready** — Works entirely in the browser with no API calls

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool and dev server |
| HTML5 | Semantic markup |
| CSS3 | Glassmorphism styling and animations |
| JavaScript (ES6+) | Application logic |
| Web Crypto API | Cryptographically secure random generation |

No external UI libraries. No backend. No authentication. No paid APIs.

---

## Project Structure

```
secure-password-generator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PasswordGenerator.jsx
│   │   ├── StrengthMeter.jsx
│   │   ├── PasswordCard.jsx
│   │   ├── PasswordHistory.jsx
│   │   ├── SecurityTips.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   ├── styles/
│   │   ├── variables.css
│   │   ├── index.css
│   │   └── app.css
│   ├── utils/
│   │   └── passwordUtils.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── README.md
```

---

## Local Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/Tejraj0319/secure-password-generator.git
   cd secure-password-generator
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Visit the URL shown in the terminal (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deploy on Vercel (Free Hobby Plan)

This project is configured for zero-config deployment on Vercel.

### Option 1: Deploy via Vercel Dashboard

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project**
4. Import your GitHub repository
5. Vercel auto-detects Vite — keep default settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. For production deployment:

```bash
vercel --prod
```

The included `vercel.json` handles SPA routing so all routes serve `index.html`.

---

## Screenshots

Add screenshots to the `screenshots/` folder after running the app locally.

| Desktop | Mobile |
|---|---|
| ![Desktop Preview](./screenshots/desktop.png) | ![Mobile Preview](./screenshots/mobile.png) |

---

## Developer

**Rajesh Ananta Patil**

- Email: [rajeshpatil222001@gmail.com](mailto:rajeshpatil222001@gmail.com)
- GitHub: [github.com/Tejraj0319](https://github.com/Tejraj0319)
- Portfolio: [courageous-tartufo-48976b.netlify.app](https://courageous-tartufo-48976b.netlify.app/)

---

## License

This project is open source and available for portfolio and educational use.
