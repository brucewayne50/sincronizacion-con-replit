document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('demoBtn');
    const message = document.getElementById('message');
    
    const messages = [
        '¡Excelente! Tu aplicación funciona 🎉',
        '¡Bienvenido a la programación en la nube! ☁️',
        '¡Sigue explorando y creando! 💻',
        '¡El cielo es el límite! 🚀',
        '¡Estás haciendo un gran trabajo! ⭐'
    ];
    
    let clickCount = 0;
    
    btn.addEventListener('click', () => {
        clickCount++;
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        message.textContent = `${randomMessage} (Clics: ${clickCount})`;
        
        // Add a little animation
        message.style.opacity = '0';
        setTimeout(() => {
            message.style.transition = 'opacity 0.5s';
            message.style.opacity = '1';
        }, 50);
    });
});
