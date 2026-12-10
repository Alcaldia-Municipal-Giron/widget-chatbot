<script lang="ts">
  // Permite comunicar eventos al componente padre.
  import { createEventDispatcher } from 'svelte';
  import AssistantAvatar from './AssistantAvatar.svelte';

  // Define los eventos que puede emitir este componente.
  const dispatch = createEventDispatcher<{
    minimize: void;
    toggleTheme: void;
  }>();

  // Permite personalizar el título desde el componente padre.
  export let title = 'Asistente virtual';
  export let imageUrl = '';
  export let isDark = false;
</script>

<!-- Cabecera principal del widget. -->
<header class="chat-header">
  <!-- Información e identidad del asistente. -->
  <div class="assistant-info">
    <!-- Icono visual del asistente. -->
    <div class="assistant-avatar" aria-hidden="true">
      <AssistantAvatar {imageUrl} />
    </div>

    <!-- Título y descripción del asistente. -->
    <div class="assistant-details">
      <h2>{title}</h2>
      <p>Asistente con IA</p>
    </div>
  </div>

  <!-- Botón que solicita minimizar el widget. -->
  <div class="header-actions">
  <button
    type="button"
    class="theme-button"
    aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
    title={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
    on:click={() => dispatch('toggleTheme')}
  >
    {#if isDark}
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
    {:else}
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/></svg>
    {/if}
  </button>
  <button
    type="button"
    class="minimize-button"
    aria-label="Minimizar chat"
    title="Minimizar chat"
    on:click={() => dispatch('minimize')}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
    </svg>
  </button>
  </div>
</header>

<style>
  /* Organiza horizontalmente la información y el botón. */
  .chat-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    border-bottom: 3px solid transparent;
    border-image: linear-gradient(90deg, var(--chat-green) 0 54%, var(--chat-gold) 54% 76%, var(--chat-yellow) 76% 91%, var(--chat-wine) 91%) 1;
    background-color: var(--chat-header);
    color: var(--chat-primary-text);
  }

  /* Agrupa el avatar y los textos del asistente. */
  .assistant-info {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  /* Da forma al contenedor del icono. */
  .assistant-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    overflow: hidden;
    background-color: var(--chat-avatar);
    border: 1px solid var(--chat-gold);
    color: var(--chat-yellow);
  }

  /* Organiza el título y la descripción. */
  .assistant-details {
    min-width: 0;
  }

  .assistant-details h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }

  .assistant-details p {
    margin: 3px 0 0;
    font-size: 12px;
    opacity: 0.85;
  }

  /* Estiliza el botón de minimizar. */
  .header-actions { display: flex; align-items: center; gap: 2px; }

  .minimize-button, .theme-button {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  .minimize-button:hover, .theme-button:hover {
    background-color: var(--chat-header-hover);
  }

  .minimize-button:focus-visible, .theme-button:focus-visible {
    outline: 2px solid var(--chat-focus);
    outline-offset: 2px;
  }
</style>
