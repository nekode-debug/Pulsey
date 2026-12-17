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
