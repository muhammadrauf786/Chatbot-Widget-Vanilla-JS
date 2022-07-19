# AI Chatbot Widget (Vanilla JS)

![Status](https://img.shields.io/badge/Status-Completed-brightgreen)
![Tech Stack](https://img.shields.io/badge/Tech-Vanilla%20JS%20|%20Node.js-blue)
![License](https://img.shields.io/badge/License-MIT-green)

A standalone, easily embeddable AI Chatbot UI built entirely in Vanilla JS, powered by a secure Node.js (Express) backend proxy.

## 🚀 Features
- **Micro-Frontend:** Embeds via a single `<script>` tag. No React or Vue required.
- **Premium Design:** Floating action button, smooth micro-animations, typing indicators.
- **Session Persistence:** Remembers chat history across page reloads on the same domain using `sessionStorage`.
- **Secure Backend:** Node.js backend hides the OpenAI API key and manages requests securely.

## 🛠 Setup & Installation

### Backend
1. Ensure Node.js is installed.
2. Clone this repository and navigate to this folder.
3. Run `npm install` to install backend dependencies (`express`, `openai`, `cors`).
4. Create a `.env` file in the root and add your API key:
   ```env
   OPENAI_API_KEY=sk-your-openai-key-here
   PORT=3000
   ```
5. Start the server:
   ```bash
   npm start
   ```

### Frontend (Embedding)
To add this widget to your own HTML website (WordPress, Shopify, etc.), simply add this line to your `<body>`:
```html
<script src="http://localhost:3000/widget.js"></script>
```

> **Disclaimer (White-Hat / Educational):** 
> This tool is intended for educational purposes and internal tooling. Be sure to configure CORS strictly in production (`origin: 'https://yourwebsite.com'`) to prevent unauthorized domains from using your API key.

## 📜 License
MIT License.
