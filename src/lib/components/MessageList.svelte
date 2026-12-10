<script lang="ts">
  // Importa el tipo que define la estructura de los mensajes.
  import type { ChatMessage as ChatMessageType } from '../types/chat';

  // Importa el componente que representa cada mensaje.
  import ChatMessage from './ChatMessage.svelte';
  import AssistantAvatar from './AssistantAvatar.svelte';

  // Recibe la colección de mensajes de la conversación.
  export let messages: ChatMessageType[] = [];
  export let disabled = false;
  export let title = 'Asistente virtual';
  export let imageUrl = '';
</script>

<!-- Contenedor desplazable de los mensajes. -->
<div class="message-list" aria-label="Mensajes de la conversación">
  {#if messages.length > 0}
    {#each messages as message (message.id)}
      <ChatMessage {message} {imageUrl} disabled={disabled || message.id !== messages[messages.length - 1]?.id} on:select />
    {/each}
  {:else}
    <!-- Mensaje inicial cuando no hay conversación. -->
    <div class="empty-state">
      <div class="welcome-mark" aria-hidden="true">
        <AssistantAvatar {imageUrl} />
      </div>
      <p class="welcome-title">{title}</p>
      <p>Escribe tu pregunta y te orientaremos.</p>
    </div>
  {/if}
</div>

<style>
  /* Organiza el historial y habilita su desplazamiento independiente. */
  .message-list {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 16px;
    gap: 4px;
    background-color: var(--chat-background);
  }

  /* Personaliza la barra de desplazamiento en navegadores compatibles. */
  .message-list::-webkit-scrollbar {
    width: 6px;
  }

  .message-list::-webkit-scrollbar-thumb {
    background-color: var(--chat-scrollbar);
    border-radius: 10px;
  }

  /* Centra el mensaje de bienvenida. */
  .empty-state {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: var(--chat-text-muted);
    text-align: center;
  }

  .empty-state p {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
  }

  .empty-state .welcome-title { color: var(--chat-text); font-size: 15px; font-weight: 700; margin-bottom: 4px; }
  .welcome-mark { display: flex; align-items: center; justify-content: center; width: 64px; height: 64px; margin-bottom: 15px; color: var(--chat-link); border: 1px solid var(--chat-border); border-radius: 50%; overflow: hidden; background: var(--chat-surface); }
</style>
