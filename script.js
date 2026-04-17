/* ============================================
   Smart Hospital Finder & Emergency Support
   Complete JavaScript
   ============================================ */

// ===== DOM ELEMENTS =====
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const backToTop = document.getElementById('back-to-top');
const locateBtn = document.getElementById('locate-me');
const mapOverlay = document.getElementById('map-overlay');
const hospitalSearch = document.getElementById('hospital-search');
const searchClear = document.getElementById('search-clear');
const hospitalListItems = document.getElementById('hospital-list-items');
const hospitalCount = document.getElementById('hospital-count');
const emergencyModeBtn = document.getElementById('emergency-mode-btn');
const emergencyInfoPanel = document.getElementById('emergency-info-panel');
const closeEmergency = document.getElementById('close-emergency');

// ===== STATE =====
let map = null;              // Leaflet map instance
let userLat = null;          // User latitude
let userLng = null;          // User longitude
let userMarker = null;       // Marker for user's location
let hospitalMarkers = [];    // All hospital markers on map
let activeFilter = 'all';   // Current filter: 'all', 'government', 'private'
let isEmergencyMode = false; // Emergency mode status

// ===== SAMPLE HOSPITAL DATA =====
// In production, this would come from an API or backend
const hospitals = [
    {
        id: 1,
        name: "AIIMS (All India Institute of Medical Sciences)",
        type: "government",
        lat: 28.5672,
        lng: 77.2100,
        phone: "+91 11 2658 8500",
        address: "Sri Aurobindo Marg, Ansari Nagar, New Delhi",
        specialties: ["Cardiology", "Neurology", "Oncology"],
        emergency: true
    },
    {
        id: 2,
        name: "Safdarjung Hospital",
        type: "government",
        lat: 28.5685,
        lng: 77.2065,
        phone: "+91 11 2616 5060",
        address: "Ansari Nagar West, New Delhi",
        specialties: ["General Surgery", "Orthopedics"],
        emergency: true
    },
    {
        id: 3,
        name: "Max Super Speciality Hospital",
        type: "private",
        lat: 28.5643,
        lng: 77.2810,
        phone: "+91 11 2651 5050",
        address: "1, Press Enclave Road, Saket, New Delhi",
        specialties: ["Cardiology", "Oncology", "Transplant"],
        emergency: true
    },
    {
        id: 4,
        name: "Apollo Hospital",
        type: "private",
        lat: 28.5494,
        lng: 77.2805,
        phone: "+91 11 2692 5858",
        address: "Sarita Vihar, Delhi-Mathura Road, New Delhi",
        specialties: ["Cardiac Sciences", "Neurosciences"],
        emergency: true
    },
    {
        id: 5,
        name: "Ram Manohar Lohia Hospital",
        type: "government",
        lat: 28.6265,
        lng: 77.2085,
        phone: "+91 11 2336 5525",
        address: "Baba Kharak Singh Marg, New Delhi",
        specialties: ["General Medicine", "Pediatrics"],
        emergency: true
    },
    {
        id: 6,
        name: "Fortis Hospital",
        type: "private",
        lat: 28.5318,
        lng: 77.2175,
        phone: "+91 11 4277 6222",
        address: "Sector B, Vasant Kunj, New Delhi",
        specialties: ["Orthopedics", "Neurology", "Oncology"],
        emergency: true
    },
    {
        id: 7,
        name: "G.B. Pant Hospital",
        type: "government",
        lat: 28.6380,
        lng: 77.2390,
        phone: "+91 11 2323 4242",
        address: "1, JLN Marg, New Delhi",
        specialties: ["Cardiology", "Cardiothoracic Surgery"],
        emergency: true
    },
    {
        id: 8,
        name: "Sir Ganga Ram Hospital",
        type: "private",
        lat: 28.6385,
        lng: 77.1908,
        phone: "+91 11 2575 0000",
        address: "Rajinder Nagar, New Delhi",
        specialties: ["Gastroenterology", "Nephrology"],
        emergency: true
    },
    {
        id: 9,
        name: "Lok Nayak Hospital (LNJP)",
        type: "government",
        lat: 28.6375,
        lng: 77.2395,
        phone: "+91 11 2323 2400",
        address: "Jawaharlal Nehru Marg, New Delhi",
        specialties: ["General Medicine", "Critical Care"],
        emergency: true
    },
    {
        id: 10,
        name: "BLK-Max Super Speciality Hospital",
        type: "private",
        lat: 28.6525,
        lng: 77.1852,
        phone: "+91 11 3040 3040",
        address: "Pusa Road, Rajinder Nagar, New Delhi",
        specialties: ["Oncology", "Bone Marrow Transplant"],
        emergency: true
    },
    {
        id: 11,
        name: "Maulana Azad Medical College & Hospital",
        type: "government",
        lat: 28.6340,
        lng: 77.2385,
        phone: "+91 11 2323 9271",
        address: "BSZ Marg, New Delhi",
        specialties: ["General Medicine", "Surgery"],
        emergency: true
    },
    {
        id: 12,
        name: "Medanta - The Medicity",
        type: "private",
        lat: 28.4396,
        lng: 77.0426,
        phone: "+91 124 414 1414",
        address: "CH Baktawar Singh Road, Gurgaon",
        specialties: ["Cardiac Surgery", "Liver Transplant"],
        emergency: true
    }
];


