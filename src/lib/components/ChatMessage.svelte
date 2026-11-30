
<script lang="ts">
  // Importa el tipo que define la estructura de un mensaje.
  import type { ChatMessage as ChatMessageType } from '../types/chat';

  // Recibe el mensaje que este componente debe mostrar.
  export let message: ChatMessageType;
</script>

<!-- Contenedor principal de un mensaje individual. -->
<div
  class="message-row"
  class:user={message.role === 'user'}
  class:assistant={message.role === 'assistant'}
>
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
    background-color: var(--chat-assistant-bubble);
    color: var(--chat-assistant-text);
    border-bottom-left-radius: 4px;
  }

  /* Conserva los saltos de línea del contenido. */
  .message-bubble p {
    margin: 0;
    line-height: 1.5;
    white-space: pre-wrap;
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
