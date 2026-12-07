<script lang="ts">
  import ZielWahl from './ZielWahl.svelte';
  import { settings } from '../settings.svelte';
</script>

<section class="card stack">
  <div>
    <h1>Servus und willkommen!</h1>
    <p>Der AFU-Trainer bereitet dich auf die <strong>mündliche Amateurfunkprüfung</strong> beim Fernmeldebüro vor:
      kurz und prägnant, was du in der Prüfung sagen musst – und auf Wunsch, warum das so ist.</p>
  </div>
  <ZielWahl />
  <p class="note">Dein Lernfortschritt bleibt <strong>nur auf diesem Gerät</strong>. Kein Konto, keine Cookies, kein Server.</p>
  <button class="primary" onclick={() => (settings.begruesst = true)}>Los geht's</button>
</section>
