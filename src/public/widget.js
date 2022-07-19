(function() {
    // Inject CSS dynamically
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    // In production, this should point to your hosted absolute URL
    link.href = 'http://localhost:3000/widget.css';
    document.head.appendChild(link);

    // Create Widget Container
    const container = document.createElement('div');
    container.id = 'ai-chatbot-widget-container';
    
    // HTML Template
    container.innerHTML = `
        <div id="ai-chat-window" class="ai-chat-hidden">
            <div class="ai-chat-header">
                <div>
                    <span class="ai-chat-title">AI Assistant</span>
                    <span class="ai-chat-status">Online</span>
                </div>
                <button id="ai-chat-close">&times;</button>
            </div>
            <div id="ai-chat-messages">
                <div class="ai-message ai-system">Hi there! How can I help you today?</div>
            </div>
            <div class="ai-chat-input-area">
                <input type="text" id="ai-chat-input" placeholder="Type your message..." />
                <button id="ai-chat-send">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                </button>
            </div>
        </div>
        <button id="ai-chat-trigger">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        </button>
    `;
    document.body.appendChild(container);

    // DOM Elements
    const chatWindow = document.getElementById('ai-chat-window');
    const chatTrigger = document.getElementById('ai-chat-trigger');
    const chatClose = document.getElementById('ai-chat-close');
    const chatInput = document.getElementById('ai-chat-input');
    const chatSend = document.getElementById('ai-chat-send');
    const chatMessages = document.getElementById('ai-chat-messages');

    // State (Using sessionStorage to persist across page reloads on same domain)
    let messages = [];
    const SESSION_KEY = 'ai_chatbot_history';

    // Load History
    const loadHistory = () => {
        const saved = sessionStorage.getItem(SESSION_KEY);
        if (saved) {
            messages = JSON.parse(saved);
            // Clear default message
            chatMessages.innerHTML = '';
            messages.forEach(msg => appendMessage(msg.role, msg.content, false));
            scrollToBottom();
        }
    };

    const saveHistory = () => {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    };

    // UI Toggles
    chatTrigger.addEventListener('click', () => {
        chatWindow.classList.remove('ai-chat-hidden');
        chatTrigger.style.transform = 'scale(0)';
        setTimeout(() => chatTrigger.style.display = 'none', 300);
        chatInput.focus();
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.add('ai-chat-hidden');
        chatTrigger.style.display = 'flex';
        setTimeout(() => chatTrigger.style.transform = 'scale(1)', 10);
    });

    // Messaging Logic
    const appendMessage = (role, text, animate = true) => {
        const div = document.createElement('div');
        div.className = \`ai-message \${role === 'user' ? 'ai-user' : 'ai-system'}\`;
        if (animate) div.style.animation = 'ai-slide-up 0.3s ease forwards';
        div.textContent = text;
        chatMessages.appendChild(div);
        scrollToBottom();
    };

    const scrollToBottom = () => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showTypingIndicator = () => {
        const div = document.createElement('div');
        div.id = 'ai-typing';
        div.className = 'ai-message ai-system';
        div.innerHTML = '<span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>';
        chatMessages.appendChild(div);
        scrollToBottom();
    };

    const removeTypingIndicator = () => {
        const typing = document.getElementById('ai-typing');
        if (typing) typing.remove();
    };

    const sendMessage = async () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // UI Update
        chatInput.value = '';
        appendMessage('user', text);
        showTypingIndicator();

        // State Update
        messages.push({ role: 'user', content: text });
        saveHistory();

        try {
            // API Call (Update to your hosted backend URL in production)
            const response = await fetch('http://localhost:3000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages })
            });

            if (!response.ok) throw new Error('API Error');
            
            const data = await response.json();
            
            removeTypingIndicator();
            appendMessage('assistant', data.reply);
            
            messages.push({ role: 'assistant', content: data.reply });
            saveHistory();
        } catch (error) {
            console.error('Chatbot error:', error);
            removeTypingIndicator();
            appendMessage('assistant', 'Sorry, I am having trouble connecting right now.');
        }
    };

    // Events
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Initialize
    loadHistory();
})();
