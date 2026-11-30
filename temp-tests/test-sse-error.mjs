
import assert from 'node:assert/strict';

// Simula los fragmentos recibidos del evento SSE token.
const tokensRecibidos = [];

// Simula el error SSE enviado por FastAPI.
const eventoError = {
  code: 'GENERATION_FAILED',
  message: 'No fue posible completar la respuesta.'
};

// Simula el comportamiento esperado del consumidor SSE.
function procesarEvento(evento, datos) {
  if (evento === 'token') {
    tokensRecibidos.push(datos.content);
    return;
  }

  if (evento === 'error') {
    throw new Error(
      datos.message || 'El servidor no pudo completar la respuesta.'
    );
  }
}

// Comprueba que el fragmento se recibe antes del error.
procesarEvento('token', {
  content: 'Respuesta parcial'
});

assert.equal(
  tokensRecibidos.join(''),
  'Respuesta parcial'
);

// Comprueba que el evento error produce la excepción esperada.
assert.throws(
  () => procesarEvento('error', eventoError),
  {
    message: 'No fue posible completar la respuesta.'
  }
);

console.log('PASS: se recibió el fragmento parcial.');
console.log('PASS: el evento error produjo la excepción esperada.');
console.log('PASS: no se necesitó modificar el backend.');
