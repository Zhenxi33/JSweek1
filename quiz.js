// quiz.js - Main Application Router
class QuizApp {
    constructor() {
        this.currentView = 'play';
        this.init();
    }
    
    init() {
        console.log('Quiz App Initializing...');
        
        // Setup navigation event listeners
        document.getElementById('nav-play').addEventListener('click', (e) => {
            e.preventDefault();
            this.loadView('play');
        });
        
        document.getElementById('nav-edit').addEventListener('click', (e) => {
            e.preventDefault();
            this.loadView('edit');
        });
        
        // Load initial view
        this.loadView('play');
        
        console.log('Quiz App Ready!');
    }
    
    loadView(viewName) {
        console.log(`Loading view: ${viewName}`);
        this.currentView = viewName;
        
        // Update navigation active state
        this.updateNavActiveState(viewName);
        
        // Clear previous content with a loader
        document.getElementById('content').innerHTML = `
            <div class="text-center" style="padding: 50px;">
                <div style="font-size: 24px; color: rgb(187, 128, 255);">Loading ${viewName} view...</div>
            </div>
        `;
        
        // Load the view HTML
        fetch(`views/${viewName}/${viewName}.html`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${viewName} view (Status: ${response.status})`);
                }
                return response.text();
            })
            .then(html => {
                document.getElementById('content').innerHTML = html;
                
                // Load and execute the view's JavaScript
                return this.loadViewScript(viewName);
            })
            .then(() => {
                console.log(`${viewName} view loaded successfully`);
            })
            .catch(error => {
                console.error(`Error loading ${viewName} view:`, error);
                this.showError(viewName, error.message);
            });
    }
    
    updateNavActiveState(viewName) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current nav link
        const activeLink = document.getElementById(`nav-${viewName}`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    loadViewScript(viewName) {
        return new Promise((resolve, reject) => {
            // Clean up any previous view scripts first
            this.cleanupOldScripts();
            
            const script = document.createElement('script');
            script.src = `views/${viewName}/${viewName}.js`;
            script.onload = () => {
                console.log(`${viewName} script loaded successfully`);
                resolve();
            };
            script.onerror = (e) => {
                console.error(`Failed to load ${viewName} script:`, e);
                reject(new Error(`Failed to load ${viewName} script`));
            };
            script.id = `script-${viewName}`;
            document.body.appendChild(script);
        });
    }
    
    cleanupOldScripts() {
        // Remove all dynamically added view scripts
        const oldScripts = document.querySelectorAll('script[id^="script-"]');
        oldScripts.forEach(script => script.remove());
        
        // Also clean up any view-specific global objects
        const views = ['play', 'edit'];
        views.forEach(view => {
            if (window[`${view}View`]) {
                try {
                    // If the view has a cleanup method, call it
                    if (window[`${view}View`].destroy) {
                        window[`${view}View`].destroy();
                    }
                    delete window[`${view}View`];
                } catch (e) {
                    console.warn(`Error cleaning up ${view}View:`, e);
                }
            }
        });
    }
    
    showError(viewName, message) {
        document.getElementById('content').innerHTML = `
            <div class="error">
                <h2>⚠️ Error Loading ${viewName.charAt(0).toUpperCase() + viewName.slice(1)} View</h2>
                <p>${message}</p>
                <p>Please check if the view files exist in the correct location.</p>
                <div style="margin-top: 30px;">
                    <button onclick="window.quizApp.loadView('play')" class="retry-btn">
                        Go to Play View
                    </button>
                    <button onclick="window.location.reload()" class="retry-btn" style="margin-left: 15px; background: #666;">
                        Refresh Page
                    </button>
                </div>
            </div>
        `;
    }
}

// Initialize the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApp();
});