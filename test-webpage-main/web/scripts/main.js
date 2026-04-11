const miTitulo = document.querySelector("h1");
let botonCambiarNombre = document.querySelector("button")
function establecerNombreUsuario() {
    let miNombre = prompt("nombre:");
    localStorage.setItem("nombre", miNombre)
    miTitulo.textContent = "Hola, " + miNombre;
}
if (!localStorage.getItem("nombre")) {
    establecerNombreUsuario()
} else {
    let nombreAlmacenado = localStorage.getItem("nombre");
    miTitulo.textContent = "Hola, " + nombreAlmacenado;
}
botonCambiarNombre.onclick = function () {
    establecerNombreUsuario();
};