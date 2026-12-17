// Carrusel principal - Fundación Vida Abundante
const carousel = document.getElementById('heroCarousel');
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');
const currentEl = document.getElementById('carouselCurrent');
const totalEl = document.getElementById('carouselTotal');
const progressEl = document.getElementById('carouselProgress');

if (carousel && slides.length > 0) {
    let index = 0;
    let timer = null;
    const delay = 5000;

    if (totalEl) totalEl.textContent = String(slides.length);

    // Crear indicadores (puntos)
    const dots = slides.map((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Ir a la imagen ${i + 1}`);
        dot.addEventListener('click', () => goTo(i, true));
        dotsContainer.appendChild(dot);
        return dot;
    });

    function render() {
        slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        if (currentEl) currentEl.textContent = String(index + 1);
    }

    function restartProgress() {
        if (!progressEl) return;
        progressEl.style.transition = 'none';
        progressEl.style.width = '0%';
        // Forzar reflow para reiniciar la animación
        void progressEl.offsetWidth;
        progressEl.style.transition = `width ${delay}ms linear`;
        progressEl.style.width = '100%';
    }

    function startAuto() {
        stopAuto();
        timer = setInterval(() => next(false), delay);
        restartProgress();
    }

    function stopAuto() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function goTo(i, manual = false) {
        index = (i + slides.length) % slides.length;
        render();
        if (manual) {
            startAuto(); // reinicia ciclo al navegar manualmente
        } else {
            restartProgress(); // continúa ciclo automático normal
        }
    }

    function next(manual = false) { goTo(index + 1, manual); }
    function prev(manual = false) { goTo(index - 1, manual); }

    if (nextBtn) nextBtn.addEventListener('click', () => next(true));
    if (prevBtn) prevBtn.addEventListener('click', () => prev(true));

    // El hover no detiene el autoplay ni la barra de progreso.

    // Soporte táctil (swipe)
    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
            if (diff < 0) next(true); else prev(true);
        }
    }, { passive: true });

    // Teclado cuando el carrusel tiene foco
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') next(true);
        if (e.key === 'ArrowLeft') prev(true);
    });

    // Iniciar
    render();
    startAuto();
}
