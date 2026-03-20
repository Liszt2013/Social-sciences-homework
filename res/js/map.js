// Map JavaScript for Spice Trade Adventure

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const worldMap = document.getElementById('worldMap');
    const portMarkers = document.querySelectorAll('.port-marker');
    
    // Initialize map
    initMap();
    
    /**
     * Initialize the map
     */
    function initMap() {
        // Add click event to port markers
        portMarkers.forEach(marker => {
            marker.addEventListener('click', function() {
                const portId = this.getAttribute('data-port');
                highlightPort(portId);
                
                // Show port info tooltip
                showPortInfo(portId);
            });
        });
        
        // Draw trade routes
        drawTradeRoutes();
        
        // Initialize port info tooltip
        initPortInfoTooltip();
    }
    
    /**
     * Highlight a port on the map
     */
    function highlightPort(portId) {
        // Remove highlight from all ports
        portMarkers.forEach(marker => {
            marker.querySelector('.port-dot').style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.5)';
        });
        
        // Highlight selected port
        const selectedMarker = document.querySelector(`.port-marker[data-port="${portId}"]`);
        if (selectedMarker) {
            selectedMarker.querySelector('.port-dot').style.boxShadow = '0 0 20px 5px #f39c12';
            
            // Animate the highlight
            selectedMarker.style.animation = 'pulse 1s';
            setTimeout(() => {
                selectedMarker.style.animation = '';
            }, 1000);
        }
    }
    
    /**
     * Show port information
     */
    function showPortInfo(portId) {
        // Define port information
        const portInfo = {
            lisbon: {
                name: 'Lisbon',
                country: 'Portugal',
                description: 'Capital of Portugal and starting point for many expeditions during the Age of Discovery. Henry the Navigator established a navigation school here.',
                spices: 'Mainly a trading hub for spices from Asia'
            },
            venice: {
                name: 'Venice',
                country: 'Italy',
                description: 'Powerful maritime republic that dominated Mediterranean trade before the Portuguese discovered sea routes to Asia.',
                spices: 'Traded spices from the East through overland routes'
            },
            constantinople: {
                name: 'Constantinople',
                country: 'Ottoman Empire',
                description: 'Capital of the Byzantine Empire, later Ottoman Empire. Controlled key overland trade routes between Europe and Asia.',
                spices: 'Major hub for spices traveling along the Silk Road'
            },
            alexandria: {
                name: 'Alexandria',
                country: 'Egypt',
                description: 'Important Mediterranean port where spices from the Red Sea and overland routes were transferred to European merchants.',
                spices: 'Gateway for spices from India and Southeast Asia'
            },
            calicut: {
                name: 'Calicut',
                country: 'India',
                description: 'Major port on the Malabar Coast of India. Known as the "City of Spices". Vasco da Gama arrived here in 1498.',
                spices: 'Source of black pepper, cardamom, and other Indian spices'
            },
            malacca: {
                name: 'Malacca',
                country: 'Malay Peninsula',
                description: 'Strategic port controlling the Strait of Malacca. A vital choke point for trade between the Indian Ocean and South China Sea.',
                spices: 'Trading hub for spices from the Moluccas and other islands'
            },
            goa: {
                name: 'Goa',
                country: 'India',
                description: 'Portuguese colony established in 1510. Became the capital of Portuguese India and center of their Asian trade network.',
                spices: 'Administrative center for Portuguese spice trade'
            },
            moluccas: {
                name: 'Moluccas',
                country: 'Spice Islands',
                description: 'Also known as the Spice Islands. The only source of cloves and nutmeg in the world until the 18th century.',
                spices: 'Source of cloves, nutmeg, and mace'
            }
        };
        
        const info = portInfo[portId];
        if (!info) return;
        
        // Show information in the port info section
        const portInfoEl = document.getElementById('currentPortInfo');
        if (portInfoEl) {
            portInfoEl.innerHTML = `
                <h3>Port Information: ${info.name}</h3>
                <p><strong>Country:</strong> ${info.country}</p>
                <p><strong>Historical Significance:</strong> ${info.description}</p>
                <p><strong>Spice Trade:</strong> ${info.spices}</p>
            `;
        }
        
        // Also show a temporary message
        showMapMessage(`Selected: ${info.name} - ${info.country}`);
    }
    
    /**
     * Show a temporary message on the map
     */
    function showMapMessage(message) {
        // Remove existing message if any
        const existingMessage = document.querySelector('.map-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = 'map-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: absolute;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            z-index: 100;
            font-weight: bold;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            animation: fadeInOut 3s ease-in-out;
        `;
        
        // Add to map
        worldMap.appendChild(messageEl);
        
        // Remove after animation
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 3000);
    }
    
    /**
     * Draw trade routes on the map
     */
    function drawTradeRoutes() {
        // Define major historical trade routes
        const routes = [
            { from: 'lisbon', to: 'goa', color: '#3498db', width: 2 },
            { from: 'goa', to: 'malacca', color: '#3498db', width: 2 },
            { from: 'malacca', to: 'moluccas', color: '#3498db', width: 2 },
            { from: 'venice', to: 'alexandria', color: '#2ecc71', width: 2 },
            { from: 'alexandria', to: 'calicut', color: '#2ecc71', width: 2 },
            { from: 'constantinople', to: 'calicut', color: '#e74c3c', width: 2 }
        ];
        
        // Get trade routes container
        const tradeRoutesEl = document.querySelector('.trade-routes');
        
        routes.forEach(route => {
            const fromMarker = document.querySelector(`.port-marker[data-port="${route.from}"]`);
            const toMarker = document.querySelector(`.port-marker[data-port="${route.to}"]`);
            
            if (fromMarker && toMarker) {
                // Get positions
                const fromRect = fromMarker.getBoundingClientRect();
                const toRect = toMarker.getBoundingClientRect();
                const mapRect = worldMap.getBoundingClientRect();
                
                // Calculate positions relative to map
                const fromX = fromRect.left - mapRect.left + fromRect.width / 2;
                const fromY = fromRect.top - mapRect.top + fromRect.height / 2;
                const toX = toRect.left - mapRect.left + toRect.width / 2;
                const toY = toRect.top - mapRect.top + toRect.height / 2;
                
                // Create route line
                const line = document.createElement('div');
                line.className = 'trade-route';
                line.style.cssText = `
                    position: absolute;
                    left: ${fromX}px;
                    top: ${fromY}px;
                    width: ${Math.sqrt(Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2))}px;
                    height: ${route.width}px;
                    background: ${route.color};
                    transform-origin: 0 0;
                    transform: rotate(${Math.atan2(toY - fromY, toX - fromX)}rad);
                    opacity: 0.6;
                    z-index: 5;
                `;
                
                tradeRoutesEl.appendChild(line);
            }
        });
    }
    
    /**
     * Initialize port info tooltip
     */
    function initPortInfoTooltip() {
        // Create tooltip element
        const tooltip = document.createElement('div');
        tooltip.id = 'mapTooltip';
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(0, 0, 0, 0.85);
            color: white;
            padding: 10px 15px;
            border-radius: 6px;
            font-size: 14px;
            pointer-events: none;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s;
            max-width: 250px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        `;
        
        worldMap.appendChild(tooltip);
        
        // Add mouse events to port markers
        portMarkers.forEach(marker => {
            marker.addEventListener('mouseenter', function(e) {
                const portId = this.getAttribute('data-port');
                const portName = this.querySelector('.port-name').textContent;
                
                // Define port descriptions
                const portDescriptions = {
                    lisbon: 'Portuguese capital, starting point for expeditions',
                    venice: 'Italian trade hub for Mediterranean spices',
                    constantinople: 'Ottoman gateway between Europe and Asia',
                    alexandria: 'Egyptian port for Red Sea spice trade',
                    calicut: 'Indian "City of Spices"',
                    malacca: 'Strategic port controlling spice route choke point',
                    goa: 'Portuguese colony and trade center',
                    moluccas: 'Spice Islands - source of cloves and nutmeg'
                };
                
                // Update tooltip content
                tooltip.innerHTML = `
                    <strong>${portName}</strong><br>
                    <small>${portDescriptions[portId] || 'Historical trading port'}</small>
                `;
                
                // Position tooltip near cursor
                const rect = worldMap.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
                tooltip.style.top = (e.clientY - rect.top - 15) + 'px';
                tooltip.style.opacity = '1';
            });
            
            marker.addEventListener('mousemove', function(e) {
                const rect = worldMap.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
                tooltip.style.top = (e.clientY - rect.top - 15) + 'px';
            });
            
            marker.addEventListener('mouseleave', function() {
                tooltip.style.opacity = '0';
            });
        });
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
            15% { opacity: 1; transform: translateX(-50%) translateY(0); }
            85% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }
        
        .trade-route {
            animation: routePulse 4s infinite;
        }
        
        @keyframes routePulse {
            0% { opacity: 0.3; }
            50% { opacity: 0.7; }
            100% { opacity: 0.3; }
        }
    `;
    document.head.appendChild(style);
});
