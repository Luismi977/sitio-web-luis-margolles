// ========================================
// Variables globales
// ========================================
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const skillBars = document.querySelectorAll('.skill-progress');
const themeToggle = document.getElementById('themeToggle');

// ========================================
// Navegación: Scroll effect
// ========================================
window.addEventListener('scroll', () => {
    // Efecto de sombra en el header al hacer scroll
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Mostrar/ocultar botón scroll to top
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }

    // Actualizar link activo en la navegación
    updateActiveLink();
});

// ========================================
// Navegación: Menu móvil
// ========================================
menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Cerrar menu al hacer click en un link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Cerrar menú al hacer click fuera de él
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Cerrar menú con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Prevenir scroll cuando el menú está abierto en móviles
navMenu.addEventListener('touchmove', (e) => {
    if (navMenu.classList.contains('active')) {
        e.preventDefault();
    }
}, { passive: false });

// ========================================
// Navegación: Smooth scroll mejorado
// ========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerOffset = 80;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Navegación: Active link
// ========================================
function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ========================================
// Botón Scroll to Top
// ========================================
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Animación de barras de habilidades
// ========================================
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animar las categorías de habilidades
            const skillCategories = entry.target.querySelectorAll('.skills-category');
            skillCategories.forEach((category, index) => {
                setTimeout(() => {
                    category.classList.add('visible');
                }, index * 200);
            });
            
            // Animar las barras de progreso
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 800);
            });
            skillsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// ========================================
// Animación de secciones al hacer scroll
// ========================================
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
});

// Observar todas las secciones
const sections = document.querySelectorAll('section:not(.hero)');
sections.forEach(section => {
    sectionObserver.observe(section);
});

// ========================================
// Animación de elementos al hacer scroll
// ========================================
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px'
});

// Aplicar animación a las tarjetas de proyectos
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(card);
});

