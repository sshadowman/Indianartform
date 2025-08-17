// Indian Art History Map Application
class IndianArtHistoryMap {
    constructor() {
        this.map = null;
        this.markers = [];
        this.currentFilter = 'all';
        this.artLocations = this.getArtLocations();
        this.init();
    }

    init() {
        this.initializeMap();
        this.addMarkers();
        this.setupEventListeners();
        this.setupSearch();
    }

    initializeMap() {
        // Initialize the map centered on India
        this.map = L.map('map').setView([23.5937, 78.9629], 5);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(this.map);

        // Add a custom styled tile layer for better aesthetics
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '© CartoDB',
            maxZoom: 18
        }).addTo(this.map);
    }

    getArtLocations() {
        return [
            {
                name: "Ajanta Caves",
                coordinates: [20.5519, 75.7033],
                style: "ancient",
                period: "2nd century BCE - 6th century CE",
                description: "The Ajanta Caves are a series of 29 Buddhist cave temples carved into the rock face of a horseshoe-shaped gorge. They contain some of the finest surviving examples of ancient Indian art, particularly wall paintings and sculptures.",
                artMovements: "Buddhist Art, Gupta Period, Classical Indian Art",
                keyArtworks: "Wall paintings depicting Jataka tales, Buddha sculptures, architectural elements",
                influence: "Influenced Buddhist art across Asia, particularly in Sri Lanka, China, and Japan",
                image: "https://indiaforbeginners.com/wp-content/uploads/2020/04/India-for-Beginners-custom-tours-5.jpg"
            },
            {
                name: "Ellora Caves",
                coordinates: [20.0258, 75.1780],
                style: "ancient",
                period: "6th-11th century CE",
                description: "The Ellora Caves represent the epitome of Indian rock-cut architecture, featuring Buddhist, Hindu, and Jain monuments. The Kailasa Temple is the largest monolithic structure in the world.",
                artMovements: "Buddhist Art, Hindu Art, Jain Art, Rock-cut Architecture",
                keyArtworks: "Kailasa Temple, Buddhist viharas, Hindu temples, Jain caves",
                influence: "Showcases religious tolerance and architectural innovation that influenced temple architecture across India",
                image: "https://lp-cms-production.imgix.net/2019-06/GettyImages-470586360_super.jpg?fit=crop&ar=1%3A1&w=1200&auto=format&q=75"
            },
            {
                name: "Khajuraho Group of Monuments",
                coordinates: [24.8525, 79.9334],
                style: "medieval",
                period: "950-1050 CE",
                description: "Famous for their intricate sculptures and architectural beauty, the Khajuraho temples represent the pinnacle of Chandela dynasty art. The temples are known for their detailed carvings depicting various aspects of life.",
                artMovements: "Chandela Art, Medieval Hindu Temple Architecture, Sculptural Art",
                keyArtworks: "Kandariya Mahadeva Temple, Lakshmana Temple, sculptures depicting daily life and mythology",
                influence: "Influenced temple architecture in Central India and set standards for sculptural detail",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYHf7qM4eVlC0ujmsDHs0h351dYRJ5coWOOw&s"
            },
            {
                name: "Taj Mahal",
                coordinates: [27.1751, 78.0421],
                style: "mughal",
                period: "1632-1653 CE",
                description: "The Taj Mahal is the most iconic example of Mughal architecture, combining Persian, Islamic, and Indian architectural elements. It represents the zenith of Mughal artistic achievement.",
                artMovements: "Mughal Art, Indo-Islamic Architecture, Persian Influence",
                keyArtworks: "Main mausoleum, gardens, calligraphy, inlay work, geometric patterns",
                influence: "Became the archetype for Mughal architecture and influenced building design across the subcontinent",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEsDVyMvFMh4XM5d_TKku3X21iZkLafun76Q&s"
            },
            {
                name: "Fatehpur Sikri",
                coordinates: [27.0945, 77.6679],
                style: "mughal",
                period: "1571-1585 CE",
                description: "Built by Emperor Akbar, Fatehpur Sikri represents a unique blend of Hindu and Islamic architectural styles. The city showcases Akbar's vision of religious tolerance and cultural synthesis.",
                artMovements: "Mughal Art, Indo-Islamic Architecture, Cultural Synthesis",
                keyArtworks: "Buland Darwaza, Jama Masjid, Diwan-i-Khas, Panch Mahal",
                influence: "Demonstrated the possibility of cultural fusion in architecture and influenced later Mughal buildings",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS0msVap9tB8yXAwVCpMdr-7QNgLE4UVIQ-g&s"
            },
            {
                name: "Sanchi Stupa",
                coordinates: [23.4794, 77.7396],
                style: "ancient",
                period: "3rd century BCE - 1st century CE",
                description: "The Great Stupa at Sanchi is one of the oldest stone structures in India and represents the beginning of Buddhist monumental architecture. The stupa is adorned with elaborate carvings and gateways.",
                artMovements: "Buddhist Art, Mauryan Art, Stupa Architecture",
                keyArtworks: "Great Stupa, Toranas (gateways), Jataka tale reliefs, Ashoka pillar",
                influence: "Established the prototype for Buddhist stupas across Asia and influenced Buddhist art traditions",
                image: "https://i.pinimg.com/736x/5f/0e/1e/5f0e1e740033fe5ef0b06d1ebbabb37d.jpg"
            },
            {
                name: "Mahabalipuram",
                coordinates: [12.6208, 80.1955],
                style: "ancient",
                period: "7th-8th century CE",
                description: "Also known as Mamallapuram, this site features rock-cut temples and monolithic sculptures from the Pallava dynasty. It represents the transition from rock-cut to structural temple architecture.",
                artMovements: "Pallava Art, Dravidian Architecture, Rock-cut Temples",
                keyArtworks: "Shore Temple, Five Rathas, Arjuna's Penance, Krishna's Butter Ball",
                influence: "Influenced Dravidian temple architecture and established patterns for South Indian temples",
                image: "https://www.mahabalipuram.co.in/wp-content/uploads/2024/08/Mahabalipuram-temple-Tamil-Nadu-photo-image.webp"
            },
            {
                name: "Hampi",
                coordinates: [15.3350, 76.4600],
                style: "medieval",
                period: "14th-16th century CE",
                description: "The ruins of Hampi, capital of the Vijayanagara Empire, showcase the grandeur of medieval South Indian architecture. The site includes temples, palaces, and market complexes.",
                artMovements: "Vijayanagara Art, Dravidian Architecture, Medieval South Indian Art",
                keyArtworks: "Virupaksha Temple, Vittala Temple, Lotus Mahal, Elephant Stables",
                influence: "Represented the peak of Vijayanagara artistic achievement and influenced regional architecture",
                image: "https://lh3.googleusercontent.com/AltE1tlRV2NOlDOalnCcOlbOg3ZHjxEj6HrPmHCtYIjvskkQCuDZVwraMMT5Yrka_VIJCLR0xazRAHjLYbaaGDCMo_33"
            },
            {
                name: "Kolkata (Calcutta School)",
                coordinates: [22.5726, 88.3639],
                style: "colonial",
                period: "19th-20th century CE",
                description: "The Calcutta School of Art emerged during British colonial rule, blending European academic art traditions with Indian themes and subjects. It produced some of India's most influential modern artists.",
                artMovements: "Bengal School of Art, Colonial Art, Academic Realism, Indian Modernism",
                keyArtworks: "Paintings by Abanindranath Tagore, Nandalal Bose, works combining Indian mythology with European techniques",
                influence: "Laid the foundation for modern Indian art and influenced the development of Indian nationalism through art",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1xFFbRrj4IMdYycRYEz1E327j5fo6UMhiTA&s"
            },
            {
                name: "Mumbai (Bombay Progressive Artists)",
                coordinates: [19.0760, 72.8777],
                style: "contemporary",
                period: "1947-1956 CE",
                description: "The Progressive Artists' Group in Bombay (now Mumbai) was a collective of modern Indian artists who broke away from traditional styles to embrace international modernism while maintaining Indian identity.",
                artMovements: "Progressive Art Movement, Indian Modernism, Abstract Expressionism",
                keyArtworks: "Works by F.N. Souza, S.H. Raza, M.F. Husain, K.H. Ara",
                influence: "Revolutionized Indian art by introducing international modern art movements and establishing India's place in global contemporary art",
                image: "https://s3.india.com/wp-content/uploads/2025/04/Mumbai-History.jpg"
            },
            {
                name: "Delhi (National Gallery of Modern Art)",
                coordinates: [28.6139, 77.2090],
                style: "contemporary",
                period: "20th-21st century CE",
                description: "The National Gallery of Modern Art in Delhi houses one of the largest collections of modern Indian art, showcasing the evolution of Indian art from the 1850s to the present day.",
                artMovements: "Modern Indian Art, Contemporary Indian Art, Various Regional Schools",
                keyArtworks: "Collections spanning Bengal School, Progressive Artists, Contemporary installations, Digital art",
                influence: "Serves as the primary institution for preserving and promoting Indian modern art heritage",
                image: "https://s7ap1.scene7.com/is/image/incredibleindia/national-gallery-of-modern-art-mumbai-maharashtra-2-attr-hero?qlt=82&ts=1742163298634"
            },
            {
                name: "Madhubani",
                coordinates: [26.3537, 86.0747],
                style: "contemporary",
                period: "Ancient origins, revived 1960s-present",
                description: "Madhubani painting is a traditional art form from Bihar, characterized by its distinctive style and use of natural colors. The art form has gained international recognition and continues to evolve.",
                artMovements: "Folk Art, Traditional Indian Art, Contemporary Folk Revival",
                keyArtworks: "Traditional paintings depicting Hindu deities, nature, social events, contemporary adaptations",
                influence: "Preserved traditional art forms and provided economic empowerment to rural women artists",
                image: "https://cdn.shopify.com/s/files/1/0582/4007/3878/files/mithila-painting.jpg?v=1635757022"
            },
            {
                name: "Kerala Mural Tradition",
                coordinates: [10.8505, 76.2711],
                style: "medieval",
                period: "9th-18th century CE",
                description: "Kerala's mural painting tradition is one of India's most vibrant and well-preserved art forms, found in temples and palaces. The paintings use natural pigments and depict religious and mythological themes.",
                artMovements: "Kerala Mural Art, Temple Art, Traditional Indian Painting",
                keyArtworks: "Temple murals, palace paintings, mythological narratives, decorative elements",
                influence: "Maintained continuity of traditional painting techniques and influenced contemporary Kerala artists",
                image: "https://www.memeraki.com/cdn/shop/files/Krishna-Kerala-Mural-Painting-by-Adarsh-1_1024x.png?v=1725004424"
            }
        ];
    }

    addMarkers() {
        this.artLocations.forEach(location => {
            const markerColor = this.getMarkerColor(location.style);
            
            const marker = L.circleMarker(location.coordinates, {
                radius: 12,
                fillColor: markerColor,
                color: 'white',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(this.map);

            // Add popup with basic info
            const popupContent = `
                <div class="popup-content">
                    <h4>${location.name}</h4>
                    <p><strong>Period:</strong> ${location.period}</p>
                    <p><strong>Style:</strong> ${location.style.charAt(0).toUpperCase() + location.style.slice(1)}</p>
                    <button class="view-details-btn" onclick="artMap.showLocationDetails('${location.name}')">View Details</button>
                </div>
            `;
            
            marker.bindPopup(popupContent);
            
            // Store marker reference
            this.markers.push({
                marker: marker,
                location: location
            });
        });
    }

    getMarkerColor(style) {
        const colors = {
            'ancient': '#e53e3e',
            'medieval': '#d69e2e',
            'mughal': '#38a169',
            'colonial': '#3182ce',
            'contemporary': '#805ad5'
        };
        return colors[style] || '#718096';
    }

    showLocationDetails(locationName) {
        const location = this.artLocations.find(loc => loc.name === locationName);
        if (!location) return;

        const infoContent = document.getElementById('info-content');
        infoContent.innerHTML = `
            <h4>${location.name}</h4>
            <span class="art-style">${location.style.charAt(0).toUpperCase() + location.style.slice(1)}</span>
            <img src="${location.image}" alt="${location.name}" onerror="this.style.display='none'">
            <p><strong>Period:</strong> ${location.period}</p>
            <p><strong>Description:</strong> ${location.description}</p>
            <p><strong>Art Movements:</strong> ${location.artMovements}</p>
            <p><strong>Key Artworks:</strong> ${location.keyArtworks}</p>
            <p><strong>Historical Influence:</strong> ${location.influence}</p>
        `;

        document.getElementById('info-panel').style.display = 'block';
    }

    filterMarkers(style) {
        this.currentFilter = style;
        
        this.markers.forEach(({ marker, location }) => {
            if (style === 'all' || location.style === style) {
                marker.addTo(this.map);
            } else {
                marker.remove();
            }
        });
    }

    searchLocations(query) {
        const results = this.artLocations.filter(location => 
            location.name.toLowerCase().includes(query.toLowerCase()) ||
            location.description.toLowerCase().includes(query.toLowerCase()) ||
            location.artMovements.toLowerCase().includes(query.toLowerCase())
        );

        if (results.length > 0) {
            // Clear current markers
            this.markers.forEach(({ marker }) => marker.remove());
            
            // Add only search results
            results.forEach(location => {
                const markerColor = this.getMarkerColor(location.style);
                const marker = L.circleMarker(location.coordinates, {
                    radius: 15,
                    fillColor: markerColor,
                    color: 'white',
                    weight: 3,
                    opacity: 1,
                    fillOpacity: 0.9
                }).addTo(this.map);

                const popupContent = `
                    <div class="popup-content">
                        <h4>${location.name}</h4>
                        <p><strong>Period:</strong> ${location.period}</p>
                        <p><strong>Style:</strong> ${location.style.charAt(0).toUpperCase() + location.style.slice(1)}</p>
                        <button class="view-details-btn" onclick="artMap.showLocationDetails('${location.name}')">View Details</button>
                    </div>
                `;
                
                marker.bindPopup(popupContent);
            });

            // Fit map to show all results
            if (results.length > 1) {
                const group = new L.featureGroup(results.map(r => L.marker(r.coordinates)));
                this.map.fitBounds(group.getBounds().pad(0.1));
            } else if (results.length === 1) {
                this.map.setView(results[0].coordinates, 8);
            }
        }
    }

    setupEventListeners() {
        // Filter dropdown
        document.getElementById('style-filter').addEventListener('change', (e) => {
            this.filterMarkers(e.target.value);
        });

        // Close info panel
        document.getElementById('close-info').addEventListener('click', () => {
            document.getElementById('info-panel').style.display = 'none';
        });

        // Map click to close info panel
        this.map.on('click', () => {
            document.getElementById('info-panel').style.display = 'none';
        });
    }

    setupSearch() {
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('location-search');

        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                this.searchLocations(query);
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    this.searchLocations(query);
                }
            }
        });

        // Clear search and restore all markers
        searchInput.addEventListener('input', (e) => {
            if (e.target.value === '') {
                this.filterMarkers(this.currentFilter);
            }
        });
    }
}

// Initialize the application when the page loads
let artMap;
document.addEventListener('DOMContentLoaded', () => {
    artMap = new IndianArtHistoryMap();
});

// Add some custom CSS for popup buttons
const style = document.createElement('style');
style.textContent = `
    .popup-content {
        text-align: center;
        min-width: 200px;
    }
    
    .popup-content h4 {
        margin-bottom: 10px;
        color: #2d3748;
    }
    
    .popup-content p {
        margin-bottom: 8px;
        font-size: 0.9rem;
    }
    
    .view-details-btn {
        background: #667eea;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        margin-top: 10px;
        transition: background 0.3s ease;
    }
    
    .view-details-btn:hover {
        background: #5a67d8;
    }
`;
document.head.appendChild(style);
