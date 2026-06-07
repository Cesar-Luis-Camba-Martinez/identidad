document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica del Menú Desplegable Móvil ---
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        // Alterna el ícono de hamburguesa a equis para accesibilidad básica
        menuToggle.textContent = mainNav.classList.contains('open') ? '✕' : '☰';
    });

    // Cerrar menú al hacer clic en cualquier enlace (útil en móviles)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            menuToggle.textContent = '☰';
        });
    });

    // --- Resaltado del Menú según el Scroll (Intersection Observer) ---
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-50px 0px -50px 0px', // Ajuste para detectar la sección activa cómodamente
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));


    // --- Panel Interactivo: Generador de Reflexiones ---
    const reflexiones = [
        "La autenticidad no requiere aprobación externa; se cultiva desde la aceptación interna de nuestras singularidades.",
        "Un algoritmo puede predecir tus clics, pero no puede definir el propósito de tus pasiones ni tus valores reales.",
        "El pensamiento crítico es el escudo más fuerte contra los estándares inalcanzables de las redes sociales.",
        "Compararse con la vida editada de los demás bloquea la apreciación de nuestro propio proceso de crecimiento.",
        "Identidad auténtica significa usar la tecnología como una herramienta de expresión, no como un molde de validación."
    ];

    const btnReflexion = document.getElementById('btnReflexion');
    const outputReflexion = document.getElementById('outputReflexion');

    btnReflexion.addEventListener('click', () => {
        // Seleccionar una reflexión aleatoria diferente a la actual
        const indiceAleatorio = Math.floor(Math.random() * reflexiones.length);
        
        outputReflexion.style.display = 'block';
        outputReflexion.textContent = reflexiones[indiceAleatorio];
        
        // Efecto visual sutil de parpadeo al cambiar la cita
        outputReflexion.style.opacity = 0.5;
        setTimeout(() => {
            outputReflexion.style.opacity = 1;
        }, 100);
    });
});
