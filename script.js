// ===== VARIABLES GLOBALES =====
let petalsInterval;
let sparklesInterval;
let celebrationTimeout;

// ===== CONFIGURACIÓN PARA DIFERENTES DISPOSITIVOS =====
const CONFIG = {
    mobile: {
        petalFrequency: 2000,
        sparkleFrequency: 500,
        particleCount: 25
    },
    desktop: {
        petalFrequency: 1000,
        sparkleFrequency: 300,
        particleCount: 50
    }
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeEffects();
    setupEventListeners();
});

// ===== FUNCIONES DE INICIALIZACIÓN =====
function initializeEffects() {
    createFloatingPetals();
    createSparkles();
    
    // Precargar video si está disponible
    preloadVideo();
}

function setupEventListeners() {
    // Limpiar intervalos al cerrar la página
    window.addEventListener('beforeunload', cleanup);
    
    // Optimizar para cambios de orientación
    window.addEventListener('orientationchange', handleOrientationChange);
    
    // Pause/resume effects based on visibility
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// ===== FUNCIONES PRINCIPALES =====

/**
 * Función principal para revelar el video
 */
function revealVideo() {
    const sunflowerScreen = document.getElementById('sunflower-screen');
    const videoScreen = document.getElementById('video-screen');
    const video = document.getElementById('special-video');
    
    if (!sunflowerScreen || !videoScreen) {
        console.error('No se encontraron los elementos necesarios');
        return;
    }
    
    // Efecto de transición suave
    sunflowerScreen.style.transform = 'scale(0.8)';
    sunflowerScreen.style.opacity = '0';
    sunflowerScreen.style.transition = 'all 0.8s ease-out';
    
    setTimeout(() => {
        sunflowerScreen.classList.add('hidden');
        videoScreen.classList.remove('hidden');
        
        // Reproducir video automáticamente (si es posible)
        if (video) {
            playVideo(video);
        }
        
        // Crear efecto especial de celebración
        createCelebrationEffect();
        
        // Analytics/tracking (opcional)
        trackVideoReveal();
        
    }, 800);
}

/**
 * Función para volver al girasol
 */
function resetToSunflower() {
    const sunflowerScreen = document.getElementById('sunflower-screen');
    const videoScreen = document.getElementById('video-screen');
    const video = document.getElementById('special-video');
    
    // Pausar y resetear video
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
    
    // Transición suave de vuelta
    videoScreen.style.transform = 'scale(0.8)';
    videoScreen.style.opacity = '0';
    videoScreen.style.transition = 'all 0.8s ease-out';
    
    setTimeout(() => {
        videoScreen.classList.add('hidden');
        sunflowerScreen.classList.remove('hidden');
        
        // Resetear estilos
        sunflowerScreen.style.transform = 'scale(1)';
        sunflowerScreen.style.opacity = '1';
        
        // Reiniciar efectos de partículas
        restartParticleEffects();
        
    }, 800);
}

// ===== FUNCIONES DE EFECTOS VISUALES =====

/**
 * Crear pétalos flotantes
 */
function createFloatingPetals() {
    const container = document.getElementById('petals-container');
    if (!container) return;
    
    const config = isMobileDevice() ? CONFIG.mobile : CONFIG.desktop;
    
    petalsInterval = setInterval(() => {
        // Limitar el número de pétalos activos
        if (container.children.length > 10) return;
        
        const petal = createPetalElement();
        container.appendChild(petal);
        
        // Eliminar el pétalo después de la animación
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, 8000);
        
    }, config.petalFrequency);
}

/**
 * Crear elemento pétalo individual
 */
function createPetalElement() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    
    // Posición aleatoria en el ancho de la pantalla
    petal.style.left = Math.random() * 100 + 'vw';
    
    // Duración aleatoria de la animación
    petal.style.animationDuration = (Math.random() * 3 + 5) + 's';
    
    // Retraso aleatorio
    petal.style.animationDelay = Math.random() * 2 + 's';
    
    // Variación en el tamaño
    const scale = 0.8 + Math.random() * 0.4;
    petal.style.transform = `scale(${scale})`;
    
    return petal;
}

/**
 * Crear partículas brillantes
 */
