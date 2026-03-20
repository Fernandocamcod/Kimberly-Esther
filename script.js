const banco = {
    facil: [
        { q: "¿Cuál es el planeta más cercano al Sol?", a: ["Venus", "Mercurio", "Marte", "Tierra"], c: 1, t: 20 },
        { q: "¿Símbolo químico del Oro?", a: ["Ag", "Fe", "Au", "Cu"], c: 2, t: 20 }
    ],
    medio: [
        { q: "¿Fórmula química del agua?", a: ["CO2", "HO2", "H2O", "O2"], c: 2, t: 15 },
        { q: "¿En qué continente está Egipto?", a: ["Asia", "África", "Europa", "Oceanía"], c: 1, t: 15 }
    ],
    dificil: [
        { q: "¿Número atómico del Oxígeno?", a: ["6", "7", "8", "9"], c: 2, t: 10 },
        { q: "¿Galaxia vecina a la Vía Láctea?", a: ["Andrómeda", "Sombrero", "Triángulo", "Boreal"], c: 0, t: 10 }
    ]
};

let actual = [];
let index = 0;
let lives = 3;
let score = 0;
let time;
let timer;

function registrar() {
    let name = document.getElementById('p-name').value;
    if(!name) return alert("Ingresa tu nombre");
    document.getElementById('user-greet').innerText = "¡BIENVENIDO, " + name.toUpperCase() + "!";
    cambiarPantalla('scr-diff');
}

function cambiarPantalla(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function iniciarJuego(nivel) {
    actual = [...banco[nivel]].sort(() => Math.random() - 0.5);
    index = 0; lives = 3; score = 0;
    cambiarPantalla('scr-quiz');
    cargarPregunta();
}

function cargarPregunta() {
    if(index >= actual.length) { index = 0; actual.sort(() => Math.random() - 0.5); }
    
    clearInterval(timer);
    const p = actual[index];
    time = p.t;
    
    document.getElementById('question-txt').innerText = p.q;
    document.getElementById('score-val').innerText = score;
    document.getElementById('lives-ui').innerText = "❤️".repeat(lives);
    document.getElementById('timer-ui').innerText = `⏳ ${time}s`;
    
    const container = document.getElementById('options-grid');
    container.innerHTML = '';
    
    p.a.forEach((opt, i) => {
        const b = document.createElement('div');
        b.className = 'btn-opt';
        b.innerHTML = `<strong>${String.fromCharCode(65+i)}:</strong> ${opt}`;
        b.onclick = () => {
            if(i === p.c) { score += 100; index++; cargarPregunta(); }
            else { fallar(); }
        };
        container.appendChild(b);
    });

    timer = setInterval(() => {
        time--;
        document.getElementById('timer-ui').innerText = `⏳ ${time}s`;
        if(time <= 0) fallar();
    }, 1000);
}

function fallar() {
    lives--;
    if(lives <= 0) { 
        clearInterval(timer);
        cambiarPantalla('scr-rec'); 
        crearMinijuego(); 
    } else { 
        index++; 
        cargarPregunta(); 
    }
}

function crearMinijuego() {
    const g = document.getElementById('grid-repair');
    g.innerHTML = '';
    const target = Math.floor(Math.random() * 9);
    for(let i=0; i<9; i++) {
        const box = document.createElement('div');
        box.className = 'box-repair';
        box.style.backgroundColor = (i === target) ? '#00f3ff' : '#0077ff';
        box.onclick = () => {
            if(i === target) { lives = 3; cambiarPantalla('scr-quiz'); cargarPregunta(); }
        };
        g.appendChild(box);
    }
}