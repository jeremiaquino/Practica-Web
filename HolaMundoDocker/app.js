
const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
        <html>
            <head>
                <title>Hola Mundo</title>
            </head>
            <body>
                <h1>¡Hola Mundo!</h1>
                <p>Mi primera aplicación web con Docker.</p>
                <p>Desplegada automáticamente con GitHub Actions.</p>
                <p>Jeremi Aquino - 20251182</p>
            </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

servidor.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});
