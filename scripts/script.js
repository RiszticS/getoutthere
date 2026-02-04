   document.addEventListener("DOMContentLoaded", () => {
        const container = document.getElementById('journeyS');
        const revealPath = document.getElementById('jRouteReveal'); 
        const motionPath = document.getElementById('motionPath');   
        const car = document.getElementById('camper-icon');
        const texts = document.querySelectorAll('.jCard--text');

        if (window.innerWidth <= 980) return;

        car.style.display = 'block';

        const pathLength = motionPath.getTotalLength();

        revealPath.style.strokeDasharray = pathLength;
        revealPath.style.strokeDashoffset = pathLength;

        function updateOnScroll() {
            const sectionTop = container.offsetTop;
            const sectionHeight = container.offsetHeight;
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;

            let startOffset = windowHeight * 0.5; 
            let percent = (scrollY + startOffset - sectionTop) / (sectionHeight - windowHeight * 0.5);

            percent = Math.min(Math.max(percent, 0), 1);

            // 1. VONAL RAJZOLÁSA
            const drawLength = pathLength * percent;
            revealPath.style.strokeDashoffset = pathLength - drawLength;

            // 2. KOCSI POZÍCIÓJA
            const point = motionPath.getPointAtLength(drawLength);
            
            const svgRect = container.getBoundingClientRect(); 
            const viewBoxW = 1000;
            const viewBoxH = 2000;

            const scaleX = svgRect.width / viewBoxW;
            const scaleY = container.offsetHeight / viewBoxH; 

            const finalX = point.x * scaleX;
            const finalY = point.y * scaleY;

            // 3. IRÁNY MEGHATÁROZÁSA (Forgatás HELYETT Tükrözés)
            // Megnézzük, merre van a következő pont vízszintesen
            const distAhead = Math.min(drawLength + 5, pathLength);
            const pointAhead = motionPath.getPointAtLength(distAhead);
            
            // Csak a vízszintes irányt (X) figyeljük
            const deltaX = (pointAhead.x * scaleX) - finalX;

            // Ha deltaX pozitív -> jobbra megy. Ha negatív -> balra megy.
            let directionScale = 1; 
            if (deltaX < 0) {
                directionScale = -1; // Tükrözzük a képet
            }

            // FRISSÍTÉS: Kivettem a "rotate(...deg)" részt!
            // Helyette a scaleX-et használjuk az irányváltáshoz.
            // translate: pozíció (-30px a középre igazítás miatt, mert a kép 60px széles)
            car.style.transform = `translate(${finalX - 30}px, ${finalY - 30}px) scaleX(${directionScale})`;

            // 4. SZÖVEGEK MEGJELENÍTÉSE
            texts.forEach(text => {
                const stopPoint = parseFloat(text.getAttribute('data-stop'));
                if (percent >= stopPoint) {
                    text.classList.add('is-active');
                } else {
                    text.classList.remove('is-active');
                }
            });
        }

        window.addEventListener('scroll', updateOnScroll);
        window.addEventListener('resize', updateOnScroll);
        updateOnScroll();
    });