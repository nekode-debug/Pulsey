const switchButton = document.getElementById('switch');   // buscar
const simulation = document.getElementById('start_label'); // buscar

switchButton.addEventListener('click', () => {            // escuchar
    document.body.classList.toggle('demo');   // cambiar
    //It needs to ask the user if they want to change the mode.
    if (document.body.classList.contains('demo')) {
        simulation.textContent = 'Start simulation';
    } else {
        simulation.textContent = 'Connect sensor';
    }
});

// Context menu
const context_options = document.querySelectorAll('.context_option'); 
const arrow = document.getElementById('context_arrow'); //busca el triangulo

//Función que mueve el triángulo: Recibe el nivel y cambia el top 
function moveArrow(level) {
    arrow.style.top = (level * 11.25) + 'rem';
}

context_options.forEach(option => {
    option.addEventListener('click', () => {
        // Lógica para manejar la selección de opciones del contexto
        const level = option.dataset.level;
        moveArrow(level);
    });
});

// Arrastrar el triángulo
//variable que indica si se está arrastrando el triángulo
const pole = document.querySelector('.context_pole');
let dragging = false;   // ¿se está arrastrando?

// Distancia entre un nivel y el siguiente, en píxeles, mide un tramo
function stepSize() {
    return (pole.clientHeight - arrow.offsetHeight) / 2; //Para dividir la barra en 3 partes
}

// Presionar para empezar el arrastre
arrow.addEventListener('pointerdown', (event) => {
    dragging = true;
    arrow.classList.add('dragging');
    arrow.setPointerCapture(event.pointerId);   // sigue al puntero aunque se salga del triángulo
});

// Mover: el triángulo sigue al puntero
arrow.addEventListener('pointermove', (event) => {
    if (!dragging) return;

    const poleTop = pole.getBoundingClientRect().top;
    let y = event.clientY - poleTop - arrow.offsetHeight / 2;
    y = Math.max(0, Math.min(y, stepSize() * 2));   // que no se salga de la barra
    arrow.style.top = y + 'px';
});

// Soltar: va al nivel más cercano
function stopDragging() {
    if (!dragging) return;

    dragging = false;
    const level = Math.round(arrow.offsetTop / stepSize());
    arrow.classList.remove('dragging');
    moveArrow(level);
}

arrow.addEventListener('pointerup', stopDragging);
arrow.addEventListener('pointercancel', stopDragging);   // el sistema interrumpió el arrastre

//Para el sonido
const audio = new AudioContext();   // el sistema de audio, uno solo para toda la app
const soundButton = document.getElementById('sound_button');
const soundIcon = document.getElementById('sound_icon');
//Función para cambiar el icono del botón de sonido
soundButton.addEventListener('click', () => {            // escuchar
    document.body.classList.toggle('sound_on');   // cambiar
    if (document.body.classList.contains('sound_on')) {
        soundIcon.src = 'img/icon_audio.png';
        soundIcon.alt = 'Sound on';
        audio.resume();   // despierta el audio del navegador (necesita un clic)
    } else {
        soundIcon.src = 'img/icon_non_audio.png';
        soundIcon.alt = 'Sound off';
    }
});

// pip

function playPip() {
    const now = audio.currentTime;

    const osc = audio.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 2000;

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + 0.08);
}

//Para el sonido: Pum

function playPum() {
    const now = audio.currentTime; //El reloj del audio en segundos

    const osc = audio.createOscillator(); //Generador de la onda
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);   // empieza en 300 Hz, para que se oiga en parlantes pequeños
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);   // baja a 100 Hz en 0.1 s: el golpe

    const gain = audio.createGain(); //Para controlar el volumen de la onda
    gain.gain.setValueAtTime(0.8, now);   // más fuerte que el pip: los graves se oyen menos
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25); //Para que decaiga exponencialmente

    osc.connect(gain);
    gain.connect(audio.destination); //Conecta los pequeños m+odulos

    osc.start(now);
    osc.stop(now + 0.25);
}

//Conectar los botones bip y Pum a las funciones de sonido
// Botones BIP y PUM
const bipButton = document.getElementById('audio_button1');
const pumButton = document.getElementById('audio_button2');

// Guardar el sonido elegido y marcar el botón correspondiente
let beatSound = 'bip';   // el sonido elegido

bipButton.addEventListener('click', () => {
    beatSound = 'bip';                     // 1. guardar
    playPip();                             // 2. sonar
    bipButton.classList.add('selected');   // 3. marcar este...
    pumButton.classList.remove('selected');     //    ...y desmarcar el otro
});

pumButton.addEventListener('click', () => {
    beatSound = 'pum';                     
    playPum();                             
    pumButton.classList.add('selected');   
    bipButton.classList.remove('selected');     
});

//La señal simulada

//Animación del corazón
const heart = document.getElementById('mascot');
//Para recordar la posición
let isDown = false;       // ¿está agachada?
let eyesClosed = false;   // ¿tiene los ojos cerrados?

//Dibujar la animación
function drawHeart() {
    if (isDown && eyesClosed) {
        heart.src = 'img/heart_normal_down_closed.png';
    } else if (isDown) {
        heart.src = 'img/heart_normal_down_open.png';
    } else if (eyesClosed) {
        heart.src = 'img/heart_normal_closed_eyes.png';
    } else {
        heart.src = 'img/heart_normal.png';
    }
}

//Función para que el corazón se agache 
function toggleCrouch() {
    isDown = !isDown;   // si era false pasa a true, y al revés
    drawHeart();
}

setInterval(toggleCrouch, 1000);

//Función para que el corazón cierre los ojos
function closeEyes() {
    eyesClosed = true;
    drawHeart();
    setTimeout(openEyes, 150);    // cerrados muy poquito
}

function openEyes() {
    eyesClosed = false;
    drawHeart();
    setTimeout(closeEyes, 3000);  // abiertos un buen rato
}

openEyes();