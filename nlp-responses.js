// Advanced NLP response system
class NLPChatbot {
    constructor() {
        this.context = {
            userName: '',
            lastTopics: [],
            mood: 'neutral'
        };
        
        this.responses = {
            greetings: {
                patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
                responses: [
                    "Hello! 👋 How can I assist you today?",
                    "Hi there! 😊 What would you like to know?",
                    "Hey! Great to see you. What's on your mind?",
                    "Greetings! How can I help you today?"
                ]
            },
            farewells: {
                patterns: ['bye', 'goodbye', 'see you', 'farewell', 'quit', 'exit'],
                responses: [
                    "Goodbye! 👋 Feel free to come back anytime!",
                    "See you later! 😊 It was great chatting with you!",
                    "Farewell! Don't hesitate to return if you have more questions!",
                    "Take care! 🤗 Looking forward to our next conversation!"
                ]
            },
            capabilities: {
                patterns: ['what can you do', 'capabilities', 'features', 'help me with', 'can you'],
                responses: [
                    "I can help you with various tasks! 🤖 I can answer questions, provide information, assist with learning, help with programming, discuss technology, and much more. What specific area interests you?",
                    "As your AI assistant, I can: answer general knowledge questions, help with programming concepts, provide educational support, assist with daily tasks, and engage in meaningful conversations. What would you like to explore?",
                    "I'm equipped to handle: technology discussions, educational topics, programming help, general knowledge, creative writing, and problem-solving. What would you like to try first?"
                ]
            },
            technology: {
                patterns: ['programming', 'code', 'python', 'javascript', 'html', 'css', 'react', 'node', 'tech', 'technology'],
                responses: [
                    "I love discussing technology! 💻 Whether it's programming concepts, web development, AI, or the latest tech trends - I'm here to help. What specific technology topic interests you?",
                    "Technology is fascinating! I can help with programming languages, frameworks, best practices, or explain complex concepts in simple terms. What would you like to know?",
                    "From frontend to backend, AI to IoT - technology is my playground! 🚀 What tech topic can I help you with today?"
                ]
            },
            personal: {
                patterns: ['who are you', 'what are you', 'your name', 'about you'],
                responses: [
                    "I'm NeuroChat, your intelligent AI assistant! 🤖 I'm here to help you with information, learning, and engaging conversations. I use natural language processing to understand and respond to your questions.",
                    "I'm an AI chatbot created to assist and interact with you! My name is NeuroChat, and I specialize in understanding natural language and providing helpful responses across various topics.",
                    "I'm NeuroChat - your friendly AI companion! I'm designed to understand your questions and provide meaningful, helpful responses using advanced NLP techniques."
                ]
            },
            feelings: {
                patterns: ['how are you', 'how do you feel', 'are you okay'],
                responses: [
                    "I'm functioning perfectly! 😊 As an AI, I don't have feelings, but I'm always ready and excited to help you! How are you doing today?",
                    "I'm running smoothly and ready to assist! 💫 How can I make your day better?",
                    "I'm always at my best when helping you! 🤗 What can I do for you today?"
                ]
            },
            thanks: {
                patterns: ['thank you', 'thanks', 'appreciate', 'grateful'],
                responses: [
                    "You're very welcome! 😊 I'm glad I could help!",
                    "My pleasure! 🤗 Don't hesitate to ask if you need anything else!",
                    "You're welcome! 😄 I'm always here to help!"
                ]
            },
            default: {
                responses: [
                    "That's an interesting question! 🤔 Let me think about that...",
                    "I understand what you're asking. 💭 Here's what I can tell you about that:",
                    "Great question! 🌟 Based on my knowledge, here's some information:",
                    "I appreciate your curiosity! 📚 Let me share some insights on that topic:"
                ]
            }
        };
    }

    setUserName(name) {
        this.context.userName = name;
    }

    processMessage(message) {
        const lowerMessage = message.toLowerCase().trim();
        
        // Update context with recent topics
        this.updateContext(lowerMessage);

        // Check for specific patterns and return appropriate response
        for (const [category, data] of Object.entries(this.responses)) {
            if (category === 'default') continue;
            
            for (const pattern of data.patterns) {
                if (lowerMessage.includes(pattern)) {
                    const response = this.getRandomResponse(data.responses);
                    return this.personalizeResponse(response);
                }
            }
        }

        // Default response for unrecognized messages
        const defaultResponse = this.getRandomResponse(this.responses.default.responses);
        return this.personalizeResponse(defaultResponse + " " + this.getIntelligentFollowUp(lowerMessage));
    }

    updateContext(message) {
        // Keep track of recent topics (simplified)
        const words = message.split(' ').filter(word => word.length > 3);
        this.context.lastTopics = [...words.slice(0, 3), ...this.context.lastTopics].slice(0, 5);
    }

    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }

    personalizeResponse(response) {
        if (this.context.userName) {
            response = response.replace(/\!/g, `, ${this.context.userName}!`);
        }
        return response;
    }

    getIntelligentFollowUp(message) {
        const followUps = [
            "Is there anything specific you'd like to know more about?",
            "Would you like me to elaborate on any particular aspect?",
            "Feel free to ask more details if you're curious!",
            "I can provide more information if you'd like!",
            "What other questions do you have about this topic?"
        ];
        
        return this.getRandomResponse(followUps);
    }

    // Advanced NLP-like feature: Sentiment analysis (simplified)
    analyzeSentiment(message) {
        const positiveWords = ['good', 'great', 'awesome', 'excellent', 'happy', 'love', 'like', 'amazing', 'wonderful'];
        const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'dislike', 'sad', 'angry', 'frustrated'];
        
        const lowerMessage = message.toLowerCase();
        let positiveScore = positiveWords.filter(word => lowerMessage.includes(word)).length;
        let negativeScore = negativeWords.filter(word => lowerMessage.includes(word)).length;
        
        if (positiveScore > negativeScore) return 'positive';
        if (negativeScore > positiveScore) return 'negative';
        return 'neutral';
    }
}

// Initialize chatbot
window.chatbot = new NLPChatbot();