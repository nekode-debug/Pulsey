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
