<div align="center">

<img src="./public/brand-logo-mark.png" width="88" alt="Ahmed El-Bialy Brand Mark" />

<h1>🚀 Ahmed El-Bialy — Developer Portfolio</h1>

<p>
  <a href="https://react.dev">
    <img src="https://img.shields.io/badge/React_19-%2320232A.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React 19">
  </a>
  <a href="https://www.typescriptlang.org">
    <img src="https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  </a>
  <a href="https://vitejs.dev">
    <img src="https://img.shields.io/badge/Vite_8-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  </a>
  <a href="https://tailwindcss.com">
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4">
  </a>
  <a href="https://expressjs.com">
    <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  </a>
  <a href="https://play.google.com/store/apps/details?id=com.ahmed.revio&hl=en_US">
    <img src="https://img.shields.io/badge/Google_Play-Revio_Live-22C55E?style=for-the-badge&logo=googleplay&logoColor=white" alt="Revio on Google Play">
  </a>
</p>

<p><strong>A bilingual (English LTR & Arabic RTL) full-stack developer portfolio built for Ahmed El-Bialy (Flutter Mobile Developer). Combines real-time GitHub & Google Play data synchronization, Obsidian Dark & Crisp Light themes, interactive artwork-to-headshot reveal, official Devicon tech icons, a live Clean Architecture & folder-tree project inspector, interactive CV viewer, and Cal.com scheduling.</strong></p>

<p align="center">
  <a href="https://ahmed-el-bialy.vercel.app"><img src="https://img.shields.io/badge/🌐_Live-Portfolio-0284FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Portfolio"></a>
  &nbsp;&nbsp;
  <a href="https://play.google.com/store/apps/details?id=com.ahmed.revio&hl=en_US"><img src="https://img.shields.io/badge/▶_Get_Revio-Google_Play-22C55E?style=for-the-badge&logo=googleplay&logoColor=white" alt="Get Revio on Google Play"></a>
  &nbsp;&nbsp;
  <!-- Paste your YouTube Showcase / Latest Update & Full Playlist links below -->
  <a href=""><img src="https://img.shields.io/badge/🎬_Portfolio_Demo-Watch_Now-8B5CF6?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch Demo Video"></a>
  &nbsp;&nbsp;
  <a href=""><img src="https://img.shields.io/badge/▶_YouTube_Playlist-Watch_All-38BDF8?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube Playlist"></a>
</p>

<p>
  <a href="#-demo-video">🎥 Demo Video</a> •
  <a href="#-overview">📖 Overview</a> •
  <a href="#-features">✨ Features</a> •
  <a href="#-screenshots">📷 Screenshots</a> •
  <a href="#-technical-stack">🔧 Stack</a> •
  <a href="#-architecture">🏗 Architecture</a> •
  <a href="#-getting-started">🚀 Getting Started</a> •
  <a href="#-author">👤 Author</a>
</p>

</div>

---

## 📖 Table of Contents

