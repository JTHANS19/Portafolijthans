/* ========================================
   JAVASCRIPT PARA PORTAFOLIO DE DISEÑADOR GRÁFICO
   ======================================== */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio de Jonnathan Hernández cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initNavigation();
    initPortfolioFilters();
    initContactForm();
    initScrollAnimations();
    initSkillBars();
    initSmoothScrolling();
});

/* ========================================
   NAVEGACIÓN RESPONSIVA
   ======================================== */

function initNavigation() {
    // Obtener elementos del DOM
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Función para alternar el menú móvil
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    }
    
    // Event listener para el botón hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Cerrar menú móvil al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Cambiar estilo de la navbar al hacer scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });
}

/* ========================================
   FILTROS DEL PORTAFOLIO
   ======================================== */

function initPortfolioFilters() {
    // Obtener elementos del DOM
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Función para filtrar elementos del portafolio
    function filterPortfolio(category) {
        portfolioItems.forEach(item => {
            // Obtener la categoría del elemento
            const itemCategory = item.getAttribute('data-category');
            
            // Mostrar u ocultar elementos según la categoría
            if (category === 'all' || itemCategory === category) {
                item.style.display = 'block';
                // Animación de entrada
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // Event listeners para los botones de filtro
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            button.classList.add('active');
            
            // Obtener la categoría del botón
            const category = button.getAttribute('data-filter');
            
            // Filtrar elementos
            filterPortfolio(category);
            
            console.log(`Filtrando portafolio por: ${category}`);
        });
    });
}

/* ========================================
   FORMULARIO DE CONTACTO
   ======================================== */

function initContactForm() {
    // Obtener el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Event listener para el envío del formulario
        contactForm.addEventListener('submit', function(e) {
            // Prevenir el comportamiento por defecto del formulario
            e.preventDefault();
            
            // Obtener los datos del formulario
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Validar campos requeridos
            if (!name || !email || !message) {
                showNotification('Por favor, completa todos los campos requeridos.', 'error');
                return;
            }
            
            // Validar formato de email
            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un email válido.', 'error');
                return;
            }
            
            // Simular envío del formulario
            simulateFormSubmission(name, email, subject, message);
        });
    }
}

// Función para validar formato de email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para simular el envío del formulario
function simulateFormSubmission(name, email, subject, message) {
    // Mostrar indicador de carga
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    // Simular delay de envío
    setTimeout(() => {
        // Mostrar mensaje de éxito en consola
        console.log('Formulario enviado correctamente');
        console.log('Datos del formulario:', {
            nombre: name,
            email: email,
            asunto: subject,
            mensaje: message
        });
        
        // Mostrar notificación de éxito
        showNotification('¡Mensaje enviado correctamente! Te contactaré pronto.', 'success');
        
        // Limpiar formulario
        document.getElementById('contactForm').reset();
        
        // Restaurar botón
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
    }, 2000);
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
    // Colores según el tipo
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ff5252)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #808080, #666666)';
    }
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

/* ========================================
   ANIMACIONES AL HACER SCROLL
   ======================================== */

function initScrollAnimations() {
    // Crear observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll(
        '.about-content, .portfolio-item, .service-card, .testimonial-card, .blog-card'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ========================================
   BARRAS DE HABILIDADES
   ======================================== */

function initSkillBars() {
    // Obtener todas las barras de habilidades
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Crear observer para las barras de habilidades
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const targetWidth = skillBar.getAttribute('data-width');
                
                // Animar la barra
                setTimeout(() => {
                    skillBar.style.width = targetWidth;
                }, 500);
                
                // Dejar de observar esta barra
                skillObserver.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    // Observar cada barra de habilidad
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

/* ========================================
   SCROLL SUAVE
   ======================================== */

function initSmoothScrolling() {
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener el ID del elemento destino
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calcular la posición del elemento
                const offsetTop = targetElement.offsetTop - 80; // Ajustar por la navbar fija
                
                // Hacer scroll suave
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                console.log(`Navegando a: ${targetId}`);
            }
        });
    });
}

/* ========================================
   EFECTOS ADICIONALES
   ======================================== */

// Efecto de parallax suave para el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Efecto de hover mejorado para las tarjetas del portafolio
document.addEventListener('DOMContentLoaded', function() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Contador de visitas (simulado)
function initVisitCounter() {
    let visitCount = localStorage.getItem('portfolioVisits') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('portfolioVisits', visitCount);
    
    console.log(`Visitas al portafolio: ${visitCount}`);
}

// Inicializar contador de visitas
initVisitCounter();

/* ========================================
   UTILIDADES ADICIONALES
   ======================================== */

// Función para detectar si el usuario prefiere movimiento reducido
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Aplicar preferencias de movimiento
if (prefersReducedMotion()) {
    document.documentElement.style.setProperty('--transition', 'none');
    document.documentElement.style.setProperty('animation-duration', '0.01ms');
}

// Función para mostrar información de depuración (solo en desarrollo)
function debugInfo() {
    console.log('=== INFORMACIÓN DE DEPURACIÓN ===');
    console.log('Navegador:', navigator.userAgent);
    console.log('Resolución:', window.innerWidth + 'x' + window.innerHeight);
    console.log('Elementos del portafolio:', document.querySelectorAll('.portfolio-item').length);
    console.log('Formulario de contacto:', document.getElementById('contactForm') ? 'Encontrado' : 'No encontrado');
    console.log('================================');
}

// Mostrar información de depuración en consola
debugInfo();

/* ========================================
   MANEJO DE ERRORES
   ======================================== */

// Manejo global de errores
window.addEventListener('error', function(e) {
    console.error('Error en el portafolio:', e.error);
});

// Manejo de errores de promesas no capturadas
window.addEventListener('unhandledrejection', function(e) {
    console.error('Promesa rechazada:', e.reason);
});

/* ========================================
   OPTIMIZACIONES DE RENDIMIENTO
   ======================================== */

// Throttle para eventos de scroll
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Aplicar throttle a eventos de scroll
window.addEventListener('scroll', throttle(function() {
    // Código de scroll optimizado aquí
}, 16)); // ~60fps

console.log('Script del portafolio cargado exitosamente');
