// Game JavaScript for Spice Trade Adventure

document.addEventListener('DOMContentLoaded', function() {
    // Game State
    const gameState = {
        difficulty: 'medium',
        capital: 7500,
        day: 1,
        currentPort: 'lisbon',
        shipHealth: 100,
        inventory: {},
        portsVisited: ['lisbon'],
        piratesEncountered: 0,
        gameOver: false,
        selectedSpice: null,
        travelInProgress: false
    };
    
    // Game Data
    const spices = [
        { id: 'pepper', name: 'Black Pepper', icon: 'fas fa-pepper-hot', color: '#000', basePrice: 150, origin: 'India', volatility: 0.2 },
        { id: 'cinnamon', name: 'Cinnamon', icon: 'fas fa-leaf', color: '#8B4513', basePrice: 300, origin: 'Sri Lanka', volatility: 0.25 },
        { id: 'cloves', name: 'Cloves', icon: 'fas fa-seedling', color: '#8B0000', basePrice: 400, origin: 'Moluccas', volatility: 0.3 },
        { id: 'nutmeg', name: 'Nutmeg', icon: 'fas fa-circle', color: '#D2691E', basePrice: 500, origin: 'Banda Islands', volatility: 0.35 },
        { id: 'ginger', name: 'Ginger', icon: 'fas fa-root', color: '#FF8C00', basePrice: 120, origin: 'China', volatility: 0.15 },
        { id: 'saffron', name: 'Saffron', icon: 'fas fa-asterisk', color: '#FFD700', basePrice: 800, origin: 'Persia', volatility: 0.4 }
    ];
    
    const ports = {
        lisbon: { name: 'Lisbon', country: 'Portugal', x: 35, y: 45, description: 'Starting point for many Portuguese expeditions to Asia during the Age of Discovery.' },
        venice: { name: 'Venice', country: 'Italy', x: 48, y: 42, description: 'Major European trading hub that dominated Mediterranean spice trade before Portuguese discoveries.' },
        constantinople: { name: 'Constantinople', country: 'Ottoman Empire', x: 55, y: 40, description: 'Gateway between Europe and Asia, controlled key overland spice routes.' },
        alexandria: { name: 'Alexandria', country: 'Egypt', x: 58, y: 45, description: 'Important Mediterranean port for spices arriving from the Red Sea and overland routes.' },
        calicut: { name: 'Calicut', country: 'India', x: 70, y: 55, description: 'Major Indian port known as the "City of Spices", first reached by Vasco da Gama in 1498.' },
        malacca: { name: 'Malacca', country: 'Malay Peninsula', x: 78, y: 60, description: 'Strategic port controlling the Strait of Malacca, a vital choke point for spice trade.' },
        goa: { name: 'Goa', country: 'India', x: 68, y: 52, description: 'Portuguese colony established in 1510, became center of Portuguese Asian trade network.' },
        moluccas: { name: 'Moluccas', country: 'Spice Islands', x: 85, y: 65, description: 'Also known as the Spice Islands, original source of cloves and nutmeg.' }
    };
    
    const portDistances = {
        lisbon: { venice: 5, constantinople: 10, alexandria: 12, calicut: 120, malacca: 150, goa: 125, moluccas: 180 },
        venice: { lisbon: 5, constantinople: 8, alexandria: 10, calicut: 125, malacca: 155, goa: 130, moluccas: 185 },
        constantinople: { lisbon: 10, venice: 8, alexandria: 4, calicut: 115, malacca: 145, goa: 120, moluccas: 175 },
        alexandria: { lisbon: 12, venice: 10, constantinople: 4, calicut: 110, malacca: 140, goa: 115, moluccas: 170 },
        calicut: { lisbon: 120, venice: 125, constantinople: 115, alexandria: 110, malacca: 25, goa: 8, moluccas: 55 },
        malacca: { lisbon: 150, venice: 155, constantinople: 145, alexandria: 140, calicut: 25, goa: 30, moluccas: 35 },
        goa: { lisbon: 125, venice: 130, constantinople: 120, alexandria: 115, calicut: 8, malacca: 30, moluccas: 50 },
        moluccas: { lisbon: 180, venice: 185, constantinople: 175, alexandria: 170, calicut: 55, malacca: 35, goa: 50 }
    };
    
    // Current spice prices (will be updated daily)
    let currentPrices = {};
    
    // DOM Elements
    const capitalAmountEl = document.getElementById('capitalAmount');
    const currentDayEl = document.getElementById('currentDay');
    const currentLocationEl = document.getElementById('currentLocation');
    const shipHealthEl = document.getElementById('shipHealth');
    const difficultyDisplayEl = document.getElementById('difficultyDisplay');
    const shipPositionEl = document.getElementById('shipPosition');
    const currentPortInfoEl = document.getElementById('currentPortInfo');
    const spicesListEl = document.getElementById('spicesList');
    const playerInventoryEl = document.getElementById('playerInventory');
    const inventoryValueEl = document.getElementById('inventoryValue');
    const shipCapacityEl = document.getElementById('shipCapacity');
    const eventsLogEl = document.getElementById('eventsLog');
    const gameMessagesEl = document.getElementById('messagesList');
    const travelBtn = document.getElementById('travelBtn');
    const repairShipBtn = document.getElementById('repairShipBtn');
    const nextDayBtn = document.getElementById('nextDayBtn');
    const buySpiceBtn = document.getElementById('buySpiceBtn');
    const sellSpiceBtn = document.getElementById('sellSpiceBtn');
    const tradeQuantityEl = document.getElementById('tradeQuantity');
    const maxQuantityBtn = document.getElementById('maxQuantityBtn');
    const clearEventsBtn = document.getElementById('clearEventsBtn');
    const backToMenuBtn = document.getElementById('backToMenu');
    const travelModal = document.getElementById('travelModal');
    const gameOverModal = document.getElementById('gameOverModal');
    const pirateEncounterEl = document.getElementById('pirateEncounter');
    
    // Initialize game
    initGame();
    
    /**
     * Initialize the game
     */
    function initGame() {
        // Load difficulty from localStorage or default to medium
        const savedDifficulty = localStorage.getItem('spiceTradeDifficulty');
        gameState.difficulty = savedDifficulty || 'medium';
        
        // Set initial capital based on difficulty
        switch(gameState.difficulty) {
            case 'easy': gameState.capital = 10000; break;
            case 'medium': gameState.capital = 7500; break;
            case 'hard': gameState.capital = 5000; break;
        }
        
        // Update UI displays
        updateUI();
        
        // Initialize spice prices
        initializePrices();
        
        // Render spices list
        renderSpicesList();
        
        // Render inventory
        renderInventory();
        
        // Initialize port info
        updatePortInfo();
        
        // Initialize event listeners
        initGameEventListeners();
        
        // Log initial event
        addEventLog(`Welcome to the Spice Trade! You start your journey in ${ports[gameState.currentPort].name}.`);
        addGameMessage('Market prices updated for today.');
        
        // Update difficulty display
        difficultyDisplayEl.textContent = gameState.difficulty.charAt(0).toUpperCase() + gameState.difficulty.slice(1);
    }
    
    /**
     * Initialize game event listeners
     */
    function initGameEventListeners() {
        // Travel button
        travelBtn.addEventListener('click', openTravelModal);
        
        // Repair ship button
        repairShipBtn.addEventListener('click', repairShip);
        
        // Next day button
        nextDayBtn.addEventListener('click', advanceDay);
        
        // Buy spice button
        buySpiceBtn.addEventListener('click', buySelectedSpice);
        
        // Sell spice button
        sellSpiceBtn.addEventListener('click', sellSelectedSpice);
        
        // Max quantity button
        maxQuantityBtn.addEventListener('click', setMaxQuantity);
        
        // Clear events button
        clearEventsBtn.addEventListener('click', clearEvents);
        
        // Back to menu button
        backToMenuBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to return to the main menu? Your current game progress will be lost.')) {
                window.location.href = 'index.htm';
            }
        });
        
        // Trade quantity input
        tradeQuantityEl.addEventListener('change', validateQuantity);
        
        // Close modals when clicking X
        document.querySelectorAll('.close-modal').forEach(button => {
            button.addEventListener('click', function() {
                travelModal.style.display = 'none';
                gameOverModal.style.display = 'none';
            });
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === travelModal) travelModal.style.display = 'none';
            if (e.target === gameOverModal) gameOverModal.style.display = 'none';
        });
        
        // Pirate encounter buttons
        document.getElementById('fightPiratesBtn').addEventListener('click', fightPirates);
        document.getElementById('surrenderSpiceBtn').addEventListener('click', surrenderToPirates);
        document.getElementById('payPiratesBtn').addEventListener('click', payPirates);
        
        // Game over buttons
        document.getElementById('playAgainBtn').addEventListener('click', playAgain);
        document.getElementById('mainMenuBtn').addEventListener('click', () => {
            window.location.href = 'index.htm';
        });
        
        // Confirm travel button
        document.getElementById('confirmTravelBtn').addEventListener('click', confirmTravel);
    }
    
    /**
     * Initialize spice prices with random fluctuations
     */
    function initializePrices() {
        spices.forEach(spice => {
            // Base price with random fluctuation (±20%)
            const fluctuation = 1 + (Math.random() * 0.4 - 0.2);
            // Difficulty modifier (prices are higher on hard difficulty)
            const difficultyModifier = gameState.difficulty === 'hard' ? 1.3 : gameState.difficulty === 'medium' ? 1.15 : 1.0;
            
            currentPrices[spice.id] = Math.round(spice.basePrice * fluctuation * difficultyModifier);
        });
    }
    
    /**
     * Update spice prices with daily fluctuations
     */
    function updatePrices() {
        spices.forEach(spice => {
            // Current price
            let currentPrice = currentPrices[spice.id];
            
            // Random daily change based on volatility
            const changeFactor = 1 + (Math.random() * spice.volatility * 2 - spice.volatility);
            
            // Difficulty affects volatility
            const difficultyFactor = gameState.difficulty === 'hard' ? 1.5 : gameState.difficulty === 'medium' ? 1.2 : 1.0;
            
            // Calculate new price
            let newPrice = Math.round(currentPrice * changeFactor * difficultyFactor);
            
            // Ensure price doesn't go below 50% of base or above 300%
            const minPrice = Math.round(spice.basePrice * 0.5);
            const maxPrice = Math.round(spice.basePrice * 3.0);
            
            if (newPrice < minPrice) newPrice = minPrice;
            if (newPrice > maxPrice) newPrice = maxPrice;
            
            currentPrices[spice.id] = newPrice;
        });
        
        // Update spices list display
        renderSpicesList();
    }
    
    /**
     * Render the spices list for the current port
     */
    function renderSpicesList() {
        spicesListEl.innerHTML = '';
        
        spices.forEach(spice => {
            const price = currentPrices[spice.id];
            const priceChange = getPriceChange(spice.id);
            
            const spiceElement = document.createElement('div');
            spiceElement.className = 'spice-item';
            spiceElement.dataset.spiceId = spice.id;
            
            // Determine if this spice is selected
            if (gameState.selectedSpice === spice.id) {
                spiceElement.classList.add('selected');
            }
            
            spiceElement.innerHTML = `
                <div class="spice-icon" style="color: ${spice.color}">
                    <i class="${spice.icon}"></i>
                </div>
                <div class="spice-info">
                    <div class="spice-name">${spice.name}</div>
                    <div class="spice-origin">Origin: ${spice.origin}</div>
                    <div class="spice-price">$${price} per unit 
                        <span class="spice-trend ${priceChange > 0 ? 'up' : 'down'}">
                            <i class="fas fa-arrow-${priceChange > 0 ? 'up' : 'down'}"></i>
                            ${Math.abs(priceChange)}%
                        </span>
                    </div>
                </div>
            `;
            
            // Add click event to select spice
            spiceElement.addEventListener('click', () => {
                // Remove selected class from all spices
                document.querySelectorAll('.spice-item').forEach(item => {
                    item.classList.remove('selected');
                });
                
                // Add selected class to clicked spice
                spiceElement.classList.add('selected');
                gameState.selectedSpice = spice.id;
                
                // Update quantity input max value
                updateQuantityMax();
            });
            
            spicesListEl.appendChild(spiceElement);
        });
        
        // Select first spice by default
        if (!gameState.selectedSpice && spices.length > 0) {
            const firstSpice = spicesListEl.querySelector('.spice-item');
            if (firstSpice) {
                firstSpice.classList.add('selected');
                gameState.selectedSpice = spices[0].id;
            }
        }
        
        // Update quantity input max value
        updateQuantityMax();
    }
    
    /**
     * Get price change percentage for a spice
     */
    function getPriceChange(spiceId) {
        // For now, return random change for demonstration
        // In a full implementation, we would track previous prices
        return Math.round((Math.random() * 10 - 5) * 10) / 10;
    }
    
    /**
     * Render the player's inventory
     */
    function renderInventory() {
        // Calculate total inventory value
        let totalValue = 0;
        let totalUnits = 0;
        
        // Count spices in inventory
        Object.keys(gameState.inventory).forEach(spiceId => {
            totalUnits += gameState.inventory[spiceId];
            const spice = spices.find(s => s.id === spiceId);
            if (spice) {
                totalValue += gameState.inventory[spiceId] * currentPrices[spiceId];
            }
        });
        
        // Update inventory stats
        inventoryValueEl.textContent = `$${totalValue}`;
        shipCapacityEl.textContent = `${totalUnits} / 100 units`;
        
        // Check if ship is overloaded
        if (totalUnits > 100) {
            shipCapacityEl.style.color = '#e74c3c';
            addGameMessage('Warning: Your ship is overloaded! Sell some spices before traveling.');
        } else {
            shipCapacityEl.style.color = '';
        }
        
        // Clear inventory display
        playerInventoryEl.innerHTML = '';
        
        // Check if inventory is empty
        if (Object.keys(gameState.inventory).length === 0) {
            playerInventoryEl.innerHTML = `
                <div class="empty-inventory">
                    <i class="fas fa-box-open"></i>
                    <p>Your inventory is empty. Buy some spices to start trading!</p>
                </div>
            `;
            return;
        }
        
        // Add inventory items
        Object.keys(gameState.inventory).forEach(spiceId => {
            const quantity = gameState.inventory[spiceId];
            const spice = spices.find(s => s.id === spiceId);
            
            if (spice && quantity > 0) {
                const value = quantity * currentPrices[spiceId];
                
                const itemElement = document.createElement('div');
                itemElement.className = 'inventory-item';
                itemElement.innerHTML = `
                    <div class="inv-spice-name">
                        <i class="${spice.icon}" style="color: ${spice.color}; margin-right: 5px;"></i>
                        ${spice.name}
                    </div>
                    <div class="inv-spice-qty">${quantity} units</div>
                    <div class="inv-spice-value">$${value}</div>
                `;
                
                playerInventoryEl.appendChild(itemElement);
            }
        });
    }
    
    /**
     * Update the main UI elements
     */
    function updateUI() {
        capitalAmountEl.textContent = `$${gameState.capital}`;
        currentDayEl.textContent = gameState.day;
        
        const currentPort = ports[gameState.currentPort];
        currentLocationEl.textContent = `${currentPort.name}, ${currentPort.country}`;
        
        shipHealthEl.textContent = `${gameState.shipHealth}%`;
        
        // Update ship position on map
        updateShipPosition();
        
        // Update port info
        updatePortInfo();
    }
    
    /**
     * Update ship position on the map
     */
    function updateShipPosition() {
        const port = ports[gameState.currentPort];
        if (port && shipPositionEl) {
            shipPositionEl.style.left = `${port.x}%`;
            shipPositionEl.style.top = `${port.y}%`;
        }
    }
    
    /**
     * Update port information display
     */
    function updatePortInfo() {
        const port = ports[gameState.currentPort];
        if (port && currentPortInfoEl) {
            currentPortInfoEl.innerHTML = `
                <h3>Current Port: ${port.name}</h3>
                <p><strong>Country:</strong> ${port.country}</p>
                <p><strong>Historical Significance:</strong> ${port.description}</p>
            `;
        }
    }
    
    /**
     * Add an entry to the event log
     */
    function addEventLog(text) {
        const eventElement = document.createElement('div');
        eventElement.className = 'event-item';
        eventElement.innerHTML = `
            <span class="event-time">Day ${gameState.day}:</span>
            <span class="event-text">${text}</span>
        `;
        
        eventsLogEl.appendChild(eventElement);
        
        // Scroll to bottom
        eventsLogEl.scrollTop = eventsLogEl.scrollHeight;
    }
    
    /**
     * Add a game message
     */
    function addGameMessage(text) {
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        messageElement.textContent = text;
        
        gameMessagesEl.appendChild(messageElement);
        
        // Scroll to bottom
        gameMessagesEl.scrollTop = gameMessagesEl.scrollHeight;
        
        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }
    
    /**
     * Clear all events from the event log
     */
    function clearEvents() {
        eventsLogEl.innerHTML = '';
        addEventLog('Event log cleared.');
    }
    
    /**
     * Update the maximum quantity for trade based on selected spice and capital
     */
    function updateQuantityMax() {
        if (!gameState.selectedSpice) return;
        
        const spice = spices.find(s => s.id === gameState.selectedSpice);
        if (!spice) return;
        
        const price = currentPrices[gameState.selectedSpice];
        const maxAffordable = Math.floor(gameState.capital / price);
        const maxInventorySpace = 100 - getTotalInventoryUnits();
        
        // For buying, limit by capital and inventory space
        const maxBuy = Math.min(maxAffordable, maxInventorySpace);
        
        // Update input max attribute
        tradeQuantityEl.max = maxBuy;
        
        // If current value exceeds max, adjust it
        if (parseInt(tradeQuantityEl.value) > maxBuy) {
            tradeQuantityEl.value = maxBuy;
        }
    }
    
    /**
     * Get total units in inventory
     */
    function getTotalInventoryUnits() {
        return Object.values(gameState.inventory).reduce((sum, qty) => sum + qty, 0);
    }
    
    /**
     * Set trade quantity to maximum possible
     */
    function setMaxQuantity() {
        if (!gameState.selectedSpice) return;
        
        const spice = spices.find(s => s.id === gameState.selectedSpice);
        if (!spice) return;
        
        const price = currentPrices[gameState.selectedSpice];
        const maxAffordable = Math.floor(gameState.capital / price);
        const maxInventorySpace = 100 - getTotalInventoryUnits();
        
        // For buying, limit by capital and inventory space
        const maxBuy = Math.min(maxAffordable, maxInventorySpace);
        
        tradeQuantityEl.value = maxBuy > 0 ? maxBuy : 1;
    }
    
    /**
     * Validate quantity input
     */
    function validateQuantity() {
        let value = parseInt(tradeQuantityEl.value);
        
        if (isNaN(value) || value < 1) {
            tradeQuantityEl.value = 1;
        } else if (value > parseInt(tradeQuantityEl.max)) {
            tradeQuantityEl.value = tradeQuantityEl.max;
        }
    }
    
    /**
     * Buy the selected spice
     */
    function buySelectedSpice() {
        if (!gameState.selectedSpice) {
            addGameMessage('Please select a spice to buy.');
            return;
        }
        
        const spiceId = gameState.selectedSpice;
        const spice = spices.find(s => s.id === spiceId);
        const price = currentPrices[spiceId];
        const quantity = parseInt(tradeQuantityEl.value);
        
        if (isNaN(quantity) || quantity < 1) {
            addGameMessage('Please enter a valid quantity.');
            return;
        }
        
        // Check if player has enough capital
        const totalCost = price * quantity;
        if (totalCost > gameState.capital) {
            addGameMessage(`You don't have enough capital. You need $${totalCost} but only have $${gameState.capital}.`);
            return;
        }
        
        // Check if there's enough space in inventory
        const currentUnits = getTotalInventoryUnits();
        if (currentUnits + quantity > 100) {
            addGameMessage(`Not enough space in your ship. You have ${currentUnits}/100 units.`);
            return;
        }
        
        // Process purchase
        gameState.capital -= totalCost;
        
        // Add to inventory
        if (!gameState.inventory[spiceId]) {
            gameState.inventory[spiceId] = 0;
        }
        gameState.inventory[spiceId] += quantity;
        
        // Update UI
        updateUI();
        renderInventory();
        updateQuantityMax();
        
        // Add to event log
        addEventLog(`Bought ${quantity} units of ${spice.name} for $${totalCost}.`);
        addGameMessage(`Successfully purchased ${quantity} units of ${spice.name}.`);
    }
    
    /**
     * Sell the selected spice
     */
    function sellSelectedSpice() {
        if (!gameState.selectedSpice) {
            addGameMessage('Please select a spice to sell.');
            return;
        }
        
        const spiceId = gameState.selectedSpice;
        const spice = spices.find(s => s.id === spiceId);
        const price = currentPrices[spiceId];
        const quantity = parseInt(tradeQuantityEl.value);
        
        if (isNaN(quantity) || quantity < 1) {
            addGameMessage('Please enter a valid quantity.');
            return;
        }
        
        // Check if player has enough of this spice
        const currentQuantity = gameState.inventory[spiceId] || 0;
        if (currentQuantity < quantity) {
            addGameMessage(`You don't have enough ${spice.name}. You have ${currentQuantity} units.`);
            return;
        }
        
        // Process sale
        const totalValue = price * quantity;
        gameState.capital += totalValue;
        
        // Remove from inventory
        gameState.inventory[spiceId] -= quantity;
        if (gameState.inventory[spiceId] <= 0) {
            delete gameState.inventory[spiceId];
        }
        
        // Update UI
        updateUI();
        renderInventory();
        updateQuantityMax();
        
        // Add to event log
        addEventLog(`Sold ${quantity} units of ${spice.name} for $${totalValue}.`);
        addGameMessage(`Successfully sold ${quantity} units of ${spice.name}.`);
    }
    
    /**
     * Open the travel modal
     */
    function openTravelModal() {
        // Check if ship is overloaded
        if (getTotalInventoryUnits() > 100) {
            addGameMessage('Your ship is overloaded! Sell some spices before traveling.');
            return;
        }
        
        // Check if travel is already in progress
        if (gameState.travelInProgress) {
            addGameMessage('You are already traveling. Please wait until you arrive at your destination.');
            return;
        }
        
        // Populate travel ports list
        const travelPortsListEl = document.getElementById('travelPortsList');
        travelPortsListEl.innerHTML = '';
        
        Object.keys(ports).forEach(portId => {
            if (portId === gameState.currentPort) return;
            
            const port = ports[portId];
            const distance = portDistances[gameState.currentPort][portId] || 10;
            
            const portElement = document.createElement('div');
            portElement.className = 'port-option';
            portElement.dataset.portId = portId;
            portElement.innerHTML = `
                <h4>${port.name}</h4>
                <p><strong>Country:</strong> ${port.country}</p>
                <p class="port-distance"><i class="fas fa-road"></i> ${distance} days travel</p>
            `;
            
            // Add click event to select port
            portElement.addEventListener('click', () => {
                // Remove selected class from all ports
                document.querySelectorAll('.port-option').forEach(item => {
                    item.classList.remove('selected');
                });
                
                // Add selected class to clicked port
                portElement.classList.add('selected');
                
                // Update travel details
                updateTravelDetails(portId, distance);
            });
            
            travelPortsListEl.appendChild(portElement);
        });
        
        // Update current port in modal
        document.getElementById('travelCurrentPort').textContent = ports[gameState.currentPort].name;
        
        // Show modal
        travelModal.style.display = 'flex';
    }
    
    /**
     * Update travel details in the modal
     */
    function updateTravelDetails(portId, distance) {
        document.getElementById('travelDays').textContent = distance;
        
        // Calculate pirate risk based on difficulty and distance
        let risk = 'Low';
        if (gameState.difficulty === 'hard') {
            risk = distance > 50 ? 'Very High' : distance > 25 ? 'High' : 'Medium';
        } else if (gameState.difficulty === 'medium') {
            risk = distance > 50 ? 'High' : distance > 25 ? 'Medium' : 'Low';
        } else {
            risk = distance > 50 ? 'Medium' : 'Low';
        }
        
        document.getElementById('travelRisk').textContent = risk;
        
        // Store selected port and distance
        travelModal.dataset.selectedPort = portId;
        travelModal.dataset.selectedDistance = distance;
    }
    
    /**
     * Confirm travel to selected port
     */
    function confirmTravel() {
        const selectedPort = travelModal.dataset.selectedPort;
        const distance = parseInt(travelModal.dataset.selectedDistance);
        
        if (!selectedPort) {
            addGameMessage('Please select a destination port.');
            return;
        }
        
        // Close modal
        travelModal.style.display = 'none';
        
        // Start travel
        gameState.travelInProgress = true;
        travelBtn.disabled = true;
        
        // Calculate ship health loss during travel
        const healthLoss = Math.floor(distance * 0.5);
        gameState.shipHealth = Math.max(0, gameState.shipHealth - healthLoss);
        
        // Add days
        gameState.day += distance;
        
        // Add to ports visited
        if (!gameState.portsVisited.includes(selectedPort)) {
            gameState.portsVisited.push(selectedPort);
        }
        
        // Update current port
        gameState.currentPort = selectedPort;
        
        // Update UI
        updateUI();
        
        // Add to event log
        addEventLog(`Traveled from ${ports[travelModal.dataset.previousPort || 'unknown']?.name || 'unknown'} to ${ports[selectedPort].name} in ${distance} days. Ship health decreased by ${healthLoss}%.`);
        
        // Check for pirate encounter
        checkForPirateEncounter(distance);
        
        // Update prices after travel
        updatePrices();
        renderSpicesList();
        renderInventory();
        
        // Re-enable travel button
        setTimeout(() => {
            gameState.travelInProgress = false;
            travelBtn.disabled = false;
            addGameMessage(`Arrived at ${ports[selectedPort].name}. Market prices updated.`);
        }, 1000);
        
        // Check if ship is destroyed
        if (gameState.shipHealth <= 0) {
            setTimeout(() => {
                endGame('Your ship has been destroyed!', 'fas fa-ship', '#e74c3c');
            }, 1500);
        }
    }
    
    /**
     * Check for pirate encounter during travel
     */
    function checkForPirateEncounter(distance) {
        // Base chance of pirate encounter
        let encounterChance = 0.1;
        
        // Increase chance based on difficulty
        if (gameState.difficulty === 'hard') encounterChance = 0.3;
        else if (gameState.difficulty === 'medium') encounterChance = 0.2;
        
        // Increase chance based on distance
        encounterChance += distance * 0.005;
        
        // Check if encounter happens
        if (Math.random() < encounterChance) {
            gameState.piratesEncountered++;
            
            // Show pirate encounter after a short delay
            setTimeout(() => {
                showPirateEncounter();
            }, 800);
        }
    }
    
    /**
     * Show pirate encounter
     */
    function showPirateEncounter() {
        // Random pirate message
        const pirateMessages = [
            "Pirates are attacking your ship! They demand your spices or gold.",
            "Pirate ships approach! They're flying the Jolly Roger!",
            "You've been intercepted by pirates! Prepare to defend your cargo!",
            "Pirates board your ship! They're looking for valuable spices."
        ];
        
        const randomMessage = pirateMessages[Math.floor(Math.random() * pirateMessages.length)];
        document.getElementById('pirateMessage').textContent = randomMessage;
        
        // Hide outcome message
        document.getElementById('pirateOutcome').classList.add('hidden');
        
        // Show pirate encounter
        pirateEncounterEl.classList.remove('hidden');
        
        // Add to event log
        addEventLog('Pirates attacked during travel!');
    }
    
    /**
     * Fight pirates
     */
    function fightPirates() {
        // Chance of winning depends on ship health
        const winChance = gameState.shipHealth / 200; // Max 50% chance at full health
        
        if (Math.random() < winChance) {
            // Win fight
            const damage = 10 + Math.floor(Math.random() * 20);
            gameState.shipHealth = Math.max(0, gameState.shipHealth - damage);
            
            // Update outcome message
            document.getElementById('outcomeMessage').textContent = `You fought off the pirates! Your ship took ${damage}% damage.`;
            document.getElementById('pirateOutcome').classList.remove('hidden');
            
            // Add to event log
            addEventLog(`Successfully fought off pirates. Ship took ${damage}% damage.`);
            
            // Update UI
            updateUI();
            
            // Hide pirate encounter after delay
            setTimeout(() => {
                pirateEncounterEl.classList.add('hidden');
                
                // Check if ship is destroyed
                if (gameState.shipHealth <= 0) {
                    setTimeout(() => {
                        endGame('Your ship was destroyed by pirates!', 'fas fa-skull-crossbones', '#e74c3c');
                    }, 1000);
                }
            }, 3000);
        } else {
            // Lose fight - lose some spices
            const totalUnits = getTotalInventoryUnits();
            const unitsToLose = Math.floor(totalUnits * 0.3); // Lose 30% of spices
            
            // Remove spices from inventory
            if (unitsToLose > 0) {
                removeRandomSpices(unitsToLose);
            }
            
            // Also take ship damage
            const damage = 20 + Math.floor(Math.random() * 30);
            gameState.shipHealth = Math.max(0, gameState.shipHealth - damage);
            
            // Update outcome message
            document.getElementById('outcomeMessage').textContent = `You lost the fight! Pirates took ${unitsToLose} units of spices and your ship took ${damage}% damage.`;
            document.getElementById('pirateOutcome').classList.remove('hidden');
            
            // Add to event log
            addEventLog(`Lost fight against pirates. Lost ${unitsToLose} units of spices and ship took ${damage}% damage.`);
            
            // Update UI
            updateUI();
            renderInventory();
            
            // Hide pirate encounter after delay
            setTimeout(() => {
                pirateEncounterEl.classList.add('hidden');
                
                // Check if ship is destroyed
                if (gameState.shipHealth <= 0) {
                    setTimeout(() => {
                        endGame('Your ship was destroyed by pirates!', 'fas fa-skull-crossbones', '#e74c3c');
                    }, 1000);
                }
            }, 3000);
        }
    }
    
    /**
     * Surrender to pirates
     */
    function surrenderToPirates() {
        // Lose 20% of spices
        const totalUnits = getTotalInventoryUnits();
        const unitsToLose = Math.floor(totalUnits * 0.2);
        
        if (unitsToLose > 0) {
            removeRandomSpices(unitsToLose);
            
            // Update outcome message
            document.getElementById('outcomeMessage').textContent = `You surrendered ${unitsToLose} units of spices to the pirates. They let you go.`;
            document.getElementById('pirateOutcome').classList.remove('hidden');
            
            // Add to event log
            addEventLog(`Surrendered ${unitsToLose} units of spices to pirates.`);
            
            // Update UI
            renderInventory();
        } else {
            // No spices to surrender
            document.getElementById('outcomeMessage').textContent = `You have no spices to surrender! The pirates take $200 instead.`;
            document.getElementById('pirateOutcome').classList.remove('hidden');
            
            // Take money instead
            gameState.capital = Math.max(0, gameState.capital - 200);
            updateUI();
            
            // Add to event log
            addEventLog('Had no spices to surrender to pirates. Paid $200 instead.');
        }
        
        // Hide pirate encounter after delay
        setTimeout(() => {
            pirateEncounterEl.classList.add('hidden');
        }, 3000);
    }
    
    /**
     * Pay pirates
     */
    function payPirates() {
        // Pay $500
        if (gameState.capital >= 500) {
            gameState.capital -= 500;
            
            // Update outcome message
            document.getElementById('outcomeMessage').textContent = `You paid $500 to the pirates. They let you go.`;
            document.getElementById('pirateOutcome').classList.remove('hidden');
            
            // Add to event log
            addEventLog('Paid $500 to pirates to avoid conflict.');
            
            // Update UI
            updateUI();
        } else {
            // Not enough money - lose spices instead
            const totalUnits = getTotalInventoryUnits();
            const unitsToLose = Math.floor(totalUnits * 0.25);
            
            if (unitsToLose > 0) {
                removeRandomSpices(unitsToLose);
                
                // Update outcome message
                document.getElementById('outcomeMessage').textContent = `You don't have enough money! Pirates took ${unitsToLose} units of spices instead.`;
                document.getElementById('pirateOutcome').classList.remove('hidden');
                
                // Add to event log
                addEventLog(`Couldn't pay pirates. Lost ${unitsToLose} units of spices instead.`);
                
                // Update UI
                renderInventory();
            } else {
                // No spices either - take ship damage
                const damage = 30;
                gameState.shipHealth = Math.max(0, gameState.shipHealth - damage);
                
                // Update outcome message
                document.getElementById('outcomeMessage').textContent = `You have no money or spices! Pirates damage your ship (${damage}% damage).`;
                document.getElementById('pirateOutcome').classList.remove('hidden');
                
                // Add to event log
                addEventLog(`Had no money or spices for pirates. Ship took ${damage}% damage.`);
                
                // Update UI
                updateUI();
                
                // Check if ship is destroyed
                if (gameState.shipHealth <= 0) {
                    setTimeout(() => {
                        endGame('Your ship was destroyed by pirates!', 'fas fa-skull-crossbones', '#e74c3c');
                    }, 1000);
                }
            }
        }
        
        // Hide pirate encounter after delay
        setTimeout(() => {
            pirateEncounterEl.classList.add('hidden');
        }, 3000);
    }
    
    /**
     * Remove random spices from inventory
     */
    function removeRandomSpices(unitsToRemove) {
        let removed = 0;
        
        while (removed < unitsToRemove && Object.keys(gameState.inventory).length > 0) {
            // Get a random spice from inventory
            const spiceIds = Object.keys(gameState.inventory);
            const randomSpiceId = spiceIds[Math.floor(Math.random() * spiceIds.length)];
            
            // Remove one unit
            gameState.inventory[randomSpiceId]--;
            
            // If spice is now 0, remove from inventory
            if (gameState.inventory[randomSpiceId] <= 0) {
                delete gameState.inventory[randomSpiceId];
            }
            
            removed++;
        }
    }
    
    /**
     * Repair ship
     */
    function repairShip() {
        const repairCost = 500;
        
        if (gameState.capital < repairCost) {
            addGameMessage(`You need $${repairCost} to repair your ship, but you only have $${gameState.capital}.`);
            return;
        }
        
        if (gameState.shipHealth >= 100) {
            addGameMessage('Your ship is already at full health.');
            return;
        }
        
        // Repair ship
        gameState.capital -= repairCost;
        gameState.shipHealth = Math.min(100, gameState.shipHealth + 50);
        
        // Update UI
        updateUI();
        
        // Add to event log
        addEventLog(`Repaired ship for $${repairCost}. Ship health is now ${gameState.shipHealth}%.`);
        addGameMessage(`Ship repaired to ${gameState.shipHealth}% health.`);
    }
    
    /**
     * Advance to the next day
     */
    function advanceDay() {
        gameState.day++;
        
        // Update prices
        updatePrices();
        
        // Update UI
        updateUI();
        
        // Add to event log
        addEventLog('A new day begins. Market prices have changed.');
        addGameMessage('Market prices updated for the new day.');
        
        // Small chance of random event
        if (Math.random() < 0.1) {
            triggerRandomEvent();
        }
        
        // Check for win condition (after 50 days)
        if (gameState.day >= 50) {
            checkWinCondition();
        }
    }
    
    /**
     * Trigger a random event
     */
    function triggerRandomEvent() {
        const events = [
            {
                message: "A storm damages your ship!",
                action: () => {
                    const damage = 5 + Math.floor(Math.random() * 15);
                    gameState.shipHealth = Math.max(0, gameState.shipHealth - damage);
                    updateUI();
                    return `Ship took ${damage}% damage from the storm.`;
                }
            },
            {
                message: "You found a lost cargo of spices!",
                action: () => {
                    const randomSpice = spices[Math.floor(Math.random() * spices.length)];
                    const quantity = 1 + Math.floor(Math.random() * 5);
                    
                    if (!gameState.inventory[randomSpice.id]) {
                        gameState.inventory[randomSpice.id] = 0;
                    }
                    gameState.inventory[randomSpice.id] += quantity;
                    
                    renderInventory();
                    return `Found ${quantity} units of ${randomSpice.name}!`;
                }
            },
            {
                message: "A merchant offers you a special deal!",
                action: () => {
                    const randomSpice = spices[Math.floor(Math.random() * spices.length)];
                    const discount = 0.7 + Math.random() * 0.2; // 70-90% of normal price
                    currentPrices[randomSpice.id] = Math.round(currentPrices[randomSpice.id] * discount);
                    
                    renderSpicesList();
                    return `${randomSpice.name} is on sale today!`;
                }
            }
        ];
        
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        addGameMessage(randomEvent.message);
        
        const result = randomEvent.action();
        addEventLog(`Random event: ${result}`);
    }
    
    /**
     * Check win condition
     */
    function checkWinCondition() {
        // Calculate total wealth
        let inventoryValue = 0;
        Object.keys(gameState.inventory).forEach(spiceId => {
            const spice = spices.find(s => s.id === spiceId);
            if (spice) {
                inventoryValue += gameState.inventory[spiceId] * currentPrices[spiceId];
            }
        });
        
        const totalWealth = gameState.capital + inventoryValue;
        
        // Win conditions based on difficulty
        let winThreshold = 0;
        switch(gameState.difficulty) {
            case 'easy': winThreshold = 15000; break;
            case 'medium': winThreshold = 20000; break;
            case 'hard': winThreshold = 25000; break;
        }
        
        if (totalWealth >= winThreshold) {
            endGame(`Congratulations! You've built a successful spice trading empire with $${totalWealth} in total wealth!`, 'fas fa-trophy', '#f39c12');
        }
    }
    
    /**
     * End the game
     */
    function endGame(message, icon, color) {
        if (gameState.gameOver) return;
        
        gameState.gameOver = true;
        
        // Calculate final stats
        const totalUnits = getTotalInventoryUnits();
        let inventoryValue = 0;
        Object.keys(gameState.inventory).forEach(spiceId => {
            const spice = spices.find(s => s.id === spiceId);
            if (spice) {
                inventoryValue += gameState.inventory[spiceId] * currentPrices[spiceId];
            }
        });
        
        const totalWealth = gameState.capital + inventoryValue;
        
        // Update game over modal
        document.getElementById('gameOverTitle').innerHTML = `<i class="${icon}" style="color: ${color};"></i> Game Complete`;
        
        document.getElementById('gameResult').innerHTML = `
            <i class="${icon}" style="color: ${color}; font-size: 4rem; margin-bottom: 1rem;"></i>
            <h3>${message}</h3>
            <p>Total Wealth: $${totalWealth}</p>
        `;
        
        document.getElementById('finalDays').textContent = gameState.day;
        document.getElementById('finalCapital').textContent = `$${gameState.capital}`;
        document.getElementById('finalPorts').textContent = gameState.portsVisited.length;
        document.getElementById('finalPirates').textContent = gameState.piratesEncountered;
        
        // Show game over modal
        gameOverModal.style.display = 'flex';
        
        // Disable game buttons
        travelBtn.disabled = true;
        repairShipBtn.disabled = true;
        nextDayBtn.disabled = true;
        buySpiceBtn.disabled = true;
        sellSpiceBtn.disabled = true;
    }
    
    /**
     * Play again (restart game)
     */
    function playAgain() {
        // Close modal
        gameOverModal.style.display = 'none';
        
        // Reset game state
        gameState.capital = gameState.difficulty === 'easy' ? 10000 : gameState.difficulty === 'medium' ? 7500 : 5000;
        gameState.day = 1;
        gameState.currentPort = 'lisbon';
        gameState.shipHealth = 100;
        gameState.inventory = {};
        gameState.portsVisited = ['lisbon'];
        gameState.piratesEncountered = 0;
        gameState.gameOver = false;
        gameState.selectedSpice = null;
        gameState.travelInProgress = false;
        
        // Re-enable buttons
        travelBtn.disabled = false;
        repairShipBtn.disabled = false;
        nextDayBtn.disabled = false;
        buySpiceBtn.disabled = false;
        sellSpiceBtn.disabled = false;
        
        // Clear event log
        eventsLogEl.innerHTML = '';
        gameMessagesEl.innerHTML = '';
        
        // Reinitialize game
        initializePrices();
        renderSpicesList();
        renderInventory();
        updateUI();
        
        // Add initial events
        addEventLog(`Welcome back! Starting new game on ${gameState.difficulty} difficulty.`);
        addGameMessage('Market prices updated for today.');
    }
});
