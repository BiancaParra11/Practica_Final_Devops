
const http = require('http');

// Funcion para crear nuestro servidor web
function createServer() {
    const server = http.createServer((req, res) => {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Práctica Final DevOps</title>

                <style>
                    body {
                        margin: 0;
                        height: 100vh;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-family: Arial, sans-serif;
                        background: #101d38;
                        color: white;
                    }

                    .container {
                        text-align: center;
                        background: #1b2d50;
                        padding: 40px;
                        border-radius: 15px;
                        max-width: 550px;
                        margin: 20px;
                    }

                    h1 {
                        font-size: 40px;
                        margin-bottom: 15px;
                    }

                    h2 {
                        color: #93c5fd;
                        font-size: 23px;
                    }

                    p {
                        font-size: 17px;
                        line-height: 1.6;
                    }
                </style>
            </head>

            <body>
                <div class="container">
                    <h1>¡Hola Mundo! ♥ </h1>

                    <h2>Práctica Final de DevOps</h2>

                    <p>
                        DevOps CI/CD permite automatizar la integración,
                        las pruebas y el despliegue de aplicaciones,
                        facilitando la entrega continua de software.
                    </p>
                </div>
            </body>
            </html>
        `);
    });

    return server;
}

// Ejecutar el servidor
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    const server = createServer();

    server.listen(PORT, '0.0.0.0', () => {
        console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    });
}

// Exportar el servidor para las pruebas unitarias
module.exports = { createServer };
