const fs = require('fs');
const zlib = require('zlib');
const readable = fs.createReadStream('datos.txt', { encoding: 'utf8' });
const writable = fs.createWriteStream('salida.txt');

readable.on('data', chunk => {
  if (!writable.write(chunk)) {
    console.log('Backpressure: pausando la lectura.');
    readable.pause();
  }
});
writable.on('drain', () => {
  console.log('Buffer drenado: reanudando la lectura.');
  readable.resume();
});
readable.on('end', () => {
  writable.end();
  console.log('Lectura de datos.txt completa.');
});
writable.on('finish', () => {
    console.log('Escritura en salida.txt completada.');
});
readable.on('error', err => console.error('Error en readable:', err));
writable.on('error', err => console.error('Error en writable:', err));
const readStream = fs.createReadStream('entrada.txt');
const writeStream = fs.createWriteStream('entrada.txt.gz');
const gzip = zlib.createGzip();
readStream.pipe(gzip).pipe(writeStream);

