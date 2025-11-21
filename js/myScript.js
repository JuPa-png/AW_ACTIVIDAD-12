let saldo = Number(localStorage.getItem("saldo")) || 0;
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

const saldoHTML = document.getElementById("saldo");
const movimientosHTML = document.getElementById("movimientos");

actualizarPantalla();


document.getElementById("btnGuardar").addEventListener("click", () => {
  let cantidad = Number(document.getElementById("agregar").value);

  if (cantidad <= 0) {
    alert("Ingresa una cantidad válida.");
    return;
  }

  saldo += cantidad;

  movimientos.push("Ahorro: +" + cantidad);

  guardarDatos();
  actualizarPantalla();

  document.getElementById("agregar").value = "";
});


document.getElementById("btnRetirar").addEventListener("click", () => {
  let cantidad = Number(document.getElementById("retirar").value);

  if (cantidad <= 0) {
    alert("Ingresa una cantidad válida.");
    return;
  }

  if (cantidad > saldo) {
    alert("No hay suficiente dinero.");
    return;
  }

  saldo -= cantidad;

  movimientos.push("Retiro: -" + cantidad);

  guardarDatos();
  actualizarPantalla();

  document.getElementById("retirar").value = "";
});

function guardarDatos() {
  localStorage.setItem("saldo", saldo);
  localStorage.setItem("movimientos", JSON.stringify(movimientos));
}

function actualizarPantalla() {
  saldoHTML.textContent = "$" + saldo;

  movimientosHTML.innerHTML = "";
  movimientos.forEach(m => {
    movimientosHTML.innerHTML += m + "<br>";
  });
}
