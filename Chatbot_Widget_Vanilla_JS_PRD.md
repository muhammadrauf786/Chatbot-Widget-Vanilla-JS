# Product Requirements Document (PRD)

**Project Title:** Chatbot Widget (Vanilla JS)
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Web Developers, Small Business Owners.

## 1. Executive Summary & Objective
A standalone, embeddable Chatbot UI. The "Chatbot Widget" is a floating UI element (a circle in the bottom right corner) that expands into a chat interface. It allows users to talk to a custom AI agent running on a Node.js backend, built purely with Vanilla JS so it can be injected into any existing HTML website without requiring React or Vue.

## 2. Core Features & Capabilities
- **Embeddable Script:** Entire frontend is bundled into a single `widget.js` file and a `widget.css` file that can be added via a `<script>` tag.
- **State Management:** Stores the conversation history in `sessionStorage` so the chat persists if the user navigates to another page on the same domain.
- **Backend API:** Connects to a basic Node.js Express server acting as a proxy to OpenAI to prevent exposing API keys in the client-side JavaScript.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Micro-frontend / Embeddable Widget.
- **Dependencies (Backend):** `express`, `openai`, `cors`.

### 3.1 Required Directory Structure
```text
Chatbot_Widget_Vanilla_JS/
├── Chatbot_Widget_Vanilla_JS_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── widget.js
│   │   └── widget.css
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Web Component" style. Explains how to embed it on a Shopify or WordPress site.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Chatbot Widget project`.
  - **Commit 2:** Message: `Build floating UI and CSS animations`.
  - **Commit 3:** Message: `Add Node.js proxy and sessionStorage`.

## 5. Security & Edge Cases
- **CORS Issues:** Since the widget will be embedded on external domains, the Node.js backend MUST have a strictly configured `cors` middleware to only accept requests from allowed domains, preventing abuse by random websites.