function createSparkles() {
    const container = document.getElementById('sparkles-container');
    if (!container) return;
    
    const config = isMobileDevice() ? CONFIG.mobile : CONFIG.desktop;
    
    sparklesInterval = setInterval(() => {
        // Limitar el número de sparkles activos
        if (container.children.length > 15) return;
        
        const sparkle = createSparkleElement();
        container.appendChild(sparkle);
        
        // Eliminar después de la animación
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 3000);
        
    }, config.sparkleFrequency);
}

/**
 * Crear elemento sparkle individual
 */
function createSparkleElement() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
    // Posición aleatoria
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';
    
    // Duración aleatoria
    sparkle.style.animationDuration = (Math.random() * 2 + 1) + 's';
    sparkle.style.animationDelay = Math.random() * 2 + 's';
    
    // Color aleatorio ocasionalmente
    if (Math.random() > 0.7) {
        const hue = Math.random() * 360;
        sparkle.style.background = `linear-gradient(45deg, 
            hsl(${hue}, 70%, 60%), 
            hsl(${hue + 30}, 80%, 70%))`;
    }
    
    return sparkle;
}

/**
 * Efecto de celebración especial cuando se muestra el video
 */
function createCelebrationEffect() {
    const container = document.getElementById('sparkles-container');
    if (!container) return;
    
    const config = isMobileDevice() ? CONFIG.mobile : CONFIG.desktop;
    
    // Crear burst de partículas
    for (let i = 0; i < config.particleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            // Posición más centrada para el efecto
            sparkle.style.left = (30 + Math.random() * 40) + 'vw';
            sparkle.style.top = (20 + Math.random() * 60) + 'vh';
            
            sparkle.style.animationDuration = (Math.random() * 2 + 1) + 's';
            sparkle.style.background = `linear-gradient(45deg, 
                hsl(${Math.random() * 360}, 70%, 60%), 
                hsl(${Math.random() * 360}, 80%, 70%))`;
            
            // Tamaño más grande para celebración
            const scale = 1.5 + Math.random() * 0.5;
            sparkle.style.transform = `scale(${scale})`;
            
            container.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 3000);
            
        }, i * 50);
    }
}

// ===== FUNCIONES DE UTILIDAD =====

/**
 * Detectar si es un dispositivo móvil
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
           window.innerWidth <= 768;
}

/**
 * Reproducir video con manejo de errores
 */
function playVideo(video) {
    if (!video) return;
    
    video.play().catch(error => {
        console.log('Autoplay prevented:', error);
        
        // Mostrar mensaje al usuario si el autoplay falla
        showAutoplayMessage();
    });
}

/**
 * Mostrar mensaje cuando el autoplay es bloqueado
 */
function showAutoplayMessage() {
    const message = document.createElement('div');
    message.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-4 py-2 rounded-lg shadow-lg z-50';
    message.innerHTML = '🔊 Haz clic en el video para reproducir';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, 4000);
}

/**
 * Precargar video para mejor rendimiento
 */
function preloadVideo() {
    const video = document.getElementById('special-video');
    if (!video) return;
    
    // Precargar metadata
    video.preload = 'metadata';
    
    // Manejar errores de carga
    video.addEventListener('error', function(e) {
        console.error('Error loading video:', e);
        showVideoError();
    });
    
    // Evento cuando el video está listo
    video.addEventListener('loadeddata', function() {
        console.log('Video loaded successfully');
    });
}

/**
 * Mostrar error de video
 */
function showVideoError() {
    const videoContainer = document.querySelector('.video-container');
    if (!videoContainer) return;
    
    const errorMsg = document.createElement('div');
    errorMsg.className = 'text-center p-8';
    errorMsg.innerHTML = `
        <div class="text-red-400 text-xl mb-4">⚠️ Error al cargar el video</div>
        <p class="text-white">Por favor, verifica que la URL del video sea correcta.</p>
    `;
    
    videoContainer.appendChild(errorMsg);
}

// ===== FUNCIONES DE OPTIMIZACIÓN =====

/**
 * Reiniciar efectos de partículas
 */
function restartParticleEffects() {
    cleanup();
    setTimeout(() => {
        createFloatingPetals();
        createSparkles();
    }, 1000);
}

/**
 * Manejar cambio de orientación
 */
function handleOrientationChange() {
    // Pausar efectos durante la rotación
    cleanup();
    
    // Reiniciar después de que termine la rotación
    setTimeout(() => {
        initializeEffects();
    }, 1000);
}

/**
 * Manejar cambio de visibilidad de la página
 */
