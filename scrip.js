class SnowSystem {
    constructor() {
        this.snowflakes = [];
        this.createSnowflake();
        this.startAnimation();
    }

    createSnowflake() {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");
        
        // Posición aleatoria
        snowflake.style.left = `${Math.random() * 100}vw`;
        
        // Tamaño y velocidad variados
        const size = Math.random() * 5 + 5;
        snowflake.style.width = snowflake.style.height = `${size}px`;
        
        // Duración de la animación
        const duration = Math.random() * 5 + 5;
        snowflake.style.animationDuration = `${duration}s`;
        
        // Dirección de caída variada
        const angle = Math.random() * 30 - 15;
        snowflake.style.transform = `rotate(${angle}deg)`;
        
        document.body.appendChild(snowflake);
        this.snowflakes.push(snowflake);
        
        // Limpiar después de la animación
        setTimeout(() => {
            snowflake.remove();
            this.snowflakes = this.snowflakes.filter(sf => sf !== snowflake);
        }, duration * 1000);
    }

    startAnimation() {
        setInterval(() => this.createSnowflake(), 150);
    }
}

// Inicializar sistema de nieve
document.addEventListener('DOMContentLoaded', () => {
    new SnowSystem();

    // Añadir efecto de desvanecimiento suave
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.opacity = '0.8';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.opacity = '1';
        });
    });
});

// Manejo de navegación suave
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
function createSnowflake() {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snowflake.style.width = snowflake.style.height = (Math.random() * 5 + 5) + "px";
    document.body.appendChild(snowflake);
  
    setTimeout(() => {
      snowflake.remove();
    }, 10000);
  }
  
  setInterval(createSnowflake, 150);
  

