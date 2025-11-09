

const http = require('http');
const palabras = ['manzana', 'banana', 'cereza', 'durazno', 'uva','mango', 'piña', 'kiwi', 'fresa', 'naranja', 'limón', 'coco', 'papaya', 'melón', 'sandía', 'arándano', 'frambuesa', 'ciruela', 'pera', 'granada', 'mandarina'];

function generarContraseña(longitud) {
    let contraseña = '';
    for (let i = 0; i < longitud; i++) {
        const palabraAleatoria = palabras[Math.floor(Math.random() * palabras.length)];
        contraseña += palabraAleatoria;
    }
    return contraseña;
}
const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const longitud = parseInt(url.searchParams.get('longitud')) || 3;
    const contraseñaGenerada = generarContraseña(longitud);
    res.writeHead(200, { 'Content-Type': 'text/plain;charset=utf-8'});
    res.end(contraseñaGenerada);

});
server.listen(3000, () => {

    console.log('Servidor escuchando en el puerto 3000');
});
    
