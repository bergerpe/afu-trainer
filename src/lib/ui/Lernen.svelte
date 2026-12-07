<script lang="ts">
  import KatalogListe from './KatalogListe.svelte';
  import Lernrunde from './Lernrunde.svelte';
  import Ueben from './Ueben.svelte';
  import Auswahlspiel from './Auswahlspiel.svelte';
  import QslKarte from './QslKarte.svelte';
  import type { Generator } from '../quiz';
  import { serie, type QslSerie } from '../spiel';
  import { kartenFuerZiel } from '../inhalt';
  import { fragenFuer } from '../fragen';
  import { runde, tag, zaehle, type Bewertung } from '../lernen';
  import type { Karte } from '../karten';
  import { fortschritt, neueQsl } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  /** Höchstens so viele neue Karten je Runde */
  const NEU_JE_RUNDE = 10;

  let modus = $state<'start' | 'runde' | 'ende' | 'spiel'>('start');
  let spiel = $state<{ id: string; titel: string; generator: Generator } | null>(null);
  let qsl = $state<QslSerie[]>([]);
  let aktuelle = $state<Karte[]>([]);
  let ergebnis = $state<Record<Bewertung, number> | null>(null);

  const heute = $derived(tag(new Date()));
  const karten = $derived(kartenFuerZiel(settings.ziel));
  const z = $derived(zaehle(karten, fortschritt.stand, heute));
  const geplant = $derived(runde(karten, fortschritt.stand, heute, NEU_JE_RUNDE));
  const katalogAnzahl = $derived(fragenFuer(settings.ziel).length);
  const abgedeckt = $derived(new Set(karten.flatMap((k) => k.katalog)).size);
  const heuteGelernt = $derived(fortschritt.verlauf[heute] ?? 0);
  const tage = $derived(serie(fortschritt.verlauf, heute));

  function rundeFertig(e: Record<Bewertung, number>) {
    ergebnis = e;
    qsl = neueQsl(karten);
    modus = 'ende';
    window.scrollTo({ top: 0 });
  }

  function starten() {
    aktuelle = geplant;
    modus = 'runde';
  }
</script>

{#if modus === 'runde'}
  <Lernrunde karten={aktuelle} fertig={rundeFertig} />
{:else if modus === 'spiel' && spiel}
  {#key spiel.id}
    <Auswahlspiel titel={spiel.titel} generator={spiel.generator} spielId={spiel.id} ende={() => { modus = 'start'; window.scrollTo({ top: 0 }); }} />
  {/key}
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
        {#each qsl as s (s.id)}
          <p class="note neu">Neue QSL-Karte: Alle Karten zu <strong>{s.titel}</strong> sitzen sicher!</p>
          <QslKarte serie={s} datum={fortschritt.qsl[s.id]} />
        {/each}
      </section>
    {/if}

    <section class="card">
      <div class="tag">
        <div class="ziel" aria-label={`Tagesziel: ${heuteGelernt} von ${settings.tagesziel} Karten`}>
          <span class="label">Heute</span>
          <div class="ring" style:--p={Math.min(1, heuteGelernt / settings.tagesziel)}><strong>{heuteGelernt}</strong><span>/{settings.tagesziel}</span></div>
        </div>
        <div>
          <h2>Lernen</h2>
          <p class="hint serie">{#if heuteGelernt >= settings.tagesziel}Tagesziel erreicht!{:else}Noch {settings.tagesziel - heuteGelernt} bis zum Tagesziel.{/if}
            {#if tage > 1}<br /><strong>{tage} Tage</strong> in Folge gelernt.{/if}</p>
        </div>
      </div>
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

    <Ueben starte={(s) => { spiel = s; modus = 'spiel'; window.scrollTo({ top: 0 }); }} />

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
  .neu { margin: 0.8rem 0 0.5rem; }
  .tag { display: flex; gap: 1rem; align-items: center; margin-bottom: 0.6rem; }
  .tag h2 { margin-bottom: 0.2rem; }
  .serie { margin: 0; }
  .ziel { display: grid; justify-items: center; gap: 0.2rem; }
  .ziel .label { font-size: 0.62rem; }
  .ring {
    width: 68px; height: 68px; border-radius: 50%; display: grid; place-content: center; text-align: center; line-height: 1;
    background: radial-gradient(closest-side, var(--bg) 78%, transparent 80%),
      conic-gradient(var(--accent-line) calc(var(--p) * 360deg), var(--border) 0);
  }
  .ring strong { font-size: 1.35rem; }
  .ring span { font-size: 0.72rem; color: var(--muted); }
</style>
