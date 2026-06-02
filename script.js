document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove o destaque de qualquer outro card selecionado
            cards.forEach(c => c.style.borderColor = '#e0e0e0');
            
            // Destaca o card clicado mudando a cor da borda temporariamente
            card.style.borderColor = '#1b5e20';
            
            // Log sutil no console indicando a diretriz visualizada
            const titulo = card.querySelector('h3').textContent;
            console.log(`Diretriz visualizada: ${titulo}`);
        });
    });
});
