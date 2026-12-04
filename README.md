# Ritu Jha — Portfolio

A responsive personal portfolio built with React, Vite, and Tailwind CSS. It includes pages for the home section, About, Projects, and Contact, with animated UI components and a contact form backed by an Express API.

## Features

- Responsive portfolio pages with dark/light theme support
- Project cards, skills, and contact information
- Animated backgrounds and text effects
- Contact form that sends messages through Resend

## Tech stack

- React 19 and React Router
- Vite
- Tailwind CSS 4
- Motion and Aceternity UI-inspired components
- Express and Resend for the contact-form API

## Requirements

- Node.js and npm
- A Resend API key and a verified recipient email address to send contact-form messages

## Getting started

Install the frontend dependencies from the project root:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal (typically `http://localhost:5173`).

## Contact form backend

The contact form uses a separate Express server. In a second terminal:

```bash
cd backend
npm install
```

Create `backend/.env` with your own Resend credentials:

```env
RESEND_API_KEY=your_resend_api_key
EMAIL=you@example.com
PORT=5000
```

The backend sends form submissions to `EMAIL`. `RESEND_API_KEY` must be a valid Resend API key. The default sender, `onboarding@resend.dev`, is for Resend testing and can only deliver to a verified recipient; to send to other recipients, verify a domain with Resend and use a sender address on that domain.

Do not commit `.env` files or share API keys. Start the backend from the `backend` directory:

```bash
npm run dev
```

The frontend sends contact submissions to `http://localhost:5000/contact` by default. Set `VITE_API_URL` to your deployed backend base URL when deploying the frontend.

## Available scripts

Run these commands from the project root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  components/       Reusable animated UI components
  customComponent/  Portfolio pages and page-specific components
  assets/           Imported assets, including the CV
  App.jsx           App shell and page routes
  index.css         Tailwind and global styles
  main.jsx          React entry point
backend/
  index.js          Express contact-form API
public/             Images and other static assets
```