import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { parseSourceOptions } from '../src/lib/services/sourceOptions.ts';

test('extrae las etiquetas de la pregunta de plataformas', () => {
  assert.deepEqual(
    parseSourceOptions('Encontré información relacionada en: Plataforma de GAIA, Plataforma de Kronos, Plataforma de Randomix. ¿A cuál plataforma o documento te refieres?'),
    { options: ['Plataforma de GAIA', 'Plataforma de Kronos', 'Plataforma de Randomix'], hasMore: false }
  );
});

test('conserva el aviso de fuentes adicionales sin convertirlo en opción', () => {
  assert.deepEqual(
    parseSourceOptions('Encontré información relacionada en: Uno, Dos y otros documentos. ¿A cuál plataforma o documento te refieres?'),
    { options: ['Uno', 'Dos'], hasMore: true }
  );
});

test('no convierte respuestas incompletas o preguntas diferentes', () => {
  assert.equal(parseSourceOptions('Encontré información relacionada en: Uno, Dos'), null);
  assert.equal(parseSourceOptions('Encontré información relacionada en: Uno. ¿Para qué tipo de usuario o cuenta necesitas la indicación?'), null);
});