// Aplicar animación a elementos con clase fade-in-up
const fadeElements = document.querySelectorAll('.fade-in-up');
fadeElements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.1}s`;
    fadeInObserver.observe(element);
});

// ========================================
// Formulario de contacto
// ========================================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Limpiar errores previos
    clearFormErrors();

    // Validar formulario
    let isValid = true;

    if (name === '') {
        showError('nameError', 'El nombre es obligatorio');
        isValid = false;
    } else if (name.length < 2) {
        showError('nameError', 'El nombre debe tener al menos 2 caracteres');
        isValid = false;
    }

    if (email === '') {
        showError('emailError', 'El email es obligatorio');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Por favor ingresa un email válido');
        isValid = false;
    }

    if (subject === '') {
        showError('subjectError', 'El asunto es obligatorio');
        isValid = false;
    } else if (subject.length < 5) {
        showError('subjectError', 'El asunto debe tener al menos 5 caracteres');
        isValid = false;
    }

    if (message === '') {
        showError('messageError', 'El mensaje es obligatorio');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageError', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }

    // Si la validación es exitosa
    if (isValid) {
        // Deshabilitar el botón de envío
        const submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

        // Simular envío del formulario (aquí deberías integrar con un servicio real)
        setTimeout(() => {
            // Mostrar mensaje de éxito
            showFormMessage('success', '¡Mensaje enviado correctamente! Te responderé lo antes posible.');
            
            // Limpiar formulario
            contactForm.reset();
            
            // Rehabilitar el botón
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar mensaje';

            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                hideFormMessage();
            }, 5000);
        }, 2000);
    }
});

// ========================================
// Funciones auxiliares del formulario
// ========================================
function showError(errorId, errorMessage) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = errorMessage;
    errorElement.style.display = 'block';
    
    // Agregar borde rojo al input
    const input = errorElement.previousElementSibling;
    input.style.borderColor = 'var(--error-color)';
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(error => {
        error.style.display = 'none';
        error.textContent = '';
    });

    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.style.borderColor = 'var(--border-color)';
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(type, message) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

function hideFormMessage() {
    formMessage.style.display = 'none';
}

// ========================================
// Validación en tiempo real
// ========================================
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        const inputId = input.id;
        const inputValue = input.value.trim();
        const errorId = `${inputId}Error`;
        const errorElement = document.getElementById(errorId);

        // Limpiar error anterior
        errorElement.style.display = 'none';
        input.style.borderColor = 'var(--border-color)';

        // Validar según el campo
        switch (inputId) {
            case 'name':
                if (inputValue === '') {
                    showError(errorId, 'El nombre es obligatorio');
                } else if (inputValue.length < 2) {
                    showError(errorId, 'El nombre debe tener al menos 2 caracteres');
                }
                break;
            case 'email':
                if (inputValue === '') {
                    showError(errorId, 'El email es obligatorio');
                } else if (!isValidEmail(inputValue)) {
                    showError(errorId, 'Por favor ingresa un email válido');
                }
                break;
            case 'subject':
                if (inputValue === '') {
                    showError(errorId, 'El asunto es obligatorio');
                } else if (inputValue.length < 5) {
                    showError(errorId, 'El asunto debe tener al menos 5 caracteres');
                }
                break;
            case 'message':
                if (inputValue === '') {
                    showError(errorId, 'El mensaje es obligatorio');
                } else if (inputValue.length < 10) {
                    showError(errorId, 'El mensaje debe tener al menos 10 caracteres');
                }
                break;
        }
    });

    // Limpiar el error cuando el usuario empieza a escribir
    input.addEventListener('input', () => {
        const errorId = `${input.id}Error`;
        const errorElement = document.getElementById(errorId);
        if (errorElement.style.display === 'block') {
            errorElement.style.display = 'none';
            input.style.borderColor = 'var(--border-color)';
        }
    });
});

// ========================================
// Typing effect para el hero title (opcional)
// ========================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Efecto de escritura para el nombre (opcional, comentado por defecto)
// const highlightElement = document.querySelector('.highlight');
// if (highlightElement) {
//     const originalText = highlightElement.textContent;
//     window.addEventListener('load', () => {
//         setTimeout(() => {
//             typeWriter(highlightElement, originalText, 100);
//         }, 500);
//     });
// }

// ========================================
// Contador de scroll suave para números (opcional)
// ========================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================================
// Preloader (opcional)
// ========================================
window.addEventListener('load', () => {
    // Ocultar cualquier preloader si existe
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }

    // Inicializar animaciones
    document.body.classList.add('loaded');
});

// ========================================
// Modo Oscuro / Claro
// ========================================
// Función para cambiar el tema
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Actualizar meta theme-color para navegadores móviles
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#0f172a' : '#2563eb');
    }
    
    console.log(`%c🎨 Tema cambiado a: ${theme}`, 'color: #3b82f6; font-weight: bold;');
}

// Función para obtener el tema preferido
function getPreferredTheme() {
    // Primero, verificar si hay un tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        return savedTheme;
    }
    
    // Por defecto, usar modo oscuro
    // Puedes cambiar 'dark' por 'light' si prefieres modo claro
    return 'dark';
}

// Función para alternar el tema
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Inicializar el tema al cargar la página
const initialTheme = getPreferredTheme();
setTheme(initialTheme);

// Event listener para el botón de cambio de tema
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Detectar cambios en la preferencia del sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Solo cambiar automáticamente si el usuario no ha guardado una preferencia
    if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

// ========================================
// Easter egg: Konami Code (opcional - solo por diversión)
// ========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);

    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Efecto visual divertido
    document.body.style.transition = 'all 0.5s ease';
    document.body.style.transform = 'rotate(360deg)';
    
    setTimeout(() => {
        document.body.style.transform = 'rotate(0deg)';
        alert('🎉 ¡Has encontrado el easter egg! ¡Eres increíble!');
    }, 500);
}

// ========================================
// Actualización del año en el footer
// ========================================
const updateFooterYear = () => {
    const yearElement = document.querySelector('.footer-content p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace(/\d{4}/, currentYear);
    }
};

updateFooterYear();

// ========================================
// Console log personalizado
// ========================================
console.log('%c¡Hola! 👋', 'font-size: 20px; color: #2563eb; font-weight: bold;');
console.log('%c¿Interesado en el código? Visita mi GitHub! 🚀', 'font-size: 14px; color: #6b7280;');
console.log('%cDesarrollado con ❤️ por Luis Margolles Romero', 'font-size: 12px; color: #10b981;');

// ========================================
// Optimización de rendimiento
// ========================================
// Debounce para eventos que se disparan frecuentemente
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Aplicar debounce al scroll
const debouncedScroll = debounce(() => {
    updateActiveLink();
});

window.addEventListener('scroll', debouncedScroll);

// ========================================
// Lazy loading para imágenes (si se agregan)
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// Optimizaciones para dispositivos táctiles
// ========================================
// Detectar si es un dispositivo táctil
const isTouchDevice = () => {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
};

// Añadir clase al body si es táctil
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// Prevenir zoom en doble tap en iOS (mantener zoom con pinch)
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });

// Ajustar altura del viewport en móviles (fix para barra de navegación del navegador)
const setVh = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

setVh();
window.addEventListener('resize', setVh);
window.addEventListener('orientationchange', setVh);

// ========================================
// Fin del script
// ========================================
console.log('%c✅ Script cargado correctamente', 'color: #10b981; font-weight: bold;');
console.log(`%c📱 Dispositivo táctil: ${isTouchDevice() ? 'Sí' : 'No'}`, 'color: #3b82f6;');
console.log(`%c📐 Viewport: ${window.innerWidth}x${window.innerHeight}`, 'color: #3b82f6;');

