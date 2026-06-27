// REQUERIMIENTO 2: Captura de elementos del DOM mediante querySelector
const precioBase = 400000;
const cantidadDOM = document.querySelector("#cantidad-valor");
const totalDOM = document.querySelector("#total-pagar");

// Variable de estado que guarda la cantidad de productos seleccionados
let cantidad = 0;

// REQUERIMIENTO 3: Función interna que calcula la lógica del total
function actualizarPantalla() {
  // Modificación del DOM utilizando innerHTML
  cantidadDOM.innerHTML = cantidad;
  
  let totalCalculado = cantidad * precioBase;
  totalDOM.innerHTML = totalCalculado;
}

// REQUERIMIENTO 1 y 4: Evento que reacciona ante el clic de suma
function incrementar() {
  cantidad++;
  actualizarPantalla();
}

// REQUERIMIENTO 1 y 4: Evento que reacciona ante el clic de resta
function decrementar() {
  // Validación opcional: Evitamos que la cantidad sea menor que cero
  if (cantidad > 0) {
    cantidad--;
    actualizarPantalla();
  }
}