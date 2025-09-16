// Importar la librería de Express
const express = require('express');

// Crear una instancia de la aplicación de Express
const app = express();
const port = 3306; // Puedes elegir el puerto que prefieras

// Definir una ruta básica de prueba
app.get('/', (req, res) => {
  res.send('¡Hola, Mundo desde Express!');
});

// Iniciar el servidor para que escuche peticiones en el puerto definido
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});