- [Demo Video](#-demo-video)
- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technical Stack](#-technical-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Author](#-author)

---

## 🎥 Demo Video

<div align="center">

<!-- Paste your Main Demo, Latest Update, and YouTube Playlist links inside the href="" attributes below -->
<a href="">
  <img src="https://img.shields.io/badge/▶-Main%20Demo-00D1FF?style=for-the-badge&logo=youtube&logoColor=white" alt="Main Demo">
</a>
&nbsp;&nbsp;
<a href="">
  <img src="https://img.shields.io/badge/🆕-Latest%20Update-FFB869?style=for-the-badge&logo=youtube&logoColor=white" alt="Latest Update">
</a>
&nbsp;&nbsp;
<a href="">
  <img src="https://img.shields.io/badge/📑-Full%20Playlist-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Full YouTube Playlist">
</a>

<br/><br/>

<sub>**Main Demo** — complete walkthrough &nbsp;•&nbsp; **Latest Update** — newest UI & architecture refinements &nbsp;•&nbsp; **Full Playlist** — app demos & technical deep dives</sub>

</div>

---

## 📖 Overview

This portfolio serves as both an interactive product showcase and an engineering verification hub for **Ahmed El-Bialy** — Flutter Mobile Developer & Artificial Intelligence undergraduate at Kafrelsheikh University (Class of 2027).

Instead of static project thumbnails, the site connects directly to live **GitHub** and **Google Play** endpoints through an **Express** proxy (`server.ts`) backed by **TanStack React Query** and local fallback caches, rendering interactive device stages, parsed repository documentation, expandable folder structures, and bilingual **English / Arabic (RTL)** typography without layout flash.

---

## ✨ Features

### 🌐 Bilingual EN / AR RTL & Dual Theme Engine
- **Zero-flash pre-hydration bootstrap** in `index.html` reading `ahmed_portfolio_lang_v3` and `ahmed_portfolio_theme` before React mounts
- **Full Arabic RTL mirroring** paired with **Cairo** typography alongside **Outfit**, **Plus Jakarta Sans**, and **JetBrains Mono** in English
- **Obsidian Dark (`#08090d`) & Crisp Light (`#f8fafc`)** modes accented by rich electric cyan-blue (`#0284ff`)

### 🎭 Interactive Hero, Identity & Navigation
- **Interactive 3D Coin-Flip Portrait** on the Hero card — displays custom illustrated artwork on the front and flips smoothly on click to reveal the verified headshot
- **Autonomous Leaf Emblem** beside the display name with hover, scroll, and organic idle 3D levitation
- **Unified Availability Capsule** (`Open to Work` + rotating mode indicator) and refined frosted **Specialized in** discipline lockup
- **Quick Contact Strip** with one-click WhatsApp (`wa.me/201022121573`), Email, Phone Call, GitHub, LinkedIn, YouTube (`@4thWallHQ`), TikTok, and Instagram
- **3-Tap Celebration Easter Egg** in the About section triggering multi-wave full-screen `canvas-confetti` bursts

### 📱 Live Showcase Stage, Revio Spotlight & Engineering Workspace
- **Pinned `Revio` Spotlight (#1)** synchronized with Google Play installs (`43+ Downloads`) and live store link (`com.ahmed.revio`)
- **Dual Projects View** switching between curated **Production Apps** and **Live GitHub Repositories**, searchable and filterable by `Cubit & BLoC`, `Clean Architecture`, `Hive & Offline`, `REST APIs & TMDB`, and `Google Play`
- **Project Engineering Workspace (`ProjectDetailsModal`)**:
  - **Interactive Clean Architecture Diagram** with click-stepped animated flow across `Presentation (UI & Cubit)` ↔ `Domain (UseCases)` ↔ `Data (Hive / REST)`
  - **Dynamic README Extractor (`readmeTemplateExtractor`)** parsing repository docs into Packages/APIs tables, Highlights, Architecture notes, and Data Flow schemas
  - **Full Visual Folder Tree Explorer & Copyable GitHub ASCII** with expand/collapse-all controls and layer color-coding
  - **Interactive Phone Stage & Fullscreen Lightbox** for inspecting mobile screens and YouTube walkthroughs

### 🧩 Tech Stack, Experience, Resume & Direct Scheduling
- **Official Devicon Brand Vectors (`TechLogos`)** across `Flutter`, `Dart`, `Android Studio`, `VS Code`, `Postman`, `Firebase`, `Python`, `C++`, `Git`, `Figma`, `BLoC`, `Cubit`, and `Hive`
- **Experience & Academic Credentials** highlighting CodeAlpha Flutter Training, Sprints × Microsoft Summer Camp, and Kafrelsheikh University AI coursework
- **Interactive Resume Modal & High-DPI PDF Viewer (`pdfjs-dist`)** synced with Google Drive
- **Direct Contact & Consultation Scheduling** featuring inquiry focus presets, copyable coordinates, live Cairo time, and **Cal.com** meeting integration
- **Brand Share Card (`/public/og-image.jpg`)** formatted at `1200×630` for clean previews across WhatsApp, LinkedIn, and X

---

<div align="center">

## 📷 Screenshots

</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <h4 align="center">🚀 Hero Overview, 3D Flip Portrait & Live Stage (Dark)</h4>
      <img src="./docs/screenshots/hero-overview.png" alt="Hero section with illustrated 3D reveal portrait, brand emblem, Specialized in lockup, and live Revio bar" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h4 align="center">🌙 Bilingual Arabic RTL + Crisp Light Mode</h4>
      <img src="./docs/screenshots/arabic-rtl-light.png" alt="Full Arabic RTL interface with Cairo font and light theme styling" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4 align="center">🧑‍💻 About Me, Real Headshot & Skill Matrix</h4>
      <img src="./docs/screenshots/about-skills.png" alt="About section displaying verified personal portrait, narrative, mindset pillars, and Core Engineering Skill Matrix" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h4 align="center">📱 Projects Hub, GitHub Sync Card & Revio #1 Spotlight</h4>
      <img src="./docs/screenshots/projects-showcase.png" alt="Projects section with original GitHub developer sync card, language breakdown bar, and pinned Revio spotlight" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4 align="center">🏗️ Project Engineering Workspace & Inspector</h4>
      <img src="./docs/screenshots/project-inspector.png" alt="Interactive Revio project workspace showing architecture specs, actions, and deep inspection tabs" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h4 align="center">🧩 Official Devicon Tech Stack & Code Patterns</h4>
      <img src="./docs/screenshots/tech-stack.png" alt="Technical Stack section displaying official Devicon brand icons and linked shipped Flutter apps" width="100%" />
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h4 align="center">📬 Direct Contact Channels, Social Hub & Cal.com Booking</h4>
      <p align="center">
        <img src="./docs/screenshots/contact-channels.png" alt="Direct communication section with WhatsApp, Email, LinkedIn, GitHub, Direct Message Form, and Cal.com Video Scheduling" width="82%" />
      </p>
    </td>
  </tr>
</table>

---

## 🔧 Technical Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Core** | React 19, TypeScript, Vite 8, Tailwind CSS v4 |
| **UI Motion & Visuals** | Framer Motion (`framer-motion` & `motion`), Lucide React, Canvas Confetti, Official Devicon Vectors |
| **Code & Docs Parsing** | Shiki Highlighter, Custom README Template Extractor, Interactive ASCII/Visual Folder Tree Parser |
| **Data & State Sync** | TanStack React Query v5, Versioned `localStorage` Caching, Curated Fallbacks |
| **PDF & Integrations** | `pdfjs-dist` Canvas Viewer, Express Server (`server.ts`), GitHub / Google Play / Drive Proxies |
| **Verification** | `node:test` via `tsx`, `tsc --noEmit`, Playwright End-to-End & Visual Verification |

---

## 🏗 Architecture

```text
├── docs/screenshots/              # Captured live portfolio screenshots across themes & sections
├── public/                        # Brand leaf marks, favicons, avatars & 1200x630 og-image.jpg
├── src/
│   ├── components/                # Modular UI sections, Hero, About, Projects, Workspace, Stack, Modals
│   ├── context/                   # Bilingual EN/AR RTL, Dark/Light Theme & Toast state providers
│   ├── data/                      # Single-source config.ts, translations & fallback portfolioData
│   ├── hooks/                     # Scroll reveal, accessible dialog, keyboard & scroll-lock hooks
│   ├── services/                  # Consolidated GitHub sync, Google Play stats, CV parser & Calendar
│   ├── styles/                    # Design tokens & GPU-safe keyframes (tokens.css)
│   ├── utils/                     # Pure parsers, extractors, helpers & node:test unit specs
│   ├── App.tsx                    # Top-level layout orchestration, Suspense modals & navigation
│   └── main.tsx                   # React root bootstrap & providers
├── server.ts                      # Express server hosting Vite middleware & live API proxies
├── index.html                     # SEO/OG metadata & pre-hydration anti-flash theme/RTL scripts
└── package.json                   # Dev, build, start & type-check scripts
```

---

## 🚀 Getting Started

### 📋 Prerequisites

| Requirement | Version |
| :---: | :---: |
| Node.js | `>= 20.x` |
| npm | `>= 10.x` |

### ⚙️ Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start full-stack dev server (Express + Vite on port 3000)
npm run dev

# 3. Run unit tests (README extractor, folder parser, Play Store helpers, request coalescer)
npx tsx --test src/utils/*.test.ts

# 4. Run TypeScript type check & production build
npm run lint
npm run build

# 5. Serve production build
npm start
```

---

<div align="center">

## 👤 Author

**Ahmed El-Bialy**
*Flutter Mobile Developer · Faculty of Artificial Intelligence, Kafrelsheikh University*

<p>
  <a href="https://ahmed-el-bialy.vercel.app">
    <img src="https://img.shields.io/badge/Portfolio-ahmed--el--bialy.vercel.app-0284FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio">
  </a>
  <a href="https://play.google.com/store/apps/details?id=com.ahmed.revio&hl=en_US">
    <img src="https://img.shields.io/badge/Google_Play-Revio-22C55E?style=for-the-badge&logo=googleplay&logoColor=white" alt="Google Play">
  </a>
  <a href="https://wa.me/201022121573">
    <img src="https://img.shields.io/badge/WhatsApp-Chat_Now-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp">
  </a>
  <a href="https://www.linkedin.com/in/ahmedel-bialy/">
    <img src="https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="mailto:ah.elbialy.dev@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="https://github.com/ahmed-el-bialy">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://www.youtube.com/@4thWallHQ">
    <img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube">
  </a>
</p>

<p>
  📧 <strong>Email:</strong> <a href="mailto:ah.elbialy.dev@gmail.com">ah.elbialy.dev@gmail.com</a><br>
  📱 <strong>WhatsApp:</strong> <a href="https://wa.me/201022121573">+20 102 212 1573</a><br>
  🌐 <strong>Portfolio:</strong> <a href="https://ahmed-el-bialy.vercel.app">ahmed-el-bialy.vercel.app</a>
</p>

---

### ⭐ Star this repo if you found it helpful!

**Built with 💙 by Ahmed El-Bialy**

</div>
