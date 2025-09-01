// ================= CONTADOR =================
const fechaInicio = new Date("2019-09-27T02:45:00");

function actualizarContador() {
    const ahora = new Date();
    let diff = ahora - fechaInicio;

    let segundos = Math.floor(diff / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    let años = Math.floor(dias / 365);
    let meses = Math.floor((dias % 365) / 30);
    dias = dias % 30;
    horas = horas % 24;
    minutos = minutos % 60;
    segundos = segundos % 60;

    document.getElementById("años").textContent = años;
    document.getElementById("meses").textContent = meses;
    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

setInterval(actualizarContador, 1000);
actualizarContador();

// ================= ESTRELLAS =================
const canvas = document.getElementById("estrellas");
const ctx = canvas.getContext("2d");

let estrellas = [];
let cantidad = 150;

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

function crearEstrellas() {
    estrellas = [];
    for (let i = 0; i < cantidad; i++) {
        estrellas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radio: Math.random() * 1.5,
            brillo: Math.random(),
            velocidad: 0.02 + Math.random() * 0.02,
        });
    }
}

function dibujarEstrellas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    estrellas.forEach((e) => {
        e.brillo += e.velocidad;
        let alpha = (Math.sin(e.brillo) + 1) / 2;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(dibujarEstrellas);
}

crearEstrellas();
dibujarEstrellas();