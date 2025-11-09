// Authentication and user management
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }

        // Add event listeners
        this.addEventListeners();
    }

    addEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
    }

    handleLogin() {
        const usernameInput = document.getElementById('username');
        const username = usernameInput.value.trim();

        if (username) {
            this.currentUser = {
                username: username,
                loginTime: new Date().toISOString(),
                id: Date.now().toString()
            };

            // Save to localStorage
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

            // Store in users list
            this.saveUserToHistory(this.currentUser);

            // Redirect to chat
            window.location.href = 'chat.html';
        }
    }

    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }

    saveUserToHistory(user) {
        let users = JSON.parse(localStorage.getItem('chatUsers') || '[]');
        
        // Check if user already exists
        const existingUserIndex = users.findIndex(u => u.username === user.username);
        
        if (existingUserIndex !== -1) {
            // Update existing user
            users[existingUserIndex].lastLogin = user.loginTime;
        } else {
            // Add new user
            users.push({
                username: user.username,
                firstLogin: user.loginTime,
                lastLogin: user.loginTime
            });
        }

        localStorage.setItem('chatUsers', JSON.stringify(users));
    }

    updateUI() {
        const welcomeElements = document.querySelectorAll('#userWelcome');
        welcomeElements.forEach(element => {
            if (this.currentUser) {
                element.textContent = `Welcome, ${this.currentUser.username}!`;
            }
        });
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Initialize auth manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthManager();
});

// Protect pages - redirect to login if not authenticated
if (!window.location.pathname.includes('index.html') && 
    !window.location.pathname.includes('about.html')) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser && window.location.pathname.includes('chat.html')) {
        window.location.href = 'index.html';
    }
}