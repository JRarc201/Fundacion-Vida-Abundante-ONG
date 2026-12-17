document.addEventListener('DOMContentLoaded', () => {
    const imagenes = (carpeta, archivos) => archivos.map(nombre => `images/fotos/${carpeta}/${nombre}`);

    const programas = {
        'bienestar': {
            title: 'Bienestar Integral',
            accent: '#D4541C',
            soft: '#FFF1EB',
            glow: 'rgba(212, 84, 28, 0.38)',
            intro: 'Promovemos el bienestar físico, emocional y social de nuestros participantes mediante una atención integral que contribuye a mejorar su calidad de vida.',
            listTitle: 'Este programa incluye:',
            items: [
                'Atención médica general.',
                'Atención odontológica.',
                'Atención pediátrica.',
                'Orientación nutricional.',
                'Intervención psicológica.',
                'Actividades recreativas para fortalecer la salud y la integración familiar.'
            ],
            images: imagenes('Bienestar Integral', ['i1-png.webp', 'i2-png.webp', 'i3-png.webp', 'i4-jpeg.webp', 'i5-png.webp', 'i6-png.webp', 'i7-png.webp'])
        },
        'atencion-temprana': {
            title: 'Programa de Atención Temprana',
            accent: '#2F4090',
            soft: '#EAF0FF',
            glow: 'rgba(47, 64, 144, 0.38)',
            intro: 'Acompañamos a madres gestantes y lactantes durante una etapa fundamental para el desarrollo de sus hijos, brindando orientación, seguimiento y apoyo individual desde nuestras instalaciones y en el hogar.',
            listTitle: 'A través de este programa ofrecemos:',
            items: [
                'Visitas domiciliarias.',
                'Orientación en cuidados durante el embarazo y la lactancia.',
                'Promoción de hábitos saludables.',
                'Acompañamiento para el desarrollo integral de la primera infancia.',
                'Fortalecimiento del vínculo entre la madre y el bebé.'
            ],
            images: imagenes('Programa de atención temprana', ['i1-png.webp', 'i2-png.webp', 'i3-png.webp', 'i4-png.webp', 'i5-png.webp', 'i6-png.webp', 'i7-png.webp'])
        },
        'forjando-principios': {
            title: 'Forjando Principios',
            accent: '#2F7D57',
            soft: '#EAF7EE',
            glow: 'rgba(47, 125, 87, 0.38)',
            intro: 'Creemos que la formación en valores es la base para construir una sociedad más fuerte y solidaria. Por ello, desarrollamos espacios educativos que fortalecen el carácter y promueven una convivencia sana.',
            listTitle: 'Nuestras charlas abordan temas como:',
            items: [
                'Valores y principios para la vida.',
                'Proyecto de vida.',
                'Relaciones familiares saludables.',
                'Liderazgo y trabajo en equipo.',
                'Prevención de problemáticas sociales.',
                'Desarrollo personal y espiritual.'
            ],
            images: imagenes('Forjando Principios', ['i1-png.webp', 'i2-png.webp', 'i3-png.webp', 'i4-png.webp', 'i5-png.webp', 'i6-png.webp', 'i7-png.webp'])
        },
        'desarrollo-capacidades': {
            title: 'Desarrollo de Capacidades y Habilidades',
            accent: '#A86A1B',
            soft: '#FFF6DA',
            glow: 'rgba(168, 106, 27, 0.38)',
            intro: 'Impulsamos el crecimiento personal de niños, jóvenes y adultos mediante actividades que fortalecen sus talentos, competencias y habilidades para afrontar los desafíos de la vida.',
            listTitle: 'Este programa promueve:',
            items: [
                'Desarrollo de habilidades sociales.',
                'Fortalecimiento de capacidades cognitivas y emocionales.',
                'Formación en liderazgo.',
                'Trabajo colaborativo.',
                'Creatividad e innovación.',
                'Aprendizaje continuo para el desarrollo integral.'
            ],
            images: imagenes('Porgrama generadora de oportunidades', ['i1.webp', 'i2.webp', 'i3.webp', 'i4.webp', 'i5.webp', 'i6.webp', 'i7.webp'])
        },
        'manos-abrigan': {
            title: 'Manos que Abrigan',
            accent: '#D4541C',
            soft: '#FFF1EB',
            glow: 'rgba(212, 84, 28, 0.38)',
            intro: 'Extendemos una mano solidaria a personas y familias en situación de vulnerabilidad, brindando apoyo oportuno para atender necesidades prioritarias en salud y educación.',
            listTitle: 'Entre las ayudas que ofrecemos se encuentran:',
            items: [
                'Apoyo para tratamientos y necesidades médicas.',
                'Entrega de medicamentos e insumos cuando es posible.',
                'Atención pediátrica.',
                'Orientación nutricional.',
                'Intervención psicológica.',
                'Actividades recreativas para fortalecer la salud y la integración familiar.'
            ],
            images: imagenes('Manos que abrigan', ['i1-png.webp', 'i2-png.webp', 'i3-png.webp', 'i4-png.webp', 'i5-png.webp', 'i6-png.webp', 'i7-png.webp'])
        },
        'anos-brillan': {
            title: 'Años que Brillan',
            accent: '#2F7D57',
            soft: '#EAF7EE',
            glow: 'rgba(47, 125, 87, 0.38)',
            intro: 'Valoramos la experiencia y el legado de nuestros adultos mayores, promoviendo espacios donde puedan sentirse acompañados, activos y reconocidos.',
            listTitle: 'A través de este programa realizamos:',
            items: [
                'Actividades recreativas y de integración.',
                'Jornadas de bienestar y promoción de la salud.',
                'Acompañamiento emocional y social.',
                'Talleres formativos y ocupacionales.',
                'Celebraciones y encuentros para fortalecer su participación y calidad de vida.'
            ],
            images: imagenes('Programa de Ancianos', ['i5-png.webp', 'i1-png.webp', 'i2-png.webp', 'i3-png.webp', 'i4-png.webp', 'i6-png.webp', 'i7-png.webp'])
        }
    };

    const modal = document.getElementById('programaModal');
    if (!modal) return;

    const dialog = modal.querySelector('.programa-modal__dialog');
    const btnClose = modal.querySelector('.programa-modal__close');
    const modalSlides = document.getElementById('modalSlides');
    const modalTitle = document.getElementById('modalTitle');
    const modalIntro = document.getElementById('modalIntro');
    const modalListTitle = document.getElementById('modalListTitle');
    const modalList = document.getElementById('modalList');
    const modalThumbs = document.getElementById('modalThumbs');
    const modalCounter = document.getElementById('modalCounter');
    const modalProgress = document.getElementById('modalProgress');
    const btnPrev = document.getElementById('modalPrev');
    const btnNext = document.getElementById('modalNext');

    let currentProgram = null;
    let currentImageIndex = 0;
    let lastFocused = null;
    let closeTimer = null;
    let slideTimer = null;
    const SLIDE_DELAY = 4000;

    function buildGallery(images) {
        modalSlides.innerHTML = '';
        modalThumbs.innerHTML = '';

        images.forEach((src, index) => {
            const slide = document.createElement('img');
            slide.className = 'programa-modal__slide';
            slide.src = src;
            slide.alt = `${currentProgram.title} — imagen ${index + 1}`;
            modalSlides.appendChild(slide);

            const thumb = document.createElement('button');
            thumb.type = 'button';
            thumb.className = 'programa-modal__thumb';
            thumb.setAttribute('aria-label', `Ver imagen ${index + 1}`);

            const img = document.createElement('img');
            img.src = src;
            img.alt = '';

            thumb.appendChild(img);
            thumb.addEventListener('click', () => showImageAndRestart(index));
            modalThumbs.appendChild(thumb);
        });
    }

    function showImage(index) {
        if (!currentProgram) return;

        const images = currentProgram.images;
        currentImageIndex = (index + images.length) % images.length;
        const slides = Array.from(modalSlides.children);

        slides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === currentImageIndex);
        });

        modalCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;

        Array.from(modalThumbs.children).forEach((thumb, i) => {
            const active = i === currentImageIndex;
            thumb.classList.toggle('is-active', active);
            thumb.setAttribute('aria-current', active ? 'true' : 'false');
        });
    }

    function restartProgress() {
        if (!modalProgress) return;
        modalProgress.style.transition = 'none';
        modalProgress.style.width = '0%';
        void modalProgress.offsetWidth;
        modalProgress.style.transition = `width ${SLIDE_DELAY}ms linear`;
        modalProgress.style.width = '100%';
    }

    function stopAutoSlide() {
        if (slideTimer) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
        if (modalProgress) {
            modalProgress.style.transition = 'none';
            modalProgress.style.width = '0%';
        }
    }

    function startAutoSlide() {
        stopAutoSlide();
        if (!currentProgram || currentProgram.images.length <= 1) return;
        slideTimer = window.setInterval(() => {
            showImage(currentImageIndex + 1);
            restartProgress();
        }, SLIDE_DELAY);
        restartProgress();
    }

    function showImageAndRestart(index) {
        showImage(index);
        startAutoSlide();
    }

    function ajustarTamanoModal() {
        if (modal.hidden) return;

        modal.classList.remove('is-expanded');
        void dialog.offsetHeight;

        if (dialog.scrollHeight > dialog.clientHeight + 2) {
            modal.classList.add('is-expanded');
        }
    }

    function openModal(key, trigger) {
        const data = programas[key];
        if (!data) return;

        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }

        currentProgram = data;
        lastFocused = trigger;

        modal.style.setProperty('--modal-accent', data.accent);
        modal.style.setProperty('--modal-soft', data.soft);
        modal.style.setProperty('--modal-glow', data.glow);

        modalTitle.textContent = data.title;
        modalIntro.textContent = data.intro;
        modalListTitle.textContent = data.listTitle;

        modalList.innerHTML = '';
        data.items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalList.appendChild(li);
        });

        buildGallery(data.images);
        showImage(0);
        startAutoSlide();

        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        ajustarTamanoModal();

        requestAnimationFrame(() => {
            modal.classList.add('is-open');
            btnClose.focus();
            ajustarTamanoModal();
        });
    }

    function closeModal() {
        if (modal.hidden || !modal.classList.contains('is-open')) return;

        stopAutoSlide();
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');

        closeTimer = window.setTimeout(() => {
            modal.hidden = true;
            modal.classList.remove('is-expanded');
            modalSlides.innerHTML = '';
            modalThumbs.innerHTML = '';
            if (lastFocused) lastFocused.focus();
            closeTimer = null;
        }, 240);
    }

    document.querySelectorAll('.actividad-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => openModal(trigger.dataset.programa, trigger));
    });

    modal.querySelectorAll('[data-close-modal]').forEach(element => {
        element.addEventListener('click', closeModal);
    });

    btnPrev.addEventListener('click', () => showImageAndRestart(currentImageIndex - 1));
    btnNext.addEventListener('click', () => showImageAndRestart(currentImageIndex + 1));

    window.addEventListener('resize', ajustarTamanoModal);

    document.addEventListener('keydown', event => {
        if (modal.hidden) return;

        if (event.key === 'Escape') {
            closeModal();
            return;
        }

        if (event.key === 'ArrowLeft') {
            showImageAndRestart(currentImageIndex - 1);
            return;
        }

        if (event.key === 'ArrowRight') {
            showImageAndRestart(currentImageIndex + 1);
            return;
        }

        if (event.key === 'Tab') {
            const focusable = dialog.querySelectorAll(
                'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
});
