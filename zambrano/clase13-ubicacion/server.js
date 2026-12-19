const express = require('express');
const app = express();
const PORT = 3000;

// Sirve los archivos de la carpeta public (index.html, estilos.css, app.js)
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
