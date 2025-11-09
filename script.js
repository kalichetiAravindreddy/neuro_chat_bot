// Main chat application logic - FIXED SCROLLING
class ChatApplication {
    constructor() {
        this.chatbot = window.chatbot;
        this.messages = [];
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        const currentUser = window.authManager?.getCurrentUser();
        if (currentUser) {
            this.chatbot.setUserName(currentUser.username);
            setTimeout(() => this.showWelcomeMessage(currentUser.username), 1000);
        }

        this.addEventListeners();
        this.loadMessages();
        
        // Force scroll to bottom after setup
        setTimeout(() => this.scrollToBottom(), 500);
    }

    addEventListeners() {
        const messageInput = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');

        if (messageInput && sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });

            messageInput.addEventListener('input', () => {
                messageInput.style.height = 'auto';
                messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
            });
        }

        // Improved scroll handling
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            // Auto-scroll when new messages are added
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList') {
                        this.scrollToBottom();
                    }
                });
            });
            
            observer.observe(chatMessages, { 
                childList: true, 
                subtree: true 
            });
        }
    }

    scrollToBottom() {
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            // Use requestAnimationFrame for smooth scrolling
            requestAnimationFrame(() => {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            });
        }
    }

    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();

        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');

        // Clear input and reset height
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Show typing indicator
        this.showTypingIndicator();

        // Get bot response
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.chatbot.processMessage(message);
            this.addMessage(response, 'bot');
            this.saveMessages();
            
            // Ensure scroll after bot response
            this.scrollToBottom();
        }, 1000 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-text">${this.formatMessage(text)}</div>
            <div class="message-time">${time}</div>
        `;

        chatMessages.appendChild(messageDiv);

        // Add to messages history
        this.messages.push({
            text,
            sender,
            time: new Date().toISOString()
        });

        // Scroll to bottom immediately after adding message
        this.scrollToBottom();
    }

    // ... rest of the methods remain the same ...
    formatMessage(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" style="color: inherit; text-decoration: underline;">$1</a>');
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;

        chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    showWelcomeMessage(username) {
        const welcomeMessages = [
            `Welcome back, ${username}! 🌟 I'm NeuroChat, your AI assistant. How can I help you today?`,
            `Great to see you, ${username}! 🤖 I'm here and ready to assist with anything you need.`,
            `Hello ${username}! 💫 Your intelligent assistant is online. What would you like to explore today?`
        ];
        
        const randomWelcome = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
        this.addMessage(randomWelcome, 'bot');
    }

    saveMessages() {
        const recentMessages = this.messages.slice(-50);
        localStorage.setItem('chatHistory', JSON.stringify(recentMessages));
    }

    loadMessages() {
        try {
            const savedMessages = localStorage.getItem('chatHistory');
            if (savedMessages) {
                const messages = JSON.parse(savedMessages);
                messages.forEach(msg => {
                    this.addMessage(msg.text, msg.sender);
                });
            }
        } catch (error) {
            console.log('No previous messages found');
        }
    }
}
// Add typing indicator styles
const typingStyles = `
    .typing-indicator {
        background: white !important;
        border: 1px solid #e0e0e0 !important;
    }
    
    .typing-dots {
        display: flex;
        gap: 4px;
        padding: 10px;
    }
    
    .typing-dots span {
        width: 8px;
        height: 8px;
        background: #999;
        border-radius: 50%;
        animation: typingBounce 1.4s infinite ease-in-out;
    }
    
    .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
    .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typingBounce {
        0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
        40% { transform: scale(1); opacity: 1; }
    }
`;

// Inject typing styles
const styleSheet = document.createElement('style');
styleSheet.textContent = typingStyles;
document.head.appendChild(styleSheet);

// Initialize chat application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('chatMessages')) {
        window.chatApp = new ChatApplication();
    }
});