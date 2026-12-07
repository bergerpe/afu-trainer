<script lang="ts">
  // Vorläufige Seite für Bereiche, die in einem späteren Arbeitsschritt kommen
  let { titel, schritt, children }: { titel: string; schritt: string; children?: import('svelte').Snippet } = $props();
</script>

<section class="card stack">
  <h2>{titel}</h2>
  {@render children?.()}
  <p class="hint">Kommt in Arbeitsschritt {schritt}.</p>
</section>
