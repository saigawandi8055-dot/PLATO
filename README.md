# PLATO | Fitness & Nutrition Platform

**PLATO**, also known as **Ambrosia** within the application, is a nutrition and wellness web application that helps users build healthier routines through daily goal tracking, food logging, hydration monitoring, and AI-assisted nutrition tools.

PLATO follows an offline-first approach: core tracking features work without an account or an active internet connection. Optional Supabase integration adds authentication and cloud synchronization for signed-in users.

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Supabase Setup](#supabase-setup)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Security & Privacy](#security--privacy)
- [Project Context](#project-context)

## Overview

Staying consistent with a healthy lifestyle requires accessible nutrition information and practical daily tracking. PLATO brings personal health goals, food and hydration logging, and AI-assisted nutrition guidance into a single application.

The project is built around three principles:

- **Accessibility** — Core tracking is available in guest mode, with no mandatory account.
- **Personalization** — Users can define and manage multiple health goals, each with its own daily targets.
- **Continuity** — Data is stored locally first, so the app remains usable offline, with optional cloud sync when an account is connected.

## Key Features

### Personalized Health Goals

Create and manage multiple goals — including Fat Loss, Muscle Gain, Maintenance, Endurance, Longevity, and General Wellness — switch between active goals, archive goals when they are complete, and track daily calorie, protein, fiber, and water targets for each one.

### Food & Nutrition Tracking

Log daily meals, browse an Indian food database with regional options, and record portions using familiar units such as rotis, pieces, and katoris. Nutritional intake is monitored against the targets set by the active goal.

### Hydration Tracking

Record daily water intake and monitor progress toward the hydration target alongside nutrition tracking.

### AI-Assisted Nutrition Tools

Configurable AI features include a food scanner for image-based food analysis, Divine Swap for craving-based meal alternatives, and an AI Nutrition Coach for nutrition-related guidance. AI integration uses Groq, with an optional Google Gemini fallback, and requires API configuration to function.

### Offline-First Experience

Local data is stored in the browser using IndexedDB via Dexie. The application works in guest mode without registration and keeps core tracking available without cloud connectivity.

### Authentication & Cloud Synchronization

Optional Supabase authentication, including Google OAuth when enabled, with cloud synchronization for signed-in accounts and Row-Level Security policies restricting access to each user's own records.

### Interface & Experience

An Obsidian and Aurum-inspired visual design, multiple themes (Obsidian, Marble, Aegean, Amethyst, and Auto), an animated landing experience, and interactive transitions throughout.

## Architecture

PLATO uses a local-first architecture with optional cloud services layered on top.

| Layer            | Responsibility                         | Technology          |
| ---------------- | -------------------------------------- | ------------------- |
| Presentation     | User interface and interactions        | Next.js, React      |
| State Management | Application state                      | Zustand             |
| Local Database   | Offline data storage                   | Dexie, IndexedDB    |
| Cloud Backend    | Authentication and synchronization     | Supabase            |
| AI Services      | Food analysis and nutrition assistance | Groq, Google Gemini |

**Data flow**

1. Users interact with the application through the Next.js interface.
2. Core application data is stored locally using IndexedDB and Dexie.
3. When cloud synchronization is configured, supported data syncs with Supabase.
4. AI-powered features communicate with the configured AI services through application server routes.

## Technology Stack

| Category                 | Technologies            |
| ------------------------ | ----------------------- |
| Frontend Framework       | Next.js 16              |
| UI Library               | React 19                |
| Programming Language     | TypeScript              |
| Styling                  | Tailwind CSS 4          |
| State Management         | Zustand                 |
| Local Database           | Dexie, IndexedDB        |
| Authentication & Cloud   | Supabase                |
| AI Integration           | Groq API, Google Gemini |
| Animation                | Framer Motion, Lenis    |
| Data Visualization       | Recharts                |
| Validation               | Zod                     |
| Testing                  | Vitest                  |
| Code Quality             | ESLint                  |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/saigawandi8055-dot/PLATO.git
cd PLATO
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file from the provided example:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux**

```bash
cp .env.example .env.local
```

Then open `.env.local` and add the credentials for any services you want to enable. See [Environment Configuration](#environment-configuration).

### 4. Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Configuration

PLATO's core local tracking features run without any external API credentials. Integrations are optional and configured through `.env.local`:

| Variable                        | Purpose                                   |
| ------------------------------- | ----------------------------------------- |
| `GROQ_API_KEY`                  | API key for Groq AI services              |
| `GROQ_MODEL`                    | Configured Groq model                     |
| `GROQ_TEXT_MODEL`               | Model used for text-related AI tasks      |
| `GROQ_VISION_MODEL`             | Model configured for vision-related tasks |
| `GEMINI_API_KEY`                | Optional Google Gemini API key            |
| `GEMINI_MODEL`                  | Gemini model identifier                   |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL                      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anonymous key             |
| `NEXT_PUBLIC_ENABLE_GOOGLE`     | Optional Google OAuth toggle              |

> **Note:** Keep private API keys in server-side environment variables only. Never expose secret keys through `NEXT_PUBLIC_` variables, and never commit `.env.local` to the repository.

## Supabase Setup

Supabase is optional and is used for authentication and cloud synchronization. To configure it:

1. Create a project on [Supabase](https://supabase.com/).
2. Open the project's API settings.
3. Copy the Project URL and public anonymous key into `.env.local`.
4. Open the Supabase SQL Editor and run the script at `supabase/schema.sql`.
5. Configure the required authentication providers and redirect URLs in the Supabase dashboard.

The application remains fully usable in local guest mode without this setup.

## Available Scripts

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Starts the development server  |
| `npm run build` | Creates a production build     |
| `npm run start` | Starts the production server   |
| `npm run lint`  | Runs ESLint                    |
| `npm test`      | Executes the Vitest test suite |

## Project Structure

```text
PLATO/
├── public/                 # Static assets
├── src/                    # Main application source code
├── supabase/               # Supabase database configuration
│   └── schema.sql
├── .env.example            # Environment variable template
├── .gitignore              # Git ignored files
├── package.json            # Dependencies and scripts
├── package-lock.json       # Dependency lock file
├── next.config.ts          # Next.js configuration
├── eslint.config.mjs       # ESLint configuration
└── README.md               # Project documentation
```

## Security & Privacy

- Private API credentials remain server-side only.
- Local application data is stored in the browser using IndexedDB.
- Supabase Row-Level Security policies restrict access to each user's own cloud records.
- `.env.local` must never be committed to the public repository.
- AI-powered functionality requires the appropriate service configuration.

## Project Context

PLATO was developed as part of a Community Engagement Program examining eating habits and food choices among young adults in Pune, India. The project explores how digital tools, personalized tracking, and AI-assisted features can support more informed everyday nutrition habits.

---

**Repository:** [github.com/saigawandi8055-dot/PLATO](https://github.com/saigawandi8055-dot/PLATO)
