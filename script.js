const consultar = document.getElementById("consultar");
const limpiar = document.getElementById("limpiar");
const tabla = document.getElementById("datos");
const mensaje = document.getElementById("mensaje");

consultar.onclick = async function () {
    tabla.textContent = "";
    mensaje.textContent = "Consultando productos...";
    consultar.disabled = limpiar.disabled = true;

    try {
        const respuesta = await fetch("https://dummyjson.com/products?limit=5");
        if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);

        const datos = await respuesta.json();
        for (const producto of datos.products) {
            const fila = tabla.insertRow();
            fila.insertCell().textContent = producto.title;
            fila.insertCell().textContent = producto.category;
            fila.insertCell().textContent = "$" + producto.price.toFixed(2);
        }
        mensaje.textContent = "";
    } catch (error) {
        mensaje.textContent = "No se pudieron consultar los productos. Inténtalo de nuevo o más tarde";
    }
    consultar.disabled = limpiar.disabled = false;
};

limpiar.onclick = function () {
    tabla.textContent = "";
    mensaje.textContent = "";
};
