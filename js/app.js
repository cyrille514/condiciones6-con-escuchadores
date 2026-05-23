//  Escuchador para el selector de platos 
document.getElementById("plato").addEventListener("change", () => {
    const resultadoParrafo = document.getElementById("parrafoResultado");
    resultadoParrafo.innerText = "";
    resultadoParrafo.className = "hidden"; 
});

// Escuchadores para los Checkboxes 
document.getElementById("vegano").addEventListener("change", () => {
    const resultadoParrafo = document.getElementById("parrafoResultado");
    resultadoParrafo.innerText = "";
    resultadoParrafo.className = "hidden";
});

document.getElementById("gluten").addEventListener("change", () => {
    const resultadoParrafo = document.getElementById("parrafoResultado");
    resultadoParrafo.innerText = "";
    resultadoParrafo.className = "hidden";
});

document.getElementById("lactosa").addEventListener("change", () => {
    const resultadoParrafo = document.getElementById("parrafoResultado");
    resultadoParrafo.innerText = "";
    resultadoParrafo.className = "hidden";
});

// Escuchador maestro para el envío del formulario (Evento submit)
document.getElementById("formRestaurante").addEventListener("submit", (evento) => {
    // Frenar el reinicio automático de la página web
    evento.preventDefault();

    // Captura directa de los elementos del DOM
    const platoSelect = document.getElementById("plato");
    const resultadoParrafo = document.getElementById("parrafoResultado");

    // Capturar si están marcados de forma directa (true o false)
    const esVegano = document.getElementById("vegano").checked;
    const tieneGluten = document.getElementById("gluten").checked;
    const tieneLactosa = document.getElementById("lactosa").checked;
    
    const plato = platoSelect.value;

    let mensaje = "";
    let clasesEstilo = "";

    // LÓGICA DIRECTA: Bloque condicional integrado dentro del escuchador
    if (tieneGluten && plato === "pasta") {
        mensaje = "Perfecto pedido correcto!";
        clasesEstilo = "mt-6 p-4 rounded-lg text-center font-semibold bg-gray-300 text-green-600 border border-red-200 block";
    } else if (tieneLactosa && plato === "risotto") {
        mensaje = "Perfecto pedido correcto!.";
        clasesEstilo = "mt-6 p-4 rounded-lg text-center font-semibold bg-gray-300 text-green-600 border border-red-200 block";
    } else if (esVegano && (plato === "carne" || plato === "risotto")) {
        mensaje = "Usted no puede comer este plato";
        clasesEstilo = "mt-6 p-4 rounded-lg text-center font-semibold bg-gray-300 text-red-800 border border-red-200 block";
    } else {
        mensaje = "Lo siento! pedido incorrecto";
        clasesEstilo = "mt-6 p-4 rounded-lg text-center font-semibold bg-gray-300 text-red-600 border border-emerald-200 block";
    }

    resultadoParrafo.innerText = mensaje;
    resultadoParrafo.className = clasesEstilo;
});
