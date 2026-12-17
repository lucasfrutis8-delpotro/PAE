
// Buscar los elementos del HTML

let boton = document.getElementById("calcular");
let inputLibros = document.getElementById("libros");

// Agregar un evento al boton

boton.addEventListener("click", function() {

    // Obtener el valor ingresado

    let valor = inputLibros.value;

    // Validar que no este vacio

    if (valor === "") {
        alert("Ingresa una cantidad válida.");
        return;
    }

    // Convertir el valor a numero

    let libros = Number(valor);

    // Validar el dato ingresado

    if (!Number.isInteger(libros) || libros < 0) {
        alert("Ingresa una cantidad válida.");
    }

    else if (libros > 5) {
        alert("¡Excelente! Tienes un gran hábito de lectura");
    }

    else if (libros >= 1 && libros <= 5) {
        alert("¡Muy bien! Sigue disfrutando de la lectura");
    }

    else if (libros === 0) {
        alert("¡Anímate a comenzar un nuevo libro!");
    }

});
