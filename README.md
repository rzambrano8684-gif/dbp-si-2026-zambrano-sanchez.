# Proyectos DBP

**Asignatura:** Desarrollo Basado en Plataformas  
**Paralelo:** B  
**Docente:** Ing. Tatiana Zambrano, Ph.D

## Integrantes

| Integrante | Usuario de GitHub |
| --- | --- |
| Rommel Moises Zambrano Lucas | [rzambrano8684-gif](https://github.com/rzambrano8684-gif) |
| Angel Adrian Sanchez Salvatierra | [asanchez8980-del](https://github.com/asanchez8980-del) |

## Estructura del repositorio

```
dbp-si-2026-zambrano-sanchez/
├── README.md
├── .gitignore
├── zambrano/
│   ├── clase10-mi-primer-backend/
│   └── clase11-api-productos/
└── sanchez/
    ├── clase10-mi-primer-backend/
    └── clase11-api-productos/
```

## Proyectos

### clase10-mi-primer-backend
Primer servidor con Node.js y Express. Expone la ruta `GET /mensaje`, que responde un JSON con un saludo desde el servidor.

### clase11-api-productos
API REST de un catálogo de productos con Node.js y Express, y una página web que la consume con `fetch`.

- `GET /productos` lista todos los productos y `GET /productos/:id` consulta uno por id (responde 404 si no existe).
- `POST /productos` crea un producto (201) y valida los datos (400).
- `PUT /productos/:id` actualiza un producto y `DELETE /productos/:id` lo elimina.
- `GET /buscar?nombre=mouse` busca productos por nombre con `req.query`.
- Cada producto tiene `nombre`, `precio` y `categoria`; el precio se valida (no puede ser negativo ni texto).
- La página web permite agregar, buscar y eliminar productos.

Los datos se guardan en un arreglo en memoria, por lo que se reinician al detener el servidor.

## Cómo ejecutar los proyectos

Requisito: tener [Node.js](https://nodejs.org) instalado (`node --version`).

1. Clonar el repositorio y entrar a la carpeta de un proyecto, por ejemplo:
   ```
   cd zambrano/clase11-api-productos
   ```
2. Instalar las dependencias:
   ```
   npm install
   ```
3. Ejecutar el servidor:
   ```
   node server.js
   ```
4. Abrir en el navegador:
   - `clase10-mi-primer-backend`: http://localhost:3000/mensaje
   - `clase11-api-productos`: http://localhost:3000

Para detener el servidor se usa `Ctrl + C`. Los dos proyectos usan el puerto 3000, así que se ejecuta uno a la vez.
