<script lang="ts">
  import KatalogListe from './KatalogListe.svelte';
  import Lernrunde from './Lernrunde.svelte';
  import { kartenFuerZiel } from '../inhalt';
  import { fragenFuer } from '../fragen';
  import { runde, tag, zaehle, type Bewertung } from '../lernen';
  import type { Karte } from '../karten';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  /** Höchstens so viele neue Karten je Runde */
  const NEU_JE_RUNDE = 10;

  let modus = $state<'start' | 'runde' | 'ende'>('start');
  let aktuelle = $state<Karte[]>([]);
  let ergebnis = $state<Record<Bewertung, number> | null>(null);

  const heute = $derived(tag(new Date()));
  const karten = $derived(kartenFuerZiel(settings.ziel));
  const z = $derived(zaehle(karten, fortschritt.stand, heute));
  const geplant = $derived(runde(karten, fortschritt.stand, heute, NEU_JE_RUNDE));
  const katalogAnzahl = $derived(fragenFuer(settings.ziel).length);
  const abgedeckt = $derived(new Set(karten.flatMap((k) => k.katalog)).size);

  function starten() {
    aktuelle = geplant;
    modus = 'runde';
  }
</script>

{#if modus === 'runde'}
  <Lernrunde karten={aktuelle} fertig={(e) => { ergebnis = e; modus = 'ende'; }} />
{:else}
  <div class="stack">
    {#if modus === 'ende' && ergebnis}
      <section class="card ende">
        <h2>Runde geschafft!</h2>
        <div class="zahlen">
          <div><strong class="ok">{ergebnis.gewusst}</strong><span>gewusst</span></div>
          <div><strong>{ergebnis.teilweise}</strong><span>teilweise</span></div>
          <div><strong>{ergebnis.nicht}</strong><span>noch nicht</span></div>
        </div>
        <p class="hint">Gewusstes kommt erst in einigen Tagen wieder, Unsicheres schon morgen.</p>
      </section>
    {/if}

    <section class="card">
      <h2>Lernen</h2>
      <div class="zahlen">
        <div><strong>{z.faellig}</strong><span>fällig</span></div>
        <div><strong>{z.neu}</strong><span>neu</span></div>
        <div><strong>{z.sicher}</strong><span>sitzen sicher</span></div>
      </div>
      {#if geplant.length}
        <button class="primary breit" onclick={starten}>Lernrunde starten · {geplant.length} {geplant.length === 1 ? 'Karte' : 'Karten'}</button>
      {:else}
        <p class="note">Für heute ist alles erledigt. Morgen sind wieder Karten fällig.</p>
      {/if}
      <p class="hint">{karten.length} Lernkarten decken bisher {abgedeckt} von {katalogAnzahl} Katalogfragen ab.
        Weitere Karten kommen laufend dazu.</p>
    </section>

    <KatalogListe />
  </div>
{/if}

<style>
  .zahlen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin: 0.4rem 0 1rem; text-align: center; }
  .zahlen div { display: grid; background: var(--panel); border-radius: var(--radius); padding: 0.6rem 0.3rem; }
  .zahlen strong { font-size: 1.5rem; line-height: 1.2; }
  .zahlen span { font-size: 0.75rem; color: var(--muted); }
  .ok { color: var(--ok); }
  .breit { width: 100%; min-height: 52px; font-size: 1rem; margin-bottom: 0.8rem; }
  .ende { border-color: var(--accent-line); }
</style>
