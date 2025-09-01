const { Transform } = require('stream');
const fs = require('fs');

class UpperCaseTransform extends Transform {
  _transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
}

const transformStream = new UpperCaseTransform();
const readStream = fs.createReadStream('texto.txt');
const writeStream = fs.createWriteStream('texto_mayusculas.txt');

readStream.on('error', (err) => {
    console.error('ERROR AL LEER:', err.message);
});

writeStream.on('error', (err) => {
    console.error('ERROR AL ESCRIBIR:', err.message);
});

transformStream.on('error', (err) => {
    console.error('ERROR AL TRANSFORMAR:', err.message);
});

readStream.pipe(transformStream).pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Proceso completado: El archivo ha sido transformado exitosamente.');
});

console.log('Iniciando la transformación...');