function handleVisibilityChange() {
    if (document.hidden) {
        // Pausar efectos cuando la página no está visible
        pauseEffects();
    } else {
        // Reanudar efectos cuando la página vuelve a ser visible
        resumeEffects();
    }
}

/**
 * Pausar efectos para ahorrar recursos
 */
function pauseEffects() {
    clearInterval(petalsInterval);
    clearInterval(sparklesInterval);
}

/**
 * Reanudar efectos
 */
function resumeEffects() {
    createFloatingPetals();
    createSparkles();
}

/**
 * Limpiar todos los intervalos y timeouts
 */
function cleanup() {
    if (petalsInterval) {
        clearInterval(petalsInterval);
        petalsInterval = null;
    }
    
    if (sparklesInterval) {
        clearInterval(sparklesInterval);
        sparklesInterval = null;
    }
    
    if (celebrationTimeout) {
        clearTimeout(celebrationTimeout);
        celebrationTimeout = null;
    }
    
    // Limpiar contenedores de partículas
    const petalsContainer = document.getElementById('petals-container');
    const sparklesContainer = document.getElementById('sparkles-container');
    
    if (petalsContainer) {
        petalsContainer.innerHTML = '';
    }
    
    if (sparklesContainer) {
        sparklesContainer.innerHTML = '';
    }
}

// ===== FUNCIONES DE ANALYTICS (OPCIONAL) =====

/**
 * Tracking cuando se revela el video
 */
function trackVideoReveal() {
    // Aquí puedes agregar tracking analytics si lo necesitas
    console.log('Video revealed at:', new Date().toISOString());
    
    // Ejemplo para Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'video_reveal', {
    //         'event_category': 'engagement',
    //         'event_label': 'sunflower_click'
    //     });
    // }
}

// ===== FUNCIONES DE ACCESIBILIDAD =====

/**
 * Agregar soporte para navegación por teclado
 */
document.addEventListener('keydown', function(event) {
    const sunflowerScreen = document.getElementById('sunflower-screen');
    const videoScreen = document.getElementById('video-screen');
    
    // Enter o Espacio para activar el girasol
    if ((event.key === 'Enter' || event.key === ' ') && !sunflowerScreen.classList.contains('hidden')) {
        event.preventDefault();
        revealVideo();
    }
    
    // Escape para volver al girasol
    if (event.key === 'Escape' && !videoScreen.classList.contains('hidden')) {
        event.preventDefault();
        resetToSunflower();
    }
});

// ===== FUNCIONES DE RENDIMIENTO =====

/**
 * Optimizar para dispositivos con recursos limitados
 */
function optimizeForDevice() {
    const isLowEndDevice = navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 4;
    
    if (isLowEndDevice) {
        // Reducir frecuencia de partículas
        CONFIG.mobile.petalFrequency *= 2;
        CONFIG.mobile.sparkleFrequency *= 2;
        CONFIG.mobile.particleCount *= 0.5;
        
        CONFIG.desktop.petalFrequency *= 1.5;
        CONFIG.desktop.sparkleFrequency *= 1.5;
        CONFIG.desktop.particleCount *= 0.7;
    }
}

// ===== INICIALIZACIÓN ADICIONAL =====

// Optimizar según el dispositivo al cargar
optimizeForDevice();

// Soporte para Intersection Observer para optimizar rendimiento
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                // Reducir efectos cuando no está visible
                pauseEffects();
            } else {
                // Reanudar cuando vuelve a ser visible
                resumeEffects();
            }
        });
    });
    
    const mainContainer = document.querySelector('.relative.z-20');
    if (mainContainer) {
        observer.observe(mainContainer);
    }
}

// ===== MANEJO DE ERRORES GLOBAL =====
window.addEventListener('error', function(event) {
    console.error('Error in script:', event.error);
    
    // Continuar funcionando aunque haya errores menores
    if (event.error && event.error.message.includes('particle')) {
        console.log('Particle effect error, continuing...');
        event.preventDefault();
    }
});

// ===== COMPATIBILIDAD CON NAVEGADORES ANTIGUOS =====
if (!Element.prototype.classList) {
    // Fallback para navegadores muy antiguos
    console.warn('ClassList not supported, some features may not work');
}

// ===== DEBUG MODE (Solo para desarrollo) =====
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.sunflowerDebug = {
        cleanup: cleanup,
        restartEffects: restartParticleEffects,
        config: CONFIG
    };
    console.log('Debug mode enabled. Use window.sunflowerDebug for debugging.');
}