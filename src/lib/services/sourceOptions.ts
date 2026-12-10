const PREFIX = 'Encontré información relacionada en:';
const QUESTION = '¿A cuál plataforma o documento te refieres?';
const OTHER_DOCUMENTS = ' y otros documentos';

// El backend envía las opciones como texto en esta pregunta concreta.
export function parseSourceOptions(content: string): { options: string[]; hasMore: boolean } | null {
  if (!content.startsWith(`${PREFIX} `) || !content.endsWith(`. ${QUESTION}`)) {
    return null;
  }

  let labels = content.slice(PREFIX.length + 1, -(QUESTION.length + 2));
  const hasMore = labels.endsWith(OTHER_DOCUMENTS);
  if (hasMore) labels = labels.slice(0, -OTHER_DOCUMENTS.length);

  const options = labels.split(', ').map((label) => label.trim());
  if (options.length < 2 || options.some((label) => !label)) return null;

  return { options, hasMore };
}
