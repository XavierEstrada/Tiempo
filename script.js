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
