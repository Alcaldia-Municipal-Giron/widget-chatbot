<script lang="ts">
  export let imageUrl = '';
  let imageFailed = false;
</script>

{#if imageUrl && !imageFailed}
  <img class="avatar-image" src={imageUrl} alt="" on:error={() => imageFailed = true} />
{:else}
  <svg class="avatar-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M9 13v2" />
    <path d="M15 13v2" />
  </svg>
{/if}

<style>
  .avatar-icon { display: block; width: 56%; height: 56%; }
  .avatar-image { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
