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
