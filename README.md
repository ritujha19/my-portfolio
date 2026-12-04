# Ritu Jha — Personal Portfolio

A responsive personal portfolio built with **React, Vite, and Tailwind CSS** to showcase my projects, technical skills, experience, and background as a web developer.

🌐 **Live Portfolio:** [View My Portfolio](https://my-portfolio-alpha-ten-75.vercel.app/)

## ✨ Features

- Responsive design for desktop, tablet, and mobile devices.
- Dark and light theme support.
- Dedicated Home, About, Projects, and Contact sections.
- Interactive project cards and technical skills showcase.
- Animated backgrounds, text effects, and UI components.
- Contact form integrated with an Express backend.
- Email notifications powered by Resend.

## 🛠️ Tech Stack

**Frontend**
- React 19
- JavaScript
- React Router
- Vite
- Tailwind CSS 4
- Motion
- Aceternity UI-inspired components

**Backend**
- Node.js
- Express.js
- Resend API

**Tools**
- Git & GitHub
- VS Code
- Vercel

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/ritujha19/my-portfolio.git
```

### 2. Navigate to the project directory

```bash
cd portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📧 Contact Form Backend Setup

The contact form uses a separate Express backend with Resend for sending messages.

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
RESEND_API_KEY=your_resend_api_key
EMAIL=your_verified_email@example.com
PORT=5000
```

Replace the placeholder values with your own Resend credentials.

### 4. Start the backend server

```bash
npm run dev
```

The frontend currently sends contact form submissions to:

```text
http://localhost:5000/contact
```

For deployment, configure the frontend to use your deployed backend API endpoint.

**Important:** Never commit your `.env` file or expose your API keys publicly.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |

## 📁 Project Structure

```text
portfolio/
├── src/
│   ├── components/        # Reusable animated UI components
│   ├── customComponent/   # Pages and custom components
│   ├── assets/            # Images, CV, and other assets
│   ├── App.jsx            # Application routes
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
│
├── backend/
│   └── index.js           # Express contact form API
│
├── public/                # Static assets
├── package.json
└── README.md
```

## 🌐 Deployment

The portfolio frontend is deployed on Vercel.

**Live Website:** https://my-portfolio-alpha-ten-75.vercel.app/

## 📬 Contact

If you would like to connect, collaborate, or discuss a project, feel free to reach out through the contact form on my portfolio.

---

⭐ If you find my work interesting, feel free to explore my projects!