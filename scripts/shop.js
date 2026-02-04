/* --- SHOP LOGIC --- */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ADATOK (Hozzáadtam egy 'price' mezőt mindegyikhez)
// 1. ADATOK - TELJES LISTA (Képekkel és Árakkal)
    const places = [
        // --- NORTH AMERICA ---
        {
            id: "cuba",
            title: "Cuba",
            path: ["North America", "Caribbean"],
            lat: 23.1136,
            lon: -82.3666,
            price: 29,
            img: "https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "belize",
            title: "Belize",
            path: ["North America", "Central America"],
            lat: 17.251,
            lon: -88.759,
            price: 25,
            img: "https://images.unsplash.com/photo-1544526226-d4568090d32a?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "guatemala",
            title: "Guatemala",
            path: ["North America", "Central America"],
            lat: 14.6349,
            lon: -90.5069,
            price: 25,
            img: "https://images.unsplash.com/photo-1528543045988-84084a587971?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "honduras",
            title: "Honduras",
            path: ["North America", "Central America"],
            lat: 14.0723,
            lon: -87.1921,
            price: 20,
            img: "https://images.unsplash.com/photo-1588699742428-c0b7194f4244?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "nicaragua",
            title: "Nicaragua",
            path: ["North America", "Central America"],
            lat: 12.114,
            lon: -86.2362,
            price: 22,
            img: "https://images.unsplash.com/photo-1527969376999-967a30366632?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "elsalvador",
            title: "El Salvador",
            path: ["North America", "Central America"],
            lat: 13.6929,
            lon: -89.2182,
            price: 20,
            img: "https://images.unsplash.com/photo-1629824632007-9204439c279c?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "mexico",
            title: "Mexico",
            path: ["North America"],
            lat: 19.4326,
            lon: -99.1332,
            price: 35,
            img: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=600&q=80"
        },

        // --- OCEANIA ---
        {
            id: "wa",
            title: "Western Australia",
            path: ["Oceania", "Australia"],
            lat: -31.9523,
            lon: 115.8613,
            price: 40,
            img: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "sa",
            title: "South Australia",
            path: ["Oceania", "Australia"],
            lat: -34.9285,
            lon: 138.6007,
            price: 35,
            img: "https://images.unsplash.com/photo-1563806297370-979929d20c74?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "vic",
            title: "Victoria",
            path: ["Oceania", "Australia"],
            lat: -37.8136,
            lon: 144.9631,
            price: 35,
            img: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "tas",
            title: "Tasmania",
            path: ["Oceania", "Australia"],
            lat: -42.8821,
            lon: 147.3272,
            price: 38,
            img: "https://images.unsplash.com/photo-1528114039593-43664da1e6af?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "nsw",
            title: "New South Wales",
            path: ["Oceania", "Australia"],
            lat: -33.8688,
            lon: 151.2093,
            price: 35,
            img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "qld",
            title: "Queensland",
            path: ["Oceania", "Australia"],
            lat: -27.4698,
            lon: 153.0251,
            price: 35,
            img: "https://images.unsplash.com/photo-1570700257321-df64d8db4635?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "nz-north",
            title: "North Island",
            path: ["Oceania", "New Zealand"],
            lat: -36.8485,
            lon: 174.7633,
            price: 45,
            img: "https://images.unsplash.com/photo-1578580795790-259792e3a093?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "nz-south",
            title: "South Island",
            path: ["Oceania", "New Zealand"],
            lat: -43.532,
            lon: 172.6362,
            price: 45,
            img: "https://images.unsplash.com/photo-1469521669194-babb45f83544?auto=format&fit=crop&w=600&q=80"
        },

        // --- ASIA ---
        {
            id: "th",
            title: "Thailand",
            path: ["Asia", "Southeast Asia"],
            lat: 13.7563,
            lon: 100.5018,
            price: 30,
            img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "vn",
            title: "Vietnam",
            path: ["Asia", "Southeast Asia"],
            lat: 21.0278,
            lon: 105.8342,
            price: 30,
            img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "my",
            title: "Malaysia",
            path: ["Asia", "Southeast Asia"],
            lat: 3.139,
            lon: 101.6869,
            price: 30,
            img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "sg",
            title: "Singapore",
            path: ["Asia", "Southeast Asia"],
            lat: 1.3521,
            lon: 103.8198,
            price: 25,
            img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "id",
            title: "Indonesia",
            path: ["Asia", "Southeast Asia"],
            lat: -6.2088,
            lon: 106.8456,
            price: 35,
            img: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "bali",
            title: "Bali",
            path: ["Asia", "Southeast Asia", "Indonesia"],
            lat: -8.6705,
            lon: 115.2126,
            price: 28,
            img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "borneo",
            title: "Borneo",
            path: ["Asia", "Southeast Asia"],
            lat: 5.9804,
            lon: 116.0735,
            price: 35,
            img: "https://images.unsplash.com/photo-1590418606746-0188b2c96105?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "la",
            title: "Laos",
            path: ["Asia", "Southeast Asia"],
            lat: 17.9757,
            lon: 102.6331,
            price: 25,
            img: "https://images.unsplash.com/photo-1558234479-749ef43531bf?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ph",
            title: "Philippines",
            path: ["Asia", "Southeast Asia"],
            lat: 14.5995,
            lon: 120.9842,
            price: 30,
            img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "jp",
            title: "Japan",
            path: ["Asia", "East Asia"],
            lat: 35.6762,
            lon: 139.6503,
            price: 50,
            img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "cn",
            title: "China",
            path: ["Asia", "East Asia"],
            lat: 39.9042,
            lon: 116.4074,
            price: 45,
            img: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "kr",
            title: "South Korea",
            path: ["Asia", "East Asia"],
            lat: 37.5665,
            lon: 126.978,
            price: 40,
            img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "tw",
            title: "Taiwan",
            path: ["Asia", "East Asia"],
            lat: 25.033,
            lon: 121.5654,
            price: 35,
            img: "https://images.unsplash.com/photo-1552993873-0dd1110e025f?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "np",
            title: "Nepal",
            path: ["Asia", "South Asia"],
            lat: 27.7172,
            lon: 85.324,
            price: 35,
            img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ebc",
            title: "Everest Base Camp",
            path: ["Asia", "South Asia", "Nepal"],
            lat: 28.0026,
            lon: 86.8528,
            price: 55,
            img: "https://images.unsplash.com/photo-1533130061792-649d45e41234?auto=format&fit=crop&w=600&q=80"
        },

        // --- EUROPE ---
        {
            id: "liverpool",
            title: "Liverpool",
            path: ["Europe", "England"],
            lat: 53.4084,
            lon: -2.9916,
            price: 20,
            img: "https://images.unsplash.com/photo-1595513702047-926c044d4732?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "london",
            title: "London",
            path: ["Europe", "England"],
            lat: 51.5074,
            lon: -0.1278,
            price: 30,
            img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "manchester",
            title: "Manchester",
            path: ["Europe", "England"],
            lat: 53.4808,
            lon: -2.2426,
            price: 20,
            img: "https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "paris",
            title: "Paris",
            path: ["Europe", "France"],
            lat: 48.8566,
            lon: 2.3522,
            price: 30,
            img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "berlin",
            title: "Berlin",
            path: ["Europe", "Germany"],
            lat: 52.52,
            lon: 13.405,
            price: 25,
            img: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "budapest",
            title: "Budapest",
            path: ["Europe", "Hungary"],
            lat: 47.4979,
            lon: 19.0402,
            price: 25,
            img: "https://images.unsplash.com/photo-1565426873118-a17ed65d7429?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "tbilisi",
            title: "Tbilisi",
            path: ["Europe", "Georgia"],
            lat: 41.7151,
            lon: 44.8271,
            price: 25,
            img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "barcelona",
            title: "Barcelona",
            path: ["Europe", "Spain"],
            lat: 41.3851,
            lon: 2.1734,
            price: 25,
            img: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "madrid",
            title: "Madrid",
            path: ["Europe", "Spain"],
            lat: 40.4168,
            lon: -3.7038,
            price: 25,
            img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "fuerteventura",
            title: "Fuerteventura",
            path: ["Europe", "Spain", "Canary Islands"],
            lat: 28.3587,
            lon: -14.0537,
            price: 20,
            img: "https://images.unsplash.com/photo-1528659570228-2d338382906d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "lanzarote",
            title: "Lanzarote",
            path: ["Europe", "Spain", "Canary Islands"],
            lat: 29.0469,
            lon: -13.5899,
            price: 20,
            img: "https://images.unsplash.com/photo-1627233281084-2a297779b699?auto=format&fit=crop&w=600&q=80"
        }
    ];

    const shopGrid = document.getElementById('shopGrid');
    if (!shopGrid) return; // Ha nem a shop oldalon vagyunk, kilép

    const paginationContainer = document.getElementById('paginationContainer');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    // Kosár számláló a navbarban
    const cartCountElement = document.querySelector('.cart-count'); 

    // Beállítások
    const itemsPerPage = 10; // Kicsit kevesebb kártya, hogy szellősebb legyen a gombokkal
    let currentPage = 1;
    let currentFilter = 'all';
    let searchQuery = '';
    let cartCount = 2; // Kezdőérték a demóhoz

    // --- FÜGGVÉNYEK ---

    function getFilteredItems() {
        return places.filter(place => {
            const matchesFilter = currentFilter === 'all' || place.path.includes(currentFilter);
            const matchesSearch = place.title.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }

    // ÚJ KÁRTYA HTML GENERÁLÁS (Gombbal és Árral)
    function createCard(place) {
        const imageSrc = place.img || `https://source.unsplash.com/600x800/?${place.title}`;
        const price = place.price ? `$${place.price}.00` : '$25.00'; // Alapértelmezett ár, ha nincs

        return `
            <div class="shop-card">
                <a href="#" class="card-link-wrapper">
                    <div class="card-image">
                        <img src="${imageSrc}" alt="${place.title}" loading="lazy">
                        <div class="card-overlay">VIEW DETAILS</div>
                    </div>
                </a>
                
                <div class="card-details">
                    <div class="card-text">
                        <h4>${place.title}</h4>
                        <span class="region">${place.path[0]}</span>
                    </div>
                    <div class="card-price">${price}</div>
                </div>

                <button class="add-cart-btn" onclick="addToCart('${place.title}')">
                    ADD TO CART
                </button>
            </div>
        `;
    }

    function render() {
        const filteredItems = getFilteredItems();
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        
        if (currentPage > totalPages) currentPage = 1;
        
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const paginatedItems = filteredItems.slice(start, end);

        shopGrid.innerHTML = '';
        
        if (paginatedItems.length === 0) {
            shopGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">No itineraries found.</p>';
        } else {
            paginatedItems.forEach(place => {
                shopGrid.innerHTML += createCard(place);
            });
        }

        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        paginationContainer.innerHTML = '';
        const shopSection = document.querySelector('.shop-page-section'); 

        if (totalPages > 1) {
            const prevBtn = document.createElement('button');
            prevBtn.classList.add('page-btn');
            prevBtn.innerHTML = '&lt;';
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener('click', () => { 
                currentPage--; render(); shopSection.scrollIntoView({ behavior: 'smooth' }); 
            });
            paginationContainer.appendChild(prevBtn);

            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.classList.add('page-btn');
                if (i === currentPage) btn.classList.add('active');
                btn.innerText = i;
                btn.addEventListener('click', () => { 
                    currentPage = i; render(); shopSection.scrollIntoView({ behavior: 'smooth' }); 
                });
                paginationContainer.appendChild(btn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.classList.add('page-btn');
            nextBtn.innerHTML = '&gt;';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener('click', () => { 
                currentPage++; render(); shopSection.scrollIntoView({ behavior: 'smooth' }); 
            });
            paginationContainer.appendChild(nextBtn);
        }
    }

    // --- ESEMÉNYEK ---

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        currentPage = 1;
        render();
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            currentPage = 1;
            render();
        });
    });

    // KOSÁR FUNKCIÓ (Globálissá tesszük, hogy az onclick lássa)
    window.addToCart = function(title) {
        cartCount++;
        if(cartCountElement) {
            cartCountElement.textContent = cartCount;
            
            // Kis animáció a számlálón
            cartCountElement.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCountElement.style.transform = 'scale(1)';
            }, 200);
        }
        // Opcionális: Kiírhatod konzolra vagy alertben
        console.log(`Added to cart: ${title}`);
    };

    // Indítás
    render();
});