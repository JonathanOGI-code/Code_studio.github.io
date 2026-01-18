/**
 * CODE STUDIOS // CORE_ENGINE_V3.0.0_PRODUCTION
 * --------------------------------------------------
 * Architecture: Monochromatic Terminal SPA
 * Updates: 
 * - Matrix Rain White Edition (Right-aligned)
 * - Intersection Observer Reveal System
 * - High-density Code Logic
 * --------------------------------------------------
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. REFERENCIAS GLOBALES DEL DOM ---
    const body = document.body;
    const homeView = document.getElementById('home-view');
    const blogView = document.getElementById('blog-view');
    const preloader = document.getElementById('preloader');
    const prompt = document.getElementById('interaction-prompt');
    const rainCanvas = document.getElementById('rainCanvas'); // Canvas de carga
    const matrixCanvas = document.getElementById('matrix-background'); // Nuevo canvas lateral
    
    // Bloqueo de scroll inicial para la secuencia de arranque
    body.style.overflow = 'hidden';

    // --- 2. ENGINE: LLUVIA MATRIX BLANCA (POSICIÓN DERECHA) ---
    // Este motor renderiza una lluvia persistente solo en el 40% derecho del viewport
    const mCtx = matrixCanvas.getContext('2d');
    let matrixInterval;
    const mFontSize = 14;
    const mChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@&%*";
    let mDrops = [];

    /**
     * Inicializa o reajusta el canvas de la lluvia Matrix lateral.
     * Se calcula el ancho para que solo ocupe la parte derecha.
     */
    function initMatrixRight() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        
        // Calculamos columnas solo para el área derecha (aprox 40% del ancho)
        const columns = Math.floor(matrixCanvas.width / mFontSize);
        mDrops = [];
        for (let i = 0; i < columns; i++) {
            // Inicializamos las gotas fuera de la pantalla de forma aleatoria para flujo natural
            mDrops[i] = Math.random() * -100;
        }
    }

    /**
     * Renderizador del flujo de datos Matrix en color blanco.
     */
    function renderMatrix() {
        // Fondo semi-transparente para crear el rastro (trail)
        mCtx.fillStyle = "rgba(0, 0, 0, 0.05)";
        mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        // Estilo de la fuente: Blanco puro con glow sutil via sombra si fuera necesario
        mCtx.fillStyle = "#FFFFFF"; 
        mCtx.font = `bold ${mFontSize}px 'JetBrains Mono', monospace`;

        for (let i = 0; i < mDrops.length; i++) {
            // Solo dibujamos si la columna pertenece al tercio derecho (o se aplica el degrade)
            // Para un efecto más orgánico, permitimos que algunas columnas fluyan en el resto, 
            // pero concentramos el 90% a la derecha.
            const x = i * mFontSize;
            const isRightSide = x > (matrixCanvas.width * 0.6); // Límite del 60% hacia la derecha

            if (isRightSide) {
                const text = mChars[Math.floor(Math.random() * mChars.length)];
                const y = mDrops[i] * mFontSize;

                mCtx.fillText(text, x, y);

                // Reset de la gota al llegar al final del eje Y
                if (y > matrixCanvas.height && Math.random() > 0.975) {
                    mDrops[i] = 0;
                }
            }
            mDrops[i]++;
        }
    }

    // Inicialización del motor Matrix
    initMatrixRight();
    window.addEventListener('resize', () => {
        initMatrixRight();
        initBootRain(); // Re-init de la lluvia de carga también
    });
    matrixInterval = setInterval(renderMatrix, 35);


    // --- 3. MOTOR DE CARGA (PRELOADER RAIN) ---
    const bCtx = rainCanvas.getContext('2d');
    let bootDrops = [];
    
    function initBootRain() {
        rainCanvas.width = window.innerWidth;
        rainCanvas.height = window.innerHeight;
        const cols = Math.floor(rainCanvas.width / 10);
        bootDrops = Array(cols).fill(1);
    }

    function renderBootRain() {
        bCtx.fillStyle = "rgba(0, 0, 0, 0.1)";
        bCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);
        bCtx.fillStyle = "#ffffff";
        for(let i=0; i<bootDrops.length; i++) {
            const txt = Math.floor(Math.random()*2);
            bCtx.fillText(txt, i*10, bootDrops[i]*10);
            if(bootDrops[i]*10 > rainCanvas.height && Math.random() > 0.98) bootDrops[i] = 0;
            bootDrops[i]++;
        }
    }
    initBootRain();
    const bootRainTimer = setInterval(renderBootRain, 50);


    // --- 4. SECUENCIA DE ARRANQUE (ASCII BOOT) ---
    const asciiText = `
    ██████╗ ██████╗ ██████╗ ███████╗    ███████╗████████╗██╗   ██╗██████╗ ██╗ ██████╗ ███████╗
    ██╔════╝██╔═══██╗██╔══██╗██╔════╝    ██╔════╝╚══██╔══╝██║   ██║██╔══██╗██║██╔═══██╗██╔════╝
    ██║     ██║   ██║██║  ██║█████╗      ███████╗   ██║   ██║   ██║██║  ██║██║██║   ██║███████╗
    ██║     ██║   ██║██║  ██║██╔══╝      ╚════██║   ██║   ██║   ██║██║  ██║██║██║   ██║╚════██║
    ╚██████╗╚██████╔╝██████╔╝███████╗    ███████║   ██║   ╚██████╔╝██████╔╝██║╚██████╔╝███████║
     ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝    ╚══════╝   ╚═╝    ╚═════╝ ╚═════╝ ╚═╝ ╚═════╝ ╚══════╝
    `;
    const asciiContainer = document.getElementById('ascii-container');
    let charIndex = 0;

    function typeBootAscii() {
        if (charIndex < asciiText.length) {
            asciiContainer.textContent += asciiText.charAt(charIndex++);
            setTimeout(typeBootAscii, 1);
        } else {
            prompt.classList.remove('hidden');
            setupInteraction();
        }
    }
    typeBootAscii();

    function setupInteraction() {
        const unlockSystem = () => {
            preloader.style.transition = 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                body.style.overflow = 'auto';
                clearInterval(bootRainTimer);
                runHeroTyping();
                initScrollReveal(); // Inicializa el observador de animaciones
            }, 1200);
        };
        preloader.addEventListener('click', unlockSystem, { once: true });
        window.addEventListener('keydown', (e) => { if (e.key === 'Enter') unlockSystem(); }, { once: true });
    }

    // --- 5. ANIMACIÓN DE REVELACIÓN (FADE-IN OBSERVER) ---
    // Detecta cuando el usuario hace scroll y activa las clases de animación.
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observerOptions = {
            root: null, // viewport
            threshold: 0.1, // Activa cuando el 10% es visible
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Opcional: dejar de observar si solo quieres animación de entrada
                    // revealObserver.unobserve(entry.target);
                } else {
                    // Si prefieres que se desvanezcan al salir (fade-out)
                    entry.target.classList.remove('active');
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    }


    // --- 6. ANIMACIÓN DE TÍTULO (HERO TYPING) ---
    function runHeroTyping() {
        const hero = document.querySelector('.typing-effect');
        if (!hero) return;
        const text = hero.textContent;
        hero.textContent = "";
        let n = 0;
        const typing = setInterval(() => {
            if (n < text.length) {
                hero.textContent += text.charAt(n++);
            } else {
                clearInterval(typing);
            }
        }, 65);
    }

    // --- 7. SISTEMA DE NAVEGACIÓN INDEPENDIENTE ---
    const independentPages = {
        rust: {
            path: "/root/archives/engineering/rust_safety_0x882.sys",
            meta: "DATE: 2026.01.12 // ENTRY: 0x0882 // AUTHOR: CHIEF_ENGINEER",
            title: "Seguridad de Memoria en Rust",
            content: `<p>> Eliminación de errores de gestión manual.</p><p>> El sistema de Ownership garantiza estabilidad industrial.</p>`
        },
        ia: {
            path: "/root/archives/engineering/industrial_ai_0x881.sys",
            meta: "DATE: 2026.01.05 // ENTRY: 0x0881 // AUTHOR: CORE_ARCHITECT",
            title: "IA Generativa e Industria",
            content: `<p>> Modelos de lenguaje locales mediante arquitectura 'Edge'.</p>`
        }
    };

    window.openFullBlog = function(id) {
        const page = independentPages[id];
        if (!page) return;
        window.history.pushState({view: 'blog', id: id}, page.title, `#${id}`);
        document.getElementById('blog-path-display').innerText = page.path;
        document.getElementById('blog-meta-detailed').innerText = page.meta;
        document.getElementById('blog-title-detailed').innerText = page.title;
        document.getElementById('blog-content-detailed').innerHTML = page.content;
        homeView.classList.add('hidden');
        blogView.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    window.navigateHome = function() {
        window.history.pushState({view: 'home'}, 'Home', '/');
        blogView.classList.add('hidden');
        homeView.classList.remove('hidden');
    };

    // --- 8. CARRUSEL DE PROYECTOS ---
    const container = document.getElementById('projects-container');
    const items = document.querySelectorAll('.project-item');
    const bNext = document.getElementById('nextProject');
    const bPrev = document.getElementById('prevProject');
    let idx = 0;

    function updateCarouselState() {
        container.style.transform = `translateX(-${idx * 100}%)`;
        bPrev.disabled = (idx === 0);
        bNext.disabled = (idx === items.length - 1);
        container.style.opacity = '0.7';
        setTimeout(() => { container.style.opacity = '1'; }, 200);
    }

    bNext.addEventListener('click', () => { if (idx < items.length - 1) { idx++; updateCarouselState(); } });
    bPrev.addEventListener('click', () => { if (idx > 0) { idx--; updateCarouselState(); } });
    updateCarouselState();

    // --- 9. MODALES DE SKILLS ---
    const trayectorias = {
        backend: { title: "ENGINEERING::BACKEND_INFRA", desc: "Sistemas distribuidos en Rust/Go." },
        automation: { title: "SYSTEM::INDUSTRIAL_AUTO", desc: "RPA y agentes autónomos escalables." },
        research: { title: "SECURITY::FORENSIC_RESEARCH", desc: "Auditoría de bajo nivel y kernel hardening." },
        enterprise: { title: "BUSINESS::CORE_STRATEGY", desc: "Modernización de infraestructuras legacy." }
    };

    window.openSkillModal = (key) => {
        const item = trayectorias[key];
        document.getElementById('modal-title').innerText = item.title;
        document.getElementById('modal-content').innerHTML = `<p>> ${item.desc}</p><p class="mt-4 opacity-50 italic">Estado: Datos verificados.</p>`;
        document.getElementById('skill-modal').classList.remove('hidden');
        body.style.overflow = 'hidden';
    };

    window.closeSkillModal = () => {
        document.getElementById('skill-modal').classList.add('hidden');
        body.style.overflow = 'auto';
    };

    // --- 10. ENVÍO DE FORMULARIO ---
    const f = document.getElementById('contact-form');
    if (f) {
        f.addEventListener('submit', async (e) => {
            e.preventDefault();
            const s = document.getElementById('contact-status');
            const m = document.getElementById('status-message');
            m.innerText = "ENCRYPTING_PAYLOAD...";
            s.classList.remove('hidden');
            try {
                const response = await fetch(f.action, {
                    method: 'POST',
                    body: new FormData(f),
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    m.innerText = "> TRANSMISIÓN_COMPLETADA";
                    f.reset();
                } else { throw new Error(); }
            } catch {
                m.innerText = "> ERROR::FALLO_PROTOCOLO";
            }
        });
    }
    window.resetForm = () => document.getElementById('contact-status').classList.add('hidden');

    // --- SYSTEM LOGS ---
    console.log("%c[SYSTEM] White Matrix Engine Online.", "color: #fff; background: #000; padding: 4px;");
    console.log("%c[SYSTEM] Fade-in Reveal Observer initialized.", "color: #fff; background: #000; padding: 4px;");
});