// ===== PRELOADER =====
window.addEventListener('load', () => {
    // Hide preloader after page loads
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 800);

    // Initialize animated counters in view
    initCounters();

    // Initialize scroll reveal animations
    initScrollReveal();
});


// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    // Add scrolled class to navbar when page is scrolled
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide back to top button
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});


// ===== MOBILE NAV TOGGLE =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});


// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinkElements = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinkElements.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}


// ===== BACK TO TOP =====
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 50; // Lower = faster

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    // Use IntersectionObserver to trigger when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}


// ===== SCROLL REVEAL ANIMATIONS =====
function initScrollReveal() {
    // Add reveal class to elements that should animate
    const revealElements = document.querySelectorAll(
        '.section-header, .finder-controls, .finder-layout, ' +
        '.emergency-card, .emergency-mode-wrapper, ' +
        '.firstaid-card, .about-card, .feature-item'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
}


// ===== GEOLOCATION & MAP =====

/**
 * Initialize Leaflet map centered on user location
 */
function initMap(lat, lng) {
    // Create map if it doesn't exist
    if (!map) {
        map = L.map('map', {
            zoomControl: true,
            scrollWheelZoom: true
        }).setView([lat, lng], 13);

        // Add dark-themed tile layer (CartoDB Dark Matter)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://carto.com/">CARTO</a> | &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
            maxZoom: 19
        }).addTo(map);
    } else {
        map.setView([lat, lng], 13);
    }

    // Remove existing user marker
    if (userMarker) {
        map.removeLayer(userMarker);
    }

    // Custom user location marker (blue pulsing dot)
    const userIcon = L.divIcon({
        className: 'user-marker',
        html: `<div class="user-dot">
                   <div class="user-dot-pulse"></div>
                   <div class="user-dot-center"></div>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    userMarker = L.marker([lat, lng], { icon: userIcon })
        .addTo(map)
        .bindPopup('<div class="popup-title">📍 Your Location</div><div class="popup-meta">You are here</div>');

    // Hide map overlay
    mapOverlay.classList.add('hidden');

    // Add hospital markers
    addHospitalMarkers();
}

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
}

/**
 * Add hospital markers to the map
 */
function addHospitalMarkers() {
    // Clear existing markers
    hospitalMarkers.forEach(m => map.removeLayer(m));
    hospitalMarkers = [];

    const searchQuery = hospitalSearch.value.toLowerCase().trim();
    let filteredHospitals = hospitals;

    // Apply type filter
    if (activeFilter !== 'all') {
        filteredHospitals = filteredHospitals.filter(h => h.type === activeFilter);
    }

    // Apply search filter
    if (searchQuery) {
        filteredHospitals = filteredHospitals.filter(h =>
            h.name.toLowerCase().includes(searchQuery) ||
            h.address.toLowerCase().includes(searchQuery)
        );
    }

    // Sort by distance if user location is available
    if (userLat && userLng) {
        filteredHospitals.forEach(h => {
            h.distance = calculateDistance(userLat, userLng, h.lat, h.lng);
        });
        filteredHospitals.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }

    // Add markers for each hospital
    filteredHospitals.forEach(hospital => {
        const isGovt = hospital.type === 'government';
        const markerColor = isGovt ? '#22c55e' : '#818cf8';
        const typeBadge = isGovt
            ? '<span class="popup-badge badge-govt">Government</span>'
            : '<span class="popup-badge badge-pvt">Private</span>';

        // Custom hospital marker
        const hospitalIcon = L.divIcon({
            className: 'hospital-marker',
            html: `<div style="
                width: 36px; height: 36px;
                background: ${markerColor};
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                display: flex; align-items: center; justify-content: center;
                box-shadow: 0 4px 12px ${markerColor}44;
                border: 2px solid white;
            ">
                <i class="fas fa-hospital" style="
                    transform: rotate(45deg);
                    color: white;
                    font-size: 14px;
                "></i>
            </div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 36],
            popupAnchor: [0, -36]
        });

        const distanceText = hospital.distance ? `${hospital.distance} km away` : '';

        const marker = L.marker([hospital.lat, hospital.lng], { icon: hospitalIcon })
            .addTo(map)
            .bindPopup(`
                <div class="popup-title">${hospital.name}</div>
                <div class="popup-meta">
                    <i class="fas fa-map-marker-alt"></i> ${hospital.address}<br>
                    <i class="fas fa-phone"></i> ${hospital.phone}<br>
                    ${distanceText ? `<i class="fas fa-route"></i> ${distanceText}<br>` : ''}
                    <i class="fas fa-stethoscope"></i> ${hospital.specialties.join(', ')}
                </div>
                ${typeBadge}
            `);

        hospitalMarkers.push(marker);
    });

    // Update hospital list sidebar
    updateHospitalList(filteredHospitals);
}

