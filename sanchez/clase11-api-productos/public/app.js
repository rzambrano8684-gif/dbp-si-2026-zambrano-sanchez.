const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const buscador = document.getElementById('buscador');
const mensaje = document.getElementById('mensaje');

// Muestra un aviso en la página (errores de la API o de conexión)
function mostrarMensaje(texto) {
  mensaje.textContent = texto;
  mensaje.hidden = !texto;
}

// GET: obtiene y muestra los productos (todos o filtrados con /buscar)
async function cargarProductos() {
  const texto = buscador.value.trim();
  const url = texto ? `/buscar?nombre=${encodeURIComponent(texto)}` : '/productos';
  try {
    const respuesta = await fetch(url);
    const productos = await respuesta.json();
    lista.innerHTML = '';
    productos.forEach(p => {
      const li = document.createElement('li');

      const info = document.createElement('span');
      info.textContent = `${p.id} - ${p.nombre} (${p.categoria}): $${p.precio}`;

      // Reto 4: botón Eliminar que invoca DELETE
      const boton = document.createElement('button');
      boton.textContent = 'Eliminar';
      boton.className = 'eliminar';
      boton.addEventListener('click', () => eliminarProducto(p.id));

      li.appendChild(info);
      li.appendChild(boton);
      lista.appendChild(li);
    });
    mostrarMensaje('');
  } catch (error) {
    mostrarMensaje('No se pudo conectar con el servidor. Ejecute node server.js y abra http://localhost:3000');
  }
}

// DELETE: elimina un producto
async function eliminarProducto(id) {
  try {
    const respuesta = await fetch(`/productos/${id}`, { method: 'DELETE' });
    if (!respuesta.ok) {
      const datos = await respuesta.json();
      mostrarMensaje(datos.error);
    }
    cargarProductos();
  } catch (error) {
    mostrarMensaje('No se pudo conectar con el servidor.');
  }
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const respuesta = await fetch('/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: document.getElementById('nombre').value,
        precio: document.getElementById('precio').value,
        categoria: document.getElementById('categoria').value
      })
    });
    if (!respuesta.ok) {
      const datos = await respuesta.json();
      mostrarMensaje(datos.error);
      return;
    }
    formulario.reset();
    buscador.value = '';
    cargarProductos();
  } catch (error) {
    mostrarMensaje('No se pudo conectar con el servidor. Ejecute node server.js y abra http://localhost:3000');
  }
});

// Búsqueda mientras se escribe (usa GET /buscar)
buscador.addEventListener('input', cargarProductos);

cargarProductos();
