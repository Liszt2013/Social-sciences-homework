// Main page JavaScript for Spice Trade Adventure

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const difficultyOptions = document.querySelectorAll('.difficulty-option');
    const startGameBtn = document.getElementById('startGameBtn');
    const instructionsLink = document.getElementById('instructionsLink');
    const aboutLink = document.getElementById('aboutLink');
    const instructionsModal = document.getElementById('instructionsModal');
    const aboutModal = document.getElementById('aboutModal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    // Selected difficulty
    let selectedDifficulty = null;
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize modals
    initModals();
    
    /**
     * Initialize all event listeners
     */
    function initEventListeners() {
        // Difficulty selection
        difficultyOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove selected class from all options
                difficultyOptions.forEach(opt => opt.classList.remove('selected'));
                
                // Add selected class to clicked option
                this.classList.add('selected');
                
                // Update selected difficulty
                selectedDifficulty = this.getAttribute('data-difficulty');
                
                // Update button text and enable it
                startGameBtn.disabled = false;
                startGameBtn.innerHTML = `<i class="fas fa-play-circle"></i> Start ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)} Adventure`;
                
                // Update hint text
                const hint = document.querySelector('.hint');
                if (hint) {
                    hint.textContent = `Starting capital: $${getStartingCapital(selectedDifficulty)}`;
                }
            });
        });
        
        // Start game button
        startGameBtn.addEventListener('click', function() {
            if (!selectedDifficulty) return;
            
            // Save difficulty to localStorage
            localStorage.setItem('spiceTradeDifficulty', selectedDifficulty);
            
            // Redirect to game page
            window.location.href = 'game.html';
        });
        
        // Instructions link
        instructionsLink.addEventListener('click', function(e) {
            e.preventDefault();
            instructionsModal.style.display = 'flex';
        });
        
        // About link
        aboutLink.addEventListener('click', function(e) {
            e.preventDefault();
            aboutModal.style.display = 'flex';
        });
    }
    
    /**
     * Initialize modal functionality
     */
    function initModals() {
        // Close modal when clicking X
        closeModalButtons.forEach(button => {
            button.addEventListener('click', function() {
                instructionsModal.style.display = 'none';
                aboutModal.style.display = 'none';
            });
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === instructionsModal) {
                instructionsModal.style.display = 'none';
            }
            if (e.target === aboutModal) {
                aboutModal.style.display = 'none';
            }
        });
    }
    
    /**
     * Get starting capital based on difficulty
     * @param {string} difficulty - Game difficulty
     * @returns {number} Starting capital
     */
    function getStartingCapital(difficulty) {
        switch(difficulty) {
            case 'easy': return 10000;
            case 'medium': return 7500;
            case 'hard': return 5000;
            default: return 7500;
        }
    }
    
    // Add some visual effects to difficulty options on hover
    difficultyOptions.forEach(option => {
        option.addEventListener('mouseenter', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
            }
        });
        
        option.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = '';
                this.style.boxShadow = '';
            }
        });
    });
    
    // Add animation to page elements
    animatePageElements();
    
    /**
     * Add subtle animations to page elements
     */
    function animatePageElements() {
        // Animate stats items with delay
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s, transform 0.5s';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100 + (index * 100));
        });
        
        // Animate difficulty options
        const difficultyOpts = document.querySelectorAll('.difficulty-option');
        difficultyOpts.forEach((opt, index) => {
            opt.style.opacity = '0';
            opt.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                opt.style.transition = 'opacity 0.5s, transform 0.5s';
                opt.style.opacity = '1';
                opt.style.transform = 'translateY(0)';
            }, 400 + (index * 150));
        });
    }
});
