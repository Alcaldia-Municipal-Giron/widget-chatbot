
<script lang="ts">
  // Importa el tipo que define la estructura de un mensaje.
  import type { ChatMessage as ChatMessageType } from '../types/chat';
  import { createEventDispatcher } from 'svelte';
  import { marked } from 'marked';
  import DOMPurify from 'dompurify';
  import AssistantAvatar from './AssistantAvatar.svelte';

  const dispatch = createEventDispatcher<{ select: string }>();

  // Recibe el mensaje que este componente debe mostrar.
  export let message: ChatMessageType;
  export let disabled = false;
  export let imageUrl = '';

  // El texto del servidor no es HTML confiable: se limpia antes de mostrarlo.
  $: formattedContent = message.role === 'assistant' && !message.sourceOptions
    ? DOMPurify.sanitize(marked.parse(message.content, { async: false, breaks: true }), {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'del', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td'],
        ALLOWED_ATTR: ['href', 'title', 'start']
      })
    : '';
</script>

<!-- Contenedor principal de un mensaje individual. -->
<div
  class="message-row"
  class:user={message.role === 'user'}
  class:assistant={message.role === 'assistant'}
>
  {#if message.role === 'assistant'}
    <div class="message-avatar" aria-hidden="true">
      <AssistantAvatar {imageUrl} />
    </div>
  {/if}
  <!-- Burbuja que contiene el texto o indicador de espera. -->
  <div class="message-bubble">
    {#if message.role === 'assistant' && !message.content}
      <!-- Muestra la animación mientras llega el primer fragmento. -->
      <div
        class="typing-indicator"
        role="status"
        aria-label="El asistente está escribiendo"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    {:else if message.sourceOptions}
      <p>Encontré información relacionada en:</p>
      <div class="source-options" aria-label="Selecciona una plataforma o documento">
        {#each message.sourceOptions.options as option}
          <button type="button" {disabled} on:click={() => dispatch('select', option)}>{option}</button>
        {/each}
      </div>
      {#if message.sourceOptions.hasMore}<p>Y otros documentos.</p>{/if}
      <p>¿A cuál plataforma o documento te refieres?</p>
    {:else if message.role === 'assistant'}
      <div class="formatted-message">{@html formattedContent}</div>
    {:else}
      <!-- Muestra el contenido del mensaje. -->
      <p>{message.content}</p>
    {/if}
  </div>
</div>

<style>
  /* Distribuye cada mensaje dentro del historial. */
  .message-row {
    display: flex;
    width: 100%;
    margin-bottom: 12px;
  }

  /* Los mensajes del usuario se alinean a la derecha. */
  .message-row.user {
    justify-content: flex-end;
  }

  /* Los mensajes del asistente se alinean a la izquierda. */
  .message-row.assistant {
    justify-content: flex-start;
    align-items: flex-end;
  }

  .message-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    margin-right: 8px;
    overflow: hidden;
    border: 1px solid var(--chat-border);
    border-radius: 50%;
    color: var(--chat-link);
    background-color: var(--chat-surface);
  }

  /* Estilo común de las burbujas. */
  .message-bubble {
    max-width: 85%;
    min-width: 48px;
    padding: 10px 14px;
    border-radius: 14px;
    overflow-wrap: anywhere;
  }

  /* Colores para los mensajes del usuario. */
  .user .message-bubble {
    background-color: var(--chat-user-bubble);
    color: var(--chat-user-text);
    border-bottom-right-radius: 4px;
  }

  /* Colores para los mensajes del asistente. */
  .assistant .message-bubble {
    max-width: min(85%, calc(100% - 44px));
    background-color: var(--chat-assistant-bubble);
    color: var(--chat-assistant-text);
    border-bottom-left-radius: 4px;
    border: 1px solid var(--chat-border);
  }

  /* Conserva los saltos de línea del contenido. */
  .message-bubble p {
    margin: 0;
    line-height: 1.5;
    white-space: pre-wrap;
  }

  .formatted-message :global(p),
  .formatted-message :global(ul),
  .formatted-message :global(ol),
  .formatted-message :global(blockquote),
  .formatted-message :global(pre),
  .formatted-message :global(table) {
    margin: 0 0 0.75em;
  }

  .formatted-message :global(:last-child) {
    margin-bottom: 0;
  }

  .formatted-message :global(p) {
    line-height: 1.5;
  }

  .formatted-message :global(ul),
  .formatted-message :global(ol) {
    padding-left: 1.5em;
  }

  .formatted-message :global(li + li) {
    margin-top: 0.35em;
  }

  .formatted-message :global(pre) {
    max-width: 100%;
    overflow-x: auto;
    padding: 8px;
    border-radius: 6px;
    background: var(--chat-surface);
  }

  .formatted-message :global(a) {
    color: var(--chat-link);
    overflow-wrap: anywhere;
  }

  .formatted-message :global(blockquote) {
    padding-left: 10px;
    border-left: 3px solid var(--chat-border);
  }

  .source-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 10px 0;
  }

  .source-options button {
    max-width: 100%;
    padding: 7px 12px;
    border: 1px solid var(--chat-link);
    border-radius: 10px;
    color: var(--chat-link);
    background: var(--chat-surface);
    overflow-wrap: anywhere;
    text-align: left;
    cursor: pointer;
  }

  .source-options button:hover:not(:disabled) {
    color: var(--chat-primary-text);
    background: var(--chat-primary);
  }

  .source-options button:focus-visible {
    outline: 2px solid var(--chat-focus);
    outline-offset: 2px;
  }

  .source-options button:disabled {
    opacity: 0.6;
    cursor: default;
  }

  /* Distribuye los tres puntos dentro de la burbuja. */
  .typing-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 20px;
  }

  /* Define la apariencia y animación de cada punto. */
  .typing-indicator span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: var(--chat-text-muted);
    animation: typing 1.2s infinite ease-in-out;
  }

  /* Retrasa cada punto para crear el efecto progresivo. */
  .typing-indicator span:nth-child(1) {
    animation-delay: 0s;
  }

  .typing-indicator span:nth-child(2) {
    animation-delay: 0.2s;
  }

  .typing-indicator span:nth-child(3) {
    animation-delay: 0.4s;
  }

  /* Anima los puntos para simular que el asistente está escribiendo. */
  @keyframes typing {
    0%, 60%, 100% {
      opacity: 0.3;
      transform: translateY(0);
    }

    30% {
      opacity: 1;
      transform: translateY(-4px);
    }
  }

  /* Respeta la preferencia del usuario por movimiento reducido. */
  @media (prefers-reduced-motion: reduce) {
    .typing-indicator span {
      animation: none;
      opacity: 0.7;
    }
  }
</style>
