// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// 1. Variables
let estudiantes = ["Ana", "Carlos", "María", "José", "Laura"]; // Lista de estudiantes
let notaMinima = 3.0; // 


function evaluarEstudiante(nombre, nota) {
    if (nota >= notaMinima) {
        return `${nombre} aprobó con nota ${nota}`;
    } else {
        return `${nombre} reprobó con nota ${nota}`;
    }
}

let notas = [4.5, 2.8, 3.9, 2.5, 5.0];

// 4. Uso de bucles para recorrer listas
for (let i = 0; i < estudiantes.length; i++) {
    let resultado = evaluarEstudiante(estudiantes[i], notas[i]);
    console.log(resultado);
}

// 5. Ejemplo de agregar un nuevo estudiante dinámicamente
estudiantes.push("Andrés");
notas.push(3.2);


console.log(evaluarEstudiante(estudiantes[5], notas[5]));
let amigos = [];

// Función para añadir amigos
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre !== "") {
        amigos.push(nombre);

        // Mostrar en la lista
        let li = document.createElement("li");
        li.textContent = nombre;
        document.getElementById("listaAmigos").appendChild(li);

        input.value = ""; // limpiar campo
    }
}

//  Activar Enter para añadir amigo
document.getElementById("amigo").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Evita que se recargue la página
        agregarAmigo(); // Llama a la misma función que el botón
    }
});

// Función para sortear un amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Debes añadir al menos un amigo antes de sortear.");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let elegido = amigos[indice];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li> Tu amigo secreto es: <strong>${elegido}</strong></li>`;
}