/**
 * Update the sidebar hospital list
 */
function updateHospitalList(filteredHospitals) {
    hospitalCount.textContent = `${filteredHospitals.length} found`;

    if (filteredHospitals.length === 0) {
        hospitalListItems.innerHTML = `
            <div class="list-placeholder">
                <i class="fas fa-search"></i>
                <p>No hospitals found matching your search</p>
            </div>
        `;
        return;
    }

    hospitalListItems.innerHTML = filteredHospitals.map(hospital => {
        const isGovt = hospital.type === 'government';
        return `
            <div class="hospital-item" data-id="${hospital.id}" onclick="focusHospital(${hospital.lat}, ${hospital.lng}, ${hospital.id})">
                <div class="hospital-item-icon ${isGovt ? 'govt' : 'pvt'}">
                    <i class="fas fa-hospital"></i>
                </div>
                <div class="hospital-item-info">
                    <h4>${hospital.name}</h4>
                    <div class="hospital-item-meta">
                        ${hospital.distance ? `<span><i class="fas fa-route"></i> ${hospital.distance} km</span>` : ''}
                        <span><i class="fas fa-phone"></i> ${hospital.phone}</span>
                    </div>
                    <span class="hospital-type-badge ${isGovt ? 'badge-govt' : 'badge-pvt'}">
                        ${isGovt ? 'Government' : 'Private'}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Focus map on a specific hospital when clicked in the list
 */
function focusHospital(lat, lng, id) {
    if (map) {
        map.setView([lat, lng], 16, { animate: true });

        // Open popup for the hospital
        hospitalMarkers.forEach(marker => {
            const markerLatLng = marker.getLatLng();
            if (Math.abs(markerLatLng.lat - lat) < 0.0001 && Math.abs(markerLatLng.lng - lng) < 0.0001) {
                marker.openPopup();
            }
        });

        // Highlight active list item
        document.querySelectorAll('.hospital-item').forEach(item => {
            item.classList.remove('active');
            if (parseInt(item.dataset.id) === id) {
                item.classList.add('active');
            }
        });
    }
}

// ===== LOCATE ME BUTTON =====
locateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser.');
        return;
    }

    // Show loading state
    locateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
    locateBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLat = position.coords.latitude;
            userLng = position.coords.longitude;

            // Initialize map with user location
            initMap(userLat, userLng);

            // Reset button
            locateBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Location Detected';
            locateBtn.disabled = false;

            // Show success briefly
            setTimeout(() => {
                locateBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Refresh Location';
            }, 2000);
        },
        (error) => {
            // Handle error — use default location (New Delhi)
            console.warn('Geolocation error:', error.message);
            userLat = 28.6139;
            userLng = 77.2090;

            initMap(userLat, userLng);

            locateBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Using Default Location';
            locateBtn.disabled = false;

            setTimeout(() => {
                locateBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Retry Location';
            }, 3000);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
});


// ===== SEARCH FUNCTIONALITY =====
hospitalSearch.addEventListener('input', (e) => {
    const query = e.target.value.trim();

    // Show/hide clear button
    if (query.length > 0) {
        searchClear.classList.add('visible');
    } else {
        searchClear.classList.remove('visible');
    }

    // Re-filter hospitals if map is loaded
    if (map) {
        addHospitalMarkers();
    }
});

searchClear.addEventListener('click', () => {
    hospitalSearch.value = '';
    searchClear.classList.remove('visible');
    if (map) {
        addHospitalMarkers();
    }
});


// ===== FILTER FUNCTIONALITY =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Set filter
        activeFilter = btn.dataset.filter;

        // Re-filter if map is loaded
        if (map) {
            addHospitalMarkers();
        }
    });
});


// ===== EMERGENCY MODE =====
emergencyModeBtn.addEventListener('click', () => {
    isEmergencyMode = !isEmergencyMode;

    if (isEmergencyMode) {
        // Activate emergency mode
        document.body.classList.add("emergency-active");
        emergencyModeBtn.classList.add('active');
        emergencyModeBtn.querySelector('span').textContent = 'EMERGENCY MODE ACTIVE';
        emergencyInfoPanel.classList.add('active');

        // Find nearest hospital
        if (userLat && userLng) {
            let nearest = null;
            let nearestDist = Infinity;

            hospitals.forEach(h => {
                const dist = parseFloat(calculateDistance(userLat, userLng, h.lat, h.lng));
                if (dist < nearestDist) {
                    nearestDist = dist;
                    nearest = h;
                }
            });

            if (nearest) {
                document.getElementById('nearest-hospital-name').innerHTML =
                    `<strong>${nearest.name}</strong>`;
                document.getElementById('nearest-hospital-distance').innerHTML =
                    `<i class="fas fa-route"></i> ${nearestDist} km away`;
                document.getElementById('nearest-hospital-phone').innerHTML =
                    `<i class="fas fa-phone"></i> <a href="tel:${nearest.phone.replace(/\s/g, '')}" style="color: var(--primary-400);">${nearest.phone}</a>`;

                // Focus map on nearest hospital
                if (map) {
                    map.setView([nearest.lat, nearest.lng], 15, { animate: true });
                    hospitalMarkers.forEach(marker => {
                        const markerLatLng = marker.getLatLng();
                        if (Math.abs(markerLatLng.lat - nearest.lat) < 0.0001 &&
                            Math.abs(markerLatLng.lng - nearest.lng) < 0.0001) {
                            marker.openPopup();
                        }
                    });
                }
            }
        } else {
            document.getElementById('nearest-hospital-name').textContent =
                'Please enable location first';
        }

        // Scroll to show panel
        emergencyInfoPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    } else {
        // Deactivate emergency mode
        deactivateEmergencyMode();
    }
});

closeEmergency.addEventListener('click', () => {
    isEmergencyMode = false;
    deactivateEmergencyMode();
});

function deactivateEmergencyMode() {
    emergencyModeBtn.classList.remove('active');
    emergencyModeBtn.querySelector('span').textContent = 'ACTIVATE EMERGENCY MODE';
    emergencyInfoPanel.classList.remove('active');
    document.body.classList.remove("emergency-active");
}


// ===== INJECT DYNAMIC STYLES FOR CUSTOM MARKERS =====
const markerStyles = document.createElement('style');
markerStyles.textContent = `
    .user-dot {
        position: relative;
        width: 24px;
        height: 24px;
    }
    .user-dot-pulse {
        position: absolute;
        inset: -6px;
        border-radius: 50%;
        background: rgba(59, 130, 246, 0.25);
        animation: userPulse 2s ease-out infinite;
    }
    .user-dot-center {
        position: absolute;
        inset: 4px;
        border-radius: 50%;
        background: #3b82f6;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(59, 130, 246, 0.5);
    }
    @keyframes userPulse {
        0% { transform: scale(0.8); opacity: 1; }
        100% { transform: scale(2.5); opacity: 0; }
    }
    .hospital-marker {
        background: none !important;
        border: none !important;
    }
`;
document.head.appendChild(markerStyles);


// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


// ===== KEYBOARD ACCESSIBILITY =====
// Allow Escape key to close mobile menu
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');

        if (isEmergencyMode) {
            isEmergencyMode = false;
            deactivateEmergencyMode();
        }
    }
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log(
    '%c🏥 Smart Hospital Finder & Emergency Support System %c\n' +
    'Built with HTML, CSS, and JavaScript.\n' +
    'Stay safe, stay healthy! ❤️',
    'color: #06b6d4; font-size: 16px; font-weight: bold;',
    'color: #94a3b8; font-size: 12px;'
);
window.addEventListener("DOMContentLoaded", () => {
    userLat = 28.6139;
    userLng = 77.2090;
    initMap(userLat, userLng);
});