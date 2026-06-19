// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Splash Screen Animation
    const splashScreen = document.getElementById('splashScreen');
    
    // Hide splash screen after 1.5 seconds and scroll to hero
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        // Scroll to hero section after splash screen animation
        setTimeout(() => {
            const heroSection = document.querySelector('.hero');
            if (heroSection) {
                heroSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 500);
    }, 1500);
    
    // Obtener elementos del DOM
    const ctaBtn = document.getElementById('ctaBtn');
    const contactForm = document.getElementById('contactForm');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Efecto suave al hacer clic en el botón CTA
    ctaBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Animación del botón
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Scroll suave hacia la sección de contacto
        const contactSection = document.getElementById('contacto');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Validación del formulario de contacto
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        // Validación básica
        if (name === '' || email === '') {
            showNotification('Por favor, completa los campos obligatorios', 'error');
            return;
        }
        
        // Validación de email
        if (!isValidEmail(email)) {
            showNotification('Por favor, ingresa un email válido', 'error');
            return;
        }
        
        // Si todo está correcto
        showNotification('¡Consulta enviada correctamente!', 'success');
        contactForm.reset();
    });
    
    // Scroll suave para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Función para validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Función para mostrar notificaciones
    function showNotification(message, type) {
        // Eliminar notificación existente si hay alguna
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Estilos según el tipo
        if (type === 'success') {
            notification.style.backgroundColor = '#FFD300';
            notification.style.color = '#090C11';
        } else {
            notification.style.backgroundColor = '#41444B';
            notification.style.color = '#FFFFFF';
        }
        
        // Estilos base
        notification.style.position = 'fixed';
        notification.style.top = '100px';
        notification.style.right = '20px';
        notification.style.padding = '1rem 2rem';
        notification.style.borderRadius = '4px';
        notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
        notification.style.zIndex = '10000';
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        notification.style.transition = 'all 0.3s ease';
        notification.style.fontFamily = 'Inter, sans-serif';
        notification.style.fontSize = '0.95rem';
        notification.style.fontWeight = '500';
        
        // Agregar al DOM
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Scroll Reveal Animation con Intersection Observer
    const revealElements = document.querySelectorAll('.service-card, .costo-card, .section-container, .proyecto-card, .certificado-item');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });
    
    // Lightbox Functionality for Certificates and Gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
    const proyectoCards = document.querySelectorAll('.proyecto-card');
    
    // Gallery state for lazy loading
    let currentImages = [];
    let currentIndex = 0;
    
    // Project image configurations
    const projectImageConfigs = {
        'CASA BRICK': {
            folder: 'img/Casa Brick/',
            count: 6,
            naming: 'numbered'
        },
        'CASA CUBO': {
            folder: 'img/Casa cubo/',
            count: 4,
            naming: 'numbered'
        },
        'CASA VARELA': {
            folder: 'img/CASA VARELA/',
            count: 4,
            naming: 'numbered'
        },
        'JUNJO': {
            folder: 'img/JUNJO/',
            files: ['5e884e84-207b-42e1-97ca-4d3a2f47349d.jpg', 'a36abe2d-9c92-4e8d-9d16-ac0bbfd9e6b9.jpg', 'd10d1ff2-751b-4e42-a53f-e454ba2adc66.jpg'],
            naming: 'custom'
        },
        'NÄ FOOD TRUCK': {
            folder: 'img/',
            single: 'img/NÄ FOOD TRUCK.jpg',
            naming: 'single'
        }
    };
    
    // Function to generate image paths for a project
    function getProjectImages(projectName) {
        const config = projectImageConfigs[projectName];
        if (!config) return [];
        
        if (config.naming === 'single') {
            return [config.single];
        }
        
        if (config.naming === 'custom') {
            return config.files.map(file => config.folder + file);
        }
        
        if (config.naming === 'numbered') {
            const images = [];
            for (let i = 1; i <= config.count; i++) {
                images.push(config.folder + i + '.jpg');
            }
            return images;
        }
        
        return [];
    }
    
    // Function to update lightbox counter
    function updateLightboxCounter() {
        if (currentImages.length > 1) {
            lightboxCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
            lightboxCounter.style.display = 'block';
            lightboxPrev.style.display = 'block';
            lightboxNext.style.display = 'block';
        } else {
            lightboxCounter.style.display = 'none';
            lightboxPrev.style.display = 'none';
            lightboxNext.style.display = 'none';
        }
    }
    
    // Function to show image in lightbox
    function showImage(index) {
        if (index >= 0 && index < currentImages.length) {
            currentIndex = index;
            lightboxImg.src = currentImages[currentIndex];
            updateLightboxCounter();
        }
    }
    
    // Certificate lightbox triggers
    lightboxTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const imgSrc = this.getAttribute('src');
            currentImages = [imgSrc];
            currentIndex = 0;
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            updateLightboxCounter();
        });
    });
    
    // Project card click handlers for lazy loading gallery
    proyectoCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectName = this.getAttribute('data-project');
            currentImages = getProjectImages(projectName);
            currentIndex = 0;
            
            if (currentImages.length > 0) {
                lightboxImg.src = currentImages[0];
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
                updateLightboxCounter();
            }
        });
    });
    
    // Lightbox navigation
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        if (currentIndex > 0) {
            showImage(currentIndex - 1);
        } else {
            showImage(currentImages.length - 1); // Loop to last image
        }
    });
    
    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        if (currentIndex < currentImages.length - 1) {
            showImage(currentIndex + 1);
        } else {
            showImage(0); // Loop to first image
        }
    });
    
    lightboxClose.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Keyboard navigation
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                lightboxPrev.click();
            } else if (e.key === 'ArrowRight') {
                lightboxNext.click();
            }
        }
    });
    
    // Enhanced hover effects for project cards
    proyectoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
    });
    
    // Mensaje en consola
    console.log('BRICK STUDIO | Arquitectura y Construcción - Sitio web cargado correctamente con efectos premium');
});
