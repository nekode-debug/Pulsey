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
