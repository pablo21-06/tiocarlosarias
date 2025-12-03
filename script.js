// Crear confetti al cargar la página
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A8E6CF', '#006633', '#00944d'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 5 + 's';
        confettiContainer.appendChild(confetti);
    }
}

// Función de celebración al hacer clic en el botón
function celebrate() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';
    
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A8E6CF', '#006633', '#00944d', '#FFA500'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 1) + 's';
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
    
    // Crear fuegos artificiales de texto
    createFireworks();
}

function createFireworks() {
    const messages = ['🎉', '🎂', '🎈', '⭐', '💚', '🎊'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.textContent = messages[Math.floor(Math.random() * messages.length)];
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.style.fontSize = '2em';
            firework.style.zIndex = '1000';
            firework.style.animation = 'firework 1s ease-out forwards';
            document.body.appendChild(firework);
            
            setTimeout(() => {
                firework.remove();
            }, 1000);
        }, i * 100);
    }
}

// Añadir animación de fuegos artificiales
const style = document.createElement('style');
style.textContent = `
    @keyframes firework {
        0% {
            transform: scale(0) translateY(0);
            opacity: 1;
        }
        100% {
            transform: scale(2) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar confetti al cargar
window.addEventListener('load', createConfetti);

// Animación suave de scroll
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        card.style.transition = 'all 1s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});