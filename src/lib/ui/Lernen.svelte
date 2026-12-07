<script lang="ts">
  import KatalogListe from './KatalogListe.svelte';
  import Lernrunde from './Lernrunde.svelte';
  import Ueben from './Ueben.svelte';
  import Auswahlspiel from './Auswahlspiel.svelte';
  import QslKarte from './QslKarte.svelte';
  import type { Generator } from '../quiz';
  import { serie, type QslSerie } from '../spiel';
  import Lernkarte from './Lernkarte.svelte';
  import { tick } from 'svelte';
  import { einheit, einheitenFuer, type Lerneinheit } from '../inhalt';
  import { fragenFuer } from '../fragen';
  import { gegenstaendeFuer, KURZ, type Teil } from '../katalog';
  import { runde, tag, zaehle, type Bewertung } from '../lernen';
  import { fortschritt, neueQsl } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  /** Höchstens so viele neue Fragen je Runde */
  const NEU_JE_RUNDE = 10;

  let modus = $state<'start' | 'runde' | 'ende' | 'spiel' | 'karte'>('start');
  let spiel = $state<{ id: string; titel: string; generator: Generator } | null>(null);
  let qsl = $state<QslSerie[]>([]);
  let aktuelle = $state<Lerneinheit[]>([]);
  let ergebnis = $state<Record<Bewertung, number> | null>(null);
  // Einzelne Lernkarte aus dem Fragenkatalog
  let gezeigt = $state<Lerneinheit | null>(null);
  let aufgedeckt = $state(false);
  let katalogOffen = $state<Teil[]>([]);

  const heute = $derived(tag(new Date()));
  const gegenstaende = $derived(gegenstaendeFuer(settings.ziel));
  const gebiet = $derived(settings.gebiet !== 'alle' && gegenstaende.includes(settings.gebiet) ? settings.gebiet : 'alle');
  const alleEinheiten = $derived(einheitenFuer(settings.ziel));
  const einheiten = $derived(einheitenFuer(settings.ziel, gebiet));
  const z = $derived(zaehle(einheiten, fortschritt.stand, heute));
  const geplant = $derived(runde(einheiten, fortschritt.stand, heute, NEU_JE_RUNDE));
  const katalogAnzahl = $derived(fragenFuer(settings.ziel).length);
  const heuteGelernt = $derived(fortschritt.verlauf[heute] ?? 0);
  const tage = $derived(serie(fortschritt.verlauf, heute));

  function rundeFertig(e: Record<Bewertung, number>) {
    ergebnis = e;
    qsl = neueQsl(alleEinheiten);
    modus = 'ende';
    window.scrollTo({ top: 0 });
  }

  function starten() {
    aktuelle = geplant;
    modus = 'runde';
  }

  function zeigeKarte(id: string) {
    gezeigt = einheit(id) ?? null;
    aufgedeckt = false;
    modus = 'karte';
    window.scrollTo({ top: 0 });
  }

  /** zurück zum Katalog, an die zuletzt geöffnete Frage */
  async function zurueckZumKatalog() {
    const id = gezeigt?.id;
    modus = 'start';
    await tick();
    const el = id && document.getElementById(`katalog-${id}`);
    if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); }
  }
</script>

{#if modus === 'runde'}
  <Lernrunde einheiten={aktuelle} fertig={rundeFertig} />
{:else if modus === 'karte' && gezeigt}
  <div class="einzeln">
    <button class="zurueck" onclick={zurueckZumKatalog}>‹ Zurück zum Fragenkatalog</button>
    <Lernkarte einheit={gezeigt} {aufgedeckt} />
    {#if !aufgedeckt}
      <button class="primary breit" onclick={() => (aufgedeckt = true)}>Antwort aufdecken</button>
    {/if}
  </div>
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
          <p class="note neu">Neue QSL-Karte: Alle Fragen zu <strong>{s.titel}</strong> sitzen sicher!</p>
          <QslKarte serie={s} datum={fortschritt.qsl[s.id]} />
        {/each}
      </section>
    {/if}

    <section class="card">
      <div class="tag">
        <div class="ziel" aria-label={`Tagesziel: ${heuteGelernt} von ${settings.tagesziel} Fragen`}>
          <span class="label">Heute</span>
          <div class="ring" style:--p={Math.min(1, heuteGelernt / settings.tagesziel)}><strong>{heuteGelernt}</strong><span>/{settings.tagesziel}</span></div>
        </div>
        <div>
          <h2>Lernen</h2>
          <p class="hint serie">{#if heuteGelernt >= settings.tagesziel}Tagesziel erreicht!{:else}Noch {settings.tagesziel - heuteGelernt} bis zum Tagesziel.{/if}
            {#if tage > 1}<br /><strong>{tage} Tage</strong> in Folge gelernt.{/if}</p>
        </div>
      </div>
      {#if gegenstaende.length > 1}
        <fieldset>
          <legend class="label">Fragen aus</legend>
          <div class="seg vier" role="radiogroup">
            <label class:aktiv={gebiet === 'alle'}><input type="radio" name="gebiet" value="alle" bind:group={settings.gebiet} />Allen</label>
            {#each gegenstaende as g (g)}
              <label class:aktiv={gebiet === g}><input type="radio" name="gebiet" value={g} bind:group={settings.gebiet} />{KURZ[g]}</label>
            {/each}
          </div>
        </fieldset>
      {/if}
      <div class="zahlen">
        <div><strong>{z.faellig}</strong><span>fällig</span></div>
        <div><strong>{z.neu}</strong><span>neu</span></div>
        <div><strong>{z.sicher}</strong><span>sitzen sicher</span></div>
      </div>
      {#if geplant.length}
        <button class="primary breit" onclick={starten}>Lernrunde starten · {geplant.length} {geplant.length === 1 ? 'Frage' : 'Fragen'}</button>
      {:else}
        <p class="note">{gebiet === 'alle' ? 'Für heute ist alles erledigt.' : `In ${KURZ[gebiet]} ist für heute alles erledigt.`}
          Morgen sind wieder Fragen fällig.</p>
      {/if}
      {#if alleEinheiten.length < katalogAnzahl}
        <p class="hint">Bisher gibt es Lernkarten zu {alleEinheiten.length} von {katalogAnzahl} Katalogfragen.</p>
      {/if}
    </section>

    <Ueben {einheiten} {gebiet} starte={(s) => { spiel = s; modus = 'spiel'; window.scrollTo({ top: 0 }); }} />

    <KatalogListe oeffne={zeigeKarte} bind:offen={katalogOffen} />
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
  fieldset { border: 0; padding: 0; margin: 0 0 0.6rem; }
  legend { margin-bottom: 0.4rem; }
  .einzeln { display: grid; gap: 0.8rem; }
  .zurueck { justify-self: start; border: 0; background: none; color: var(--accent); padding: 0.4rem 0; font-weight: 600; }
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
