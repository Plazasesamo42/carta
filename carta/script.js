// Corazones flotando
const heartsContainer = document.getElementById('hearts');

for(let i = 0; i < 40; i++){

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '❤';

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';

    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';

    heartsContainer.appendChild(heart);
}

// Confeti
for(let i = 0; i < 120; i++){

    const confetti = document.createElement('div');

    confetti.classList.add('confetti');

    confetti.style.left = Math.random() * 100 + 'vw';

    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';

    const colors = [
        '#ff4f93',
        '#ff85c1',
        '#ffd1e8',
        '#ffffff',
        '#ff2e7a'
    ];

    confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(confetti);
}

// Mensaje sorpresa
function mostrarMensaje(){

    document.getElementById('mensajeExtra').innerHTML =
    "Eres la mejor parte de mi vida y siempre voy a cuidarte 💕";
}