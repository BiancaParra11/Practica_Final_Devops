
const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../app');

test('La aplicacion debe responder correctamente', async () => {

    // Crear nuestro servidor
    const server = createServer();

    // Iniciar el servidor en un puerto disponible
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });

    try {
        // Obtener el puerto asignado
        const port = server.address().port;

        // Realizar una solicitud a la aplicacion
        const response = await fetch(`http://127.0.0.1:${port}`);

        // Comprobar el codigo de respuesta
        assert.strictEqual(response.status, 200);

        // Comprobar el formato de caracteres
        assert.match(
            response.headers.get('content-type'),
            /charset=utf-8/
        );

        // Obtener el contenido de la pagina
        const html = await response.text();

        // Comprobar que aparece el mensaje
        assert.match(html, /¡Hola Mundo!/);

        // Comprobar que acepta caracteres especiales
        assert.match(html, /á, é, í, ó, ú y ñ/);

    } finally {
        // Cerrar el servidor al finalizar la prueba
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});
