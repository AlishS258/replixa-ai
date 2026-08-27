# ✦ Replixa AI

> AI-powered reply assistant that helps you write better messages in seconds.

Replixa AI transforms emails, DMs, and everyday messages into polished replies using AI. Choose a tone, generate a response, improve it, copy it, or save it as a reusable template.

## ✨ Features

* 🤖 AI-powered reply generation
* 🎭 Multiple tones: Professional, Friendly, Polite, Confident, Short
* ✨ Improve generated replies
* 📋 One-click copy
* 📚 Save and reuse custom templates
* 🗑️ Delete individual templates
* 🧹 Clear all saved templates
* ⚡ Quick reply templates
* 💾 LocalStorage template persistence
* 📱 Responsive design
* 🎨 Clean, modern light-theme UI

## 🛠️ Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Google Gemini API
* LocalStorage

## 🧠 How It Works

```text
Message
   ↓
Choose Tone
   ↓
Replixa AI
   ↓
Google Gemini
   ↓
Generated Reply
   ↓
Copy / Improve / Save
```

## 📂 Project Structure

```text
replixa-ai/
│
├── src/
│   └── app/
│       ├── api/
│       │   └── generate/
│       │       └── route.ts
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
│
├── public/
├── .env.local
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

### Install dependencies

```bash
npm install
```

### Add environment variable

Create `.env.local`:

```env
GEMINI_API_KEY=your_api_key_here
```

> Never commit your `.env.local` file or expose your API key publicly.

### Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 🎯 Use Cases

Replixa AI can help with:

* 📧 Professional emails
* 💼 Client communication
* 🤝 Business follow-ups
* 📅 Meeting confirmations
* 🙏 Thank-you messages
* 💬 Social media replies
* 📩 Customer responses
* ⚡ Everyday communication

## 🚀 Future Improvements

* User authentication
* Cloud template storage
* Gmail integration
* Outlook integration
* LinkedIn reply generation
* Reply history
* Multiple language support
* Custom tones
* Chrome extension

## 🧩 What I Learned

* Next.js App Router
* React state management
* TypeScript
* API routes
* Gemini API integration
* Environment variables
* Tailwind CSS
* LocalStorage
* Async API requests
* Error handling
* Responsive UI development
* AI application development

## 🌐 Live Demo

Coming soon.

## 👩‍💻 Author

**Alishba Azhar**

AI Developer | Next.js | TypeScript | AI Applications

GitHub: **AlishS258**

## 📄 License

This project is licensed under the MIT